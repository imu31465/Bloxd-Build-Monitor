# Changed — Bundle Modifications Report (Part 021 / 143)

- **Updated at**: `2026-12-15T20:42 JST`
- **Part**: `21 / 143` (**441** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c · continued)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (2944 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 2814. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26165-L26168` → after: `L26369-L26372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26369-L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26369-L26372) · [Before (L26165-L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26165-L26168)

```diff
-         if ("string" !== typeof YY || 0 === YY.length) throw new VY(`${QY} must name a clip`);
-         const bY = (0, xY.h)(this.options.pools, YY);
-         if ("ambiguous" === bY) throw new VY(`${QY}: several clips are called "${YY}"; use the full animation name`);
-         if ("noClip" === bY) throw new VY(`${QY}: no clip named "${YY}"`);
+         if ("string" !== typeof OO || 0 === OO.length) throw new BO(`${yO} must name a clip`);
+         const EO = (0, bO.g)(this.options.pools, OO);
+         if ("ambiguous" === EO) throw new BO(`${yO}: several clips are called "${OO}"; use the full animation name`);
+         if ("noClip" === EO) throw new BO(`${yO}: no clip named "${OO}"`);
```

#### 2815. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26172-L26173` → after: `L26376-L26377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26376-L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26376-L26377) · [Before (L26172-L26173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26172-L26173)

```diff
-         const bY = "string" === typeof YY ? DY.e.get(YY) : void 0;
-         if (void 0 === bY) throw new VY(`${QY} must be one of ${[...DY.e.keys()].join(", ")}`);
+         const EO = "string" === typeof OO ? RO.h.get(OO) : void 0;
+         if (void 0 === EO) throw new BO(`${yO} must be one of ${[...RO.h.keys()].join(", ")}`);
```

#### 2816. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26178` → after: `L26382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26382) · [Before (L26178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26178)

```diff
-         if (void 0 === bY) throw new VY(`${QY} must name an engine input or one of the binding's inputs`);
+         if (void 0 === EO) throw new BO(`${yO} must name an engine input or one of the binding's inputs`);
```

#### 2817. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26192` → after: `L26396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26396) · [Before (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26192)

```diff
-     var hY = bY(44190);
+     var pO = EO(43883);
```

#### 2818. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26198` → after: `L26402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26402) · [Before (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26198)

```diff
-       uY = new Set([...lY.p, ...HY.m, "crouching"]),
+       lO = new Set([...kO.n, ...LO.l, "crouching"]),
```

#### 2819. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26200-L26201` → after: `L26404-L26405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26404-L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26404-L26405) · [Before (L26200-L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26200-L26201)

```diff
-       WY = new Set(vY.b),
-       tY = new Set([...lY.r.filter((YY => !iY.has(YY))), ...WY]),
+       uO = new Set(zO.e),
+       qO = new Set([...kO.p.filter((OO => !iO.has(OO))), ...uO]),
```

#### 2820. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26207` → after: `L26411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26411) · [Before (L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26207)

```diff
-       }(YY) ? OY : uY
+       }(OO) ? TO : lO
```

#### 2821. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26213` → after: `L26417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26417) · [Before (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26213)

```diff
-         lY = bY ? EY : tY,
+         kO = EO ? xO : qO,
```

#### 2822. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26217` → after: `L26421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26421) · [Before (L26217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26217)

```diff
-             severity: eY.c.Error,
+             severity: UO.b.Error,
```

#### 2823. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26225` → after: `L26429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26429) · [Before (L26225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26225)

```diff
-       if (!bY && (qY.length > wY || BY > dY)) return vY("animations", `${qY.length} files and ${BY} characters, over the ${wY} file or ${dY} character limit`), {
+       if (!EO && (nO.length > mO || dO > jO)) return zO("animations", `${nO.length} files and ${dO} characters, over the ${mO} file or ${jO} character limit`), {
```

#### 2824. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26245` → after: `L26449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26449) · [Before (L26245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26245)

```diff
-           void 0 !== YY && (pY.has(YY) ? vY(FY, `${YY} already has a clip file, ${pY.get(YY).name}`) : pY.set(YY, {
+           void 0 !== OO && (QO.has(OO) ? zO(wO, `${OO} already has a clip file, ${QO.get(OO).name}`) : QO.set(OO, {
```

#### 2825. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26251` → after: `L26455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26455) · [Before (L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26251)

```diff
-           null === YY ? vY(FY, 'has no target: set "target" to the mob or vehicle it animates') : iY.has(YY) && !bY ? vY(FY, `packs can't animate ${YY}`) : lY.has(YY) ? yY.has(YY) ? vY(FY, `${YY} already has a binding, in ${yY.get(YY).name}`) : yY.set(YY, {
+           null === OO ? zO(wO, 'has no target: set "target" to the mob or vehicle it animates') : iO.has(OO) && !EO ? zO(wO, `packs can't animate ${OO}`) : kO.has(OO) ? HO.has(OO) ? zO(wO, `${OO} already has a binding, in ${HO.get(OO).name}`) : HO.set(OO, {
```

#### 2826. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26254` → after: `L26458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26458) · [Before (L26254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26254)

```diff
-           }) : vY(FY, `${YY} isn't a mob or vehicle packs can animate`)
+           }) : zO(wO, `${OO} isn't a mob or vehicle packs can animate`)
```

#### 2827. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26308` → after: `L26512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26512) · [Before (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26308)

```diff
-         diagnostics: [aY(HY.file, `${bY} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [PO(LO.file, `${EO} has no built-in animation to play these clips: add a binding for it`)]
```

#### 2828. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26310` → after: `L26514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26514) · [Before (L26310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26310)

```diff
-       const BY = PY(qY.text, `${HY.file} in the built-in ${bY} animation`, {
+       const dO = GO(nO.text, `${LO.file} in the built-in ${EO} animation`, {
```

#### 2829. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26315` → after: `L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26519) · [Before (L26315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26315)

```diff
-       const VY = [...(0, hY.g)(BY.binding)];
+       const BO = [...(0, pO.h)(dO.binding)];
```

#### 2830. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26326` → after: `L26530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26530) · [Before (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26326)

```diff
-           return (0, xY.d)(QY.id)
+           return (0, bO.f)(yO.id)
```

#### 2831. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26330` → after: `L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26534) · [Before (L26330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26330)

```diff
-           diagnostics: [...BY.diagnostics, aY(HY.file, `none of its clips replaces one the ${bY} plays (${[...YY].join(", ")}): they play only by name`)]
+           diagnostics: [...dO.diagnostics, PO(LO.file, `none of its clips replaces one the ${EO} plays (${[...OO].join(", ")}): they play only by name`)]
```

#### 2832. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26338` → after: `L26542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26542) · [Before (L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26338)

```diff
-         severity: eY.c.Warning,
+         severity: UO.b.Warning,
```

#### 2833. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26344` → after: `L26548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26548) · [Before (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26344)

```diff
-   44190: (YY, QY, bY) => {
+   43883: (OO, yO, EO) => {
```

#### 2834. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26347` → after: `L26551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26551) · [Before (L26347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26347)

```diff
-       g: () => qY,
+       h: () => nO,
```

#### 2835. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26350` → after: `L26554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26554) · [Before (L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26350)

```diff
-     var lY = bY(44171);
+     var kO = EO(43857);
```

#### 2836. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26355` → after: `L26559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26559) · [Before (L26355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26355)

```diff
-           return this.mask(YY.bones, `layer "${YY.name}"`)
+           return this.mask(OO.bones, `layer "${OO.name}"`)
```

#### 2837. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26358` → after: `L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26562) · [Before (L26358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26358)

```diff
-         for (const lY of YY.actions.values()) this.boneIndices(lY.clip.clip), bY.set(lY.name, this.mask(lY.bones, `action "${lY.name}"`));
+         for (const kO of OO.actions.values()) this.boneIndices(kO.clip.clip), EO.set(kO.name, this.mask(kO.bones, `action "${kO.name}"`));
```

#### 2838. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26373` → after: `L26577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26577) · [Before (L26373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26373)

```diff
-           this.animatesRig ||= YY.bones.some((YY => this.rig.namesBone(YY.name))), bY.length > 0 && this.warn(`${YY.id} animates bones ${this.rig.id} does not have: ${bY.map((YY=>YY.name)).join(", ")}`), this.boneIndicesByClip.set(YY, QY)
+           this.animatesRig ||= OO.bones.some((OO => this.rig.namesBone(OO.name))), EO.length > 0 && this.warn(`${OO.id} animates bones ${this.rig.id} does not have: ${EO.map((OO=>OO.name)).join(", ")}`), this.boneIndicesByClip.set(OO, yO)
```

#### 2839. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26382` → after: `L26586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26586) · [Before (L26382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26382)

```diff
-           YY < 0 ? (this.missing.add(lY), this.warn(`${QY} masks bone ${lY}, which ${this.rig.id} does not have`)) : bY[YY] = 1
+           OO < 0 ? (this.missing.add(kO), this.warn(`${yO} masks bone ${kO}, which ${this.rig.id} does not have`)) : EO[OO] = 1
```

#### 2840. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26388` → after: `L26592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26592) · [Before (L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26388)

```diff
-           severity: lY.c.Warning,
+           severity: kO.b.Warning,
```

#### 2841. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26421` → after: `L26625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26625) · [Before (L26421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26421)

```diff
-         for (const YY of null !== (QY = null === bY || void 0 === bY ? void 0 : bY.children) && void 0 !== QY ? QY : []) {
+         for (const OO of null !== (yO = null === EO || void 0 === EO ? void 0 : EO.children) && void 0 !== yO ? yO : []) {
```

#### 2842. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26427` → after: `L26631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26631) · [Before (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26427)

```diff
-   44196: (YY, QY, bY) => {
+   43890: (OO, yO, EO) => {
```

#### 2843. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26429` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26633) · [Before (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26429)

```diff
-       e: () => BY
+       b: () => dO
```

#### 2844. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26431-L26434` → after: `L26635-L26638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26635-L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26635-L26638) · [Before (L26431-L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26431-L26434)

```diff
-     var lY = bY(44202),
-       HY = bY(44171),
-       vY = bY(43831),
-       qY = bY(44175);
+     var kO = EO(43899),
+       LO = EO(43857),
+       zO = EO(43521),
+       nO = EO(43863);
```

#### 2845. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26442` → after: `L26646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26646) · [Before (L26442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26442)

```diff
-           null !== QY ? (lY.push(vY), HY.push(QY)) : console.warn(`${YY.id} animates ${vY.name}, which the model has no node for`)
+           null !== yO ? (kO.push(zO), LO.push(yO)) : console.warn(`${OO.id} animates ${zO.name}, which the model has no node for`)
```

#### 2846. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26450` → after: `L26654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26654) · [Before (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26450)

```diff
-           (0, vY.e)(YY.x, YY.y, YY.z, YY.w, BY), this.restEuler.set(BY, 3 * qY)
+           (0, zO.f)(OO.x, OO.y, OO.z, OO.w, dO), this.restEuler.set(dO, 3 * nO)
```

#### 2847. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26482` → after: `L26686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26686) · [Before (L26482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26482)

```diff
-         } = this, FY = (0, lY.g)(bY, YY);
+         } = this, wO = (0, kO.h)(EO, OO);
```

#### 2848. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26492` → after: `L26696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26696) · [Before (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26492)

```diff
-           if (null !== YY && (KY ? VY.fill(0) : (0, lY.h)(YY, FY, xY, BY, VY), (0, vY.h)(pY[eY] + QY * VY[0], pY[eY + 1] + QY * VY[1], pY[eY + 2] + QY * VY[2], this.trigs[HY], yY), ZY.set(yY, 4 * HY)), null !== bY) {
+           if (null !== OO && (DO ? BO.fill(0) : (0, kO.j)(OO, wO, bO, dO, BO), (0, zO.k)(QO[UO] + yO * BO[0], QO[UO + 1] + yO * BO[1], QO[UO + 2] + yO * BO[2], this.trigs[LO], HO), hO.set(HO, 4 * LO)), null !== EO) {
```

#### 2849. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26496` → after: `L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26700) · [Before (L26496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26496)

```diff
-             KY ? VY.fill(0) : (0, lY.h)(bY, FY, xY, BY, VY);
+             DO ? BO.fill(0) : (0, kO.j)(EO, wO, bO, dO, BO);
```

#### 2850. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26504` → after: `L26708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26708) · [Before (L26504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26504)

```diff
-             KY ? VY.fill(1) : (0, lY.h)(qY, FY, xY, BY, VY), CY[eY] = YY.x * (1 + QY * (VY[0] - 1)), CY[eY + 1] = YY.y * (1 + QY * (VY[1] - 1)), CY[eY + 2] = YY.z * (1 + QY * (VY[2] - 1))
+             DO ? BO.fill(1) : (0, kO.j)(nO, wO, bO, dO, BO), tO[UO] = OO.x * (1 + yO * (BO[0] - 1)), tO[UO + 1] = OO.y * (1 + yO * (BO[1] - 1)), tO[UO + 2] = OO.z * (1 + yO * (BO[2] - 1))
```

#### 2851. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26510` → after: `L26714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26714) · [Before (L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26510)

```diff
-   44163: (YY, QY, bY) => {
+   43854: (OO, yO, EO) => {
```

#### 2852. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26516-L26518` → after: `L26722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26722) · [Before (L26516-L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26516-L26518)

```diff
-       p: () => eY,
-       s: () => xY,
-       u: () => KY
+       p: () => DO
```

#### 2853. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26520-L26521` → after: `L26724-L26725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26724-L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26724-L26725) · [Before (L26520-L26521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26520-L26521)

```diff
-     var lY = bY(44171),
-       HY = bY(44175);
+     var kO = EO(43857),
+       LO = EO(43863);
```

#### 2854. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26527` → after: `L26731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26731) · [Before (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26527)

```diff
-       return "" === YY || "0" === YY || YY.length > HY.d ? YY : vY.test(YY) ? (-parseFloat(YY)).toString() : function(YY, QY) {
+       return "" === OO || "0" === OO || OO.length > LO.c ? OO : zO.test(OO) ? (-parseFloat(OO)).toString() : function(OO, yO) {
```

#### 2855. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26548` → after: `L26752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26752) · [Before (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26548)

```diff
-         if (-1 === lY) return YY.includes("=") ? `${YY};${QY("")}` : QY(YY);
+         if (-1 === kO) return OO.includes("=") ? `${OO};${yO("")}` : yO(OO);
```

#### 2856. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26551` → after: `L26755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26755) · [Before (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26551)

```diff
-         return vY.includes("=") ? `${YY};${QY("")}` : `${HY};${QY(vY)}`
+         return zO.includes("=") ? `${OO};${yO("")}` : `${LO};${yO(zO)}`
```

#### 2857. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26605` → after: `L26809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26809) · [Before (L26605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26605)

```diff
-       if (!(bY >= 0 && bY <= oY)) throw new CY(`${QY}: keyframe time "${YY}" must be a number of seconds from 0 to ${oY}`);
+       if (!(EO >= 0 && EO <= gO)) throw new tO(`${yO}: keyframe time "${OO}" must be a number of seconds from 0 to ${gO}`);
```

#### 2858. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26613` → after: `L26817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26817) · [Before (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26613)

```diff
-       throw new CY(`${QY}: lerp_mode ${JSON.stringify(bY)} is not supported (linear or catmullrom)`)
+       throw new tO(`${yO}: lerp_mode ${JSON.stringify(EO)} is not supported (linear or catmullrom)`)
```

#### 2859. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26623` → after: `L26827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26827) · [Before (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26623)

```diff
-         if (HY && !qY && vY.push(DY(HY, QY, bY)), 0 === vY.length) throw new CY(`${bY}: a keyframe needs "post" and optionally "pre"`);
+         if (LO && !nO && zO.push(RO(LO, yO, EO)), 0 === zO.length) throw new tO(`${EO}: a keyframe needs "post" and optionally "pre"`);
```

#### 2860. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26633` → after: `L26837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26837) · [Before (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26633)

```diff
-           case lY.d.Position:
+           case kO.e.Position:
```

#### 2861. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26635` → after: `L26839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26839) · [Before (L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26635)

```diff
-           case lY.d.Rotation:
+           case kO.e.Rotation:
```

#### 2862. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26637` → after: `L26841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26841) · [Before (L26637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26637)

```diff
-           case lY.d.Scale:
+           case kO.e.Scale:
```

#### 2863. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26642` → after: `L26846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26846) · [Before (L26642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26642)

```diff
-           if ("number" !== typeof bY && "string" !== typeof bY) throw new CY(`${QY}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof EO && "string" !== typeof EO) throw new tO(`${yO}: vector elements must be numbers or Molang strings`);
```

#### 2864. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26647` → after: `L26851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26851) · [Before (L26647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26647)

```diff
-         if (3 !== YY.length) throw new CY(`${QY}: vectors must have 1 or 3 elements`);
+         if (3 !== OO.length) throw new tO(`${yO}: vectors must have 1 or 3 elements`);
```

#### 2865. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26650` → after: `L26854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26854) · [Before (L26650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26650)

```diff
-       throw new CY(`${bY}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new tO(`${EO}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 2866. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26654` → after: `L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26858) · [Before (L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26654)

```diff
-       return "number" === typeof YY ? 0 === YY ? 0 : -YY : VY(YY)
+       return "number" === typeof OO ? 0 === OO ? 0 : -OO : BO(OO)
```

#### 2867. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26675` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26879) · [Before (L26675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26675)

```diff
-   44138: (YY, QY, bY) => {
+   43837: (OO, yO, EO) => {
```

#### 2868. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26677` → after: `L26881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26881) · [Before (L26677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26677)

```diff
-       c: () => qb
+       d: () => nE
```

#### 2869. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26783` → after: `L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L26987) · [Before (L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26783)

```diff
-     var lb = bY(44147);
+     var kE = EO(43841);
```

#### 2870. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26893` → after: `L27097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27097) · [Before (L26893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26893)

```diff
-       return vb ??= (0, lb.k)(Hb, "builtIn"), vb
+       return zE ??= (0, kE.n)(LE, "builtIn"), zE
```

#### 2871. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26896` → after: `L27100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27100) · [Before (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26896)

```diff
-   44175: (YY, QY, bY) => {
+   43863: (OO, yO, EO) => {
```

#### 2872. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26971` → after: `L27175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27175) · [Before (L26971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26971)

```diff
-       d: () => WY,
+       c: () => uO,
```

#### 2873. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26973-L26974` → after: `L27177-L27178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27177-L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27177-L27178) · [Before (L26973-L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26973-L26974)

```diff
-       h: () => nY,
-       k: () => UY
+       k: () => aO,
+       n: () => NO
```

#### 2874. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26976` → after: `L27180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27180) · [Before (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L26976)

```diff
-     var HY = bY(43831);
+     var LO = EO(43521);
```

#### 2875. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27003` → after: `L27207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27207) · [Before (L27003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27003)

```diff
-         in_out_quad: YY => YY < .5 ? 2 * YY * YY : (4 - 2 * YY) * YY - 1,
+         in_out_quad: OO => OO < .5 ? 2 * OO * OO : (4 - 2 * OO) * OO - 1,
```

#### 2876. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27006` → after: `L27210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27210) · [Before (L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27006)

```diff
-         in_out_cubic: YY => YY < .5 ? 4 * YY * YY * YY : (YY - 1) * (2 * YY - 2) * (2 * YY - 2) + 1,
+         in_out_cubic: OO => OO < .5 ? 4 * OO * OO * OO : (OO - 1) * (2 * OO - 2) * (2 * OO - 2) + 1,
```

#### 2877. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27009` → after: `L27213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27213) · [Before (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27009)

```diff
-         in_out_quart: YY => YY < .5 ? 8 * YY * YY * YY * YY : 1 - 8 * (YY - 1) * (YY - 1) * (YY - 1) * (YY - 1),
+         in_out_quart: OO => OO < .5 ? 8 * OO * OO * OO * OO : 1 - 8 * (OO - 1) * (OO - 1) * (OO - 1) * (OO - 1),
```

#### 2878. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27012` → after: `L27216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27216) · [Before (L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27012)

```diff
-         in_out_quint: YY => YY < .5 ? 16 * YY * YY * YY * YY * YY : 1 + 16 * (YY - 1) * (YY - 1) * (YY - 1) * (YY - 1) * (YY - 1),
+         in_out_quint: OO => OO < .5 ? 16 * OO * OO * OO * OO * OO : 1 + 16 * (OO - 1) * (OO - 1) * (OO - 1) * (OO - 1) * (OO - 1),
```

#### 2879. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27015` → after: `L27219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27219) · [Before (L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27015)

```diff
-         in_out_expo: YY => 0 === YY || 1 === YY ? YY : 2 * YY < 1 ? .5 * 2 ** (10 * (2 * YY - 1)) : .5 * (2 - 2 ** (-10 * (2 * YY - 1))),
+         in_out_expo: OO => 0 === OO || 1 === OO ? OO : 2 * OO < 1 ? .5 * 2 ** (10 * (2 * OO - 1)) : .5 * (2 - 2 ** (-10 * (2 * OO - 1))),
```

#### 2880. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27032-L27033` → after: `L27236-L27237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27236-L27237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27236-L27237) · [Before (L27032-L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27032-L27033)

```diff
-         in_elastic: YY => 0 === YY || 1 === YY ? YY : -(2 ** (10 * (YY - 1))) * VY(YY - 1, .7),
-         out_elastic: YY => 0 === YY || 1 === YY ? YY : 2 ** (2 * YY * -10) * VY(2 * YY, .7) + 1,
+         in_elastic: OO => 0 === OO || 1 === OO ? OO : -(2 ** (10 * (OO - 1))) * BO(OO - 1, .7),
+         out_elastic: OO => 0 === OO || 1 === OO ? OO : 2 ** (2 * OO * -10) * BO(2 * OO, .7) + 1,
```

#### 2881. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27055` → after: `L27259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27259) · [Before (L27055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27055)

```diff
-         apply: QY => YY(QY * HY.c)
+         apply: yO => OO(yO * LO.b)
```

#### 2882. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27063` → after: `L27267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27267) · [Before (L27063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27063)

```diff
-         apply: QY => YY(QY) / HY.c
+         apply: yO => OO(yO) / LO.b
```

#### 2883. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27072` → after: `L27276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27276) · [Before (L27072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27072)

```diff
-         ["atan2", fY(((YY, QY) => Math.atan2(YY, QY) / HY.c))],
+         ["atan2", VO(((OO, yO) => Math.atan2(OO, yO) / LO.b))],
```

#### 2884. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27075-L27076` → after: `L27279-L27280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27279-L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27279-L27280) · [Before (L27075-L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27075-L27076)

```diff
-           const lY = YY > bY ? bY : YY;
-           return lY < QY ? QY : lY
+           const kO = OO > EO ? EO : OO;
+           return kO < yO ? yO : kO
```

#### 2885. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27105` → after: `L27309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27309) · [Before (L27105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27105)

```diff
-           return [`ease_${QY}`, QY.includes("elastic") || QY.includes("bounce") ? FY(lY, 2) : lY]
+           return [`ease_${yO}`, yO.includes("elastic") || yO.includes("bounce") ? wO(kO, 2) : kO]
```

#### 2886. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27200` → after: `L27404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27404) · [Before (L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27200)

```diff
-             if (lY < YY.length && hY.test(YY[lY])) throw new gY(`malformed number '${YY.slice(bY,lY+1)}'`, bY);
+             if (kO < OO.length && pO.test(OO[kO])) throw new sO(`malformed number '${OO.slice(EO,kO+1)}'`, EO);
```

#### 2887. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27218` → after: `L27422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27422) · [Before (L27218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27218)

```diff
-           if (void 0 === qY) throw new gY(`unexpected character '${lY}'`, bY);
+           if (void 0 === nO) throw new sO(`unexpected character '${kO}'`, EO);
```

#### 2888. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27233` → after: `L27437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27437) · [Before (L27233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27233)

```diff
-       uY = YY => YY.kind === dY.End ? "end of expression" : `'${YY.text}'`;
+       lO = OO => OO.kind === jO.End ? "end of expression" : `'${OO.text}'`;
```

#### 2889. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27283` → after: `L27487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27487) · [Before (L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27283)

```diff
-         if (this.depth--, null !== YY.constant) return eY(YY.constant) ? QY : bY;
+         if (this.depth--, null !== OO.constant) return UO(OO.constant) ? yO : EO;
```

#### 2890. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27298` → after: `L27502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27502) · [Before (L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27298)

```diff
-             BY = null !== (bY = lY(HY.text, QY, qY)) && void 0 !== bY ? bY : AY(HY.text, QY.evaluate, qY.evaluate);
+             dO = null !== (EO = kO(LO.text, yO, nO)) && void 0 !== EO ? EO : cO(LO.text, yO.evaluate, nO.evaluate);
```

#### 2891. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27319` → after: `L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27523) · [Before (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27319)

```diff
-         throw new gY(`expected an expression but found ${uY(YY)}`, YY.offset)
+         throw new sO(`expected an expression but found ${lO(OO)}`, OO.offset)
```

#### 2892. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27327` → after: `L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27531) · [Before (L27327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27327)

```diff
-         if (-1 === lY) throw new gY(`unknown identifier '${YY.text}'`, YY.offset);
+         if (-1 === kO) throw new sO(`unknown identifier '${OO.text}'`, OO.offset);
```

#### 2893. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27334` → after: `L27538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27538) · [Before (L27334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27334)

```diff
-             if (void 0 === QY) throw new gY(`unknown query '${YY.text}'`, YY.offset);
+             if (void 0 === yO) throw new sO(`unknown query '${OO.text}'`, OO.offset);
```

#### 2894. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27344` → after: `L27548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27548) · [Before (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27344)

```diff
-             if (void 0 === QY) throw new gY(`unknown variable '${YY.text}'`, YY.offset);
+             if (void 0 === yO) throw new sO(`unknown variable '${OO.text}'`, OO.offset);
```

#### 2895. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27354` → after: `L27558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27558) · [Before (L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27354)

```diff
-         throw new gY(null !== (QY = rY.get(HY)) && void 0 !== QY ? QY : `unknown identifier '${YY.text}'`, YY.offset)
+         throw new sO(null !== (yO = ZO.get(LO)) && void 0 !== yO ? yO : `unknown identifier '${OO.text}'`, OO.offset)
```

#### 2896. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27358` → after: `L27562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27562) · [Before (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27358)

```diff
-         if (YY.startsWith("random") || YY.startsWith("die_roll")) throw new gY(`'${QY.text}' is non-deterministic and not supported`, QY.offset);
+         if (OO.startsWith("random") || OO.startsWith("die_roll")) throw new sO(`'${yO.text}' is non-deterministic and not supported`, yO.offset);
```

#### 2897. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27360` → after: `L27564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27564) · [Before (L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27360)

```diff
-         if (void 0 === bY) throw new gY(`unknown function '${QY.text}'`, QY.offset);
+         if (void 0 === EO) throw new sO(`unknown function '${yO.text}'`, yO.offset);
```

#### 2898. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27369` → after: `L27573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27573) · [Before (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27369)

```diff
-         if (lY.length !== bY.arity) throw new gY(`'${QY.text}' takes ${bY.arity} argument(s) but was given ${lY.length}`, QY.offset);
+         if (kO.length !== EO.arity) throw new sO(`'${yO.text}' takes ${EO.arity} argument(s) but was given ${kO.length}`, yO.offset);
```

#### 2899. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27374` → after: `L27578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27578) · [Before (L27374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27374)

```diff
-           for (let yY = 1; yY < (null !== (VY = bY.cost) && void 0 !== VY ? VY : 1); yY++) {
+           for (let HO = 1; HO < (null !== (BO = EO.cost) && void 0 !== BO ? BO : 1); HO++) {
```

#### 2900. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27411` → after: `L27615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27615) · [Before (L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27411)

```diff
-           throw new gY(`expected '${YY}' but found ${uY(QY)}`, QY.offset)
+           throw new sO(`expected '${OO}' but found ${lO(yO)}`, yO.offset)
```

#### 2901. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27416` → after: `L27620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27620) · [Before (L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27416)

```diff
-         if (YY.kind !== dY.End) throw new gY(`unexpected ${uY(YY)}`, YY.offset)
+         if (OO.kind !== jO.End) throw new sO(`unexpected ${lO(OO)}`, OO.offset)
```

#### 2902. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27419` → after: `L27623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27623) · [Before (L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27419)

```diff
-     const IY = YY => Number.isFinite(YY) ? YY : 0;
+     const YO = OO => Number.isFinite(OO) ? OO : 0;
```

#### 2903. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27431` → after: `L27635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27635) · [Before (L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27431)

```diff
-         if (YY.length > WY) throw new gY(`expression is longer than ${WY} characters`, WY);
+         if (OO.length > uO) throw new sO(`expression is longer than ${uO} characters`, uO);
```

#### 2904. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27445` → after: `L27649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27649) · [Before (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27445)

```diff
-           error: `${bY.message} at offset ${bY.offset}`
+           error: `${EO.message} at offset ${EO.offset}`
```

#### 2905. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27451` → after: `L27655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27655) · [Before (L27451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27451)

```diff
-   44345: (YY, QY, bY) => {
+   44025: (OO, yO, EO) => {
```

#### 2906. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27453-L27454` → after: `L27657-L27659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27657-L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27657-L27659) · [Before (L27453-L27454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27453-L27454)

```diff
-       c: () => xY,
-       g: () => qY,
+       b: () => bO,
+       f: () => nO,
+       j: () => hO,
```

#### 2907. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27456-L27459` → after: `L27661-L27663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27661-L27663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27661-L27663) · [Before (L27456-L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27456-L27459)

```diff
-       n: () => VY,
-       r: () => fY,
-       v: () => FY,
-       w: () => oY
+       l: () => VO,
+       m: () => wO,
+       o: () => gO
```

#### 2908. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27461-L27463` → after: `L27665-L27667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27665-L27667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27665-L27667) · [Before (L27461-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27461-L27463)

```diff
-     var lY = bY(912),
-       HY = bY(12541),
-       vY = bY(44354);
+     var kO = EO(809),
+       LO = EO(12305),
+       zO = EO(44031);
```

#### 2909. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27466` → after: `L27670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27670) · [Before (L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27466)

```diff
-       return null !== QY && void 0 !== QY ? QY : YY ? 0 : lY.f.ezBridgeGrowMs
+       return null !== yO && void 0 !== yO ? yO : OO ? 0 : kO.i.ezBridgeGrowMs
```

#### 2910. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27491-L27492` → after: `L27695-L27696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27695-L27696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27695-L27696) · [Before (L27491-L27492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27491-L27492)

```diff
-       const QY = HY.f[YY];
-       return !!QY && (!(YY in vY.e) && (QY.model ? "Slab" === QY.model : !QY.twoDBlockItem))
+       const yO = LO.h[OO];
+       return !!yO && (!(OO in zO.f) && (yO.model ? "Slab" === yO.model : !yO.twoDBlockItem))
```

#### 2911. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27504` → after: `L27708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27708) · [Before (L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27504)

```diff
-       return CY(QY.startedAtMs, QY.endsAtMs, bY) >= lY ? QY : YY
+       return tO(yO.startedAtMs, yO.endsAtMs, EO) >= kO ? yO : OO
```

#### 2912. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27518` → after: `L27722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27722) · [Before (L27518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27518)

```diff
-   44493: (YY, QY, bY) => {
+   44154: (OO, yO, EO) => {
```

#### 2913. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27520-L27522` → after: `L27724-L27725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27724-L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27724-L27725) · [Before (L27520-L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27520-L27522)

```diff
-       d: () => KY,
-       g: () => CY,
-       h: () => ZY,
+       e: () => DO,
+       i: () => tO,
```

#### 2914. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27524` → after: `L27727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27727) · [Before (L27524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27524)

```diff
-       m: () => DY,
+       n: () => dO,
```

#### 2915. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27526` → after: `L27729-L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27729-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27729-L27730) · [Before (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27526)

```diff
-       s: () => fY
+       q: () => BO,
+       u: () => VO
```

#### 2916. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27528-L27531` → after: `L27732-L27735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27732-L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27732-L27735) · [Before (L27528-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27528-L27531)

```diff
-     var lY = bY(12653),
-       HY = bY(12541);
-     const vY = lY.k.map((YY => {
-         const QY = (0, lY.i)(YY.source, YY.reach).map((YY => HY.f[YY].id)),
+     var kO = EO(12400),
+       LO = EO(12305);
+     const zO = kO.v.map((OO => {
+         const yO = (0, kO.o)(OO.source, OO.reach).map((OO => LO.h[OO].id)),
```

#### 2917. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27539-L27540` → after: `L27743-L27744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27743-L27744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27743-L27744) · [Before (L27539-L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27539-L27540)

```diff
-           sourceId: HY.f[YY.source].id,
-           fallingId: HY.f[(0, lY.f)(YY.source)].id,
+           sourceId: LO.h[OO.source].id,
+           fallingId: LO.h[(0, kO.k)(OO.source)].id,
```

#### 2918. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27543` → after: `L27747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27747) · [Before (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27543)

```diff
-           stillId: HY.f[YY.still].id
+           stillId: LO.h[OO.still].id
```

#### 2919. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27577` → after: `L27781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27781) · [Before (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27577)

```diff
-       return null !== (QY = null === (bY = VY(YY)) || void 0 === bY ? void 0 : bY.kind.family) && void 0 !== QY ? QY : fY(YY)
+       return null !== (yO = null === (EO = BO(OO)) || void 0 === EO ? void 0 : EO.kind.family) && void 0 !== yO ? yO : VO(OO)
```

#### 2920. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27582` → after: `L27786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27786) · [Before (L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27582)

```diff
-       return null === YY ? null : null !== (QY = pY.get(YY)) && void 0 !== QY ? QY : null
+       return null === OO ? null : null !== (yO = QO.get(OO)) && void 0 !== yO ? yO : null
```

#### 2921. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27584` → after: `L27788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27788) · [Before (L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27584)

```diff
-     HY.f.Obsidian.id, HY.f["Messy Stone"].id;
+     LO.h.Obsidian.id, LO.h["Messy Stone"].id;
```

#### 2922. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27592` → after: `L27796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27796) · [Before (L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27592)

```diff
-       return QY && "water" === YY ? oY : 0
+       return yO && "water" === OO ? gO : 0
```

#### 2923. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27600` → after: `L27804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27804) · [Before (L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27600)

```diff
-         QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lY.d,
+         yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.g,
```

#### 2924. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27605` → after: `L27809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27809) · [Before (L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27605)

```diff
-           VY = QY && "water" === lY.family ? eY : 0,
+           BO = yO && "water" === kO.family ? UO : 0,
```

#### 2925. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27620` → after: `L27824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27824) · [Before (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27620)

```diff
-   44686: (YY, QY, bY) => {
+   44358: (OO, yO, EO) => {
```

#### 2926. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27622` → after: `L27826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27826) · [Before (L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27622)

```diff
-       return void 0 !== YY && null !== YY && YY > 0 ? YY : void 0
+       return void 0 !== OO && null !== OO && OO > 0 ? OO : void 0
```

#### 2927. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27630` → after: `L27834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27834) · [Before (L27630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27630)

```diff
-         VY = null !== BY && void 0 !== BY ? BY : vY,
+         BO = null !== dO && void 0 !== dO ? dO : zO,
```

#### 2928. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27632` → after: `L27836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27836) · [Before (L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27632)

```diff
-         pY = void 0 === yY ? VY : 60 / yY * 1e3,
+         QO = void 0 === HO ? BO : 60 / HO * 1e3,
```

#### 2929. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27634-L27635` → after: `L27838-L27839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27838-L27839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27838-L27839) · [Before (L27634-L27635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27634-L27635)

```diff
-         fY = null !== (bY = null !== (HY = null !== ZY && void 0 !== ZY ? ZY : BY) && void 0 !== HY ? HY : YY.cadenceMs) && void 0 !== bY ? bY : vY,
-         CY = void 0 !== (oY = QY.equipDelay) && null !== oY && oY >= 0 ? oY : void 0;
+         VO = null !== (EO = null !== (LO = null !== hO && void 0 !== hO ? hO : dO) && void 0 !== LO ? LO : OO.cadenceMs) && void 0 !== EO ? EO : zO,
+         tO = void 0 !== (gO = yO.equipDelay) && null !== gO && gO >= 0 ? gO : void 0;
```

#### 2930. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27637` → after: `L27841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27841) · [Before (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27637)

```diff
-       const FY = QY => null !== CY && void 0 !== CY ? CY : QY || void 0 !== ZY ? void 0 : YY.equipDelay;
+       const wO = yO => null !== tO && void 0 !== tO ? tO : yO || void 0 !== hO ? void 0 : OO.equipDelay;
```

#### 2931. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27653-L27657` → after: `L27858-L27861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27858-L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27858-L27861) · [Before (L27653-L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27653-L27657)

```diff
-       i: () => yY,
-       m: () => qY,
-       p: () => pY,
-       q: () => ZY,
-       t: () => vY,
+       j: () => nO,
+       n: () => QO,
+       r: () => hO,
+       u: () => zO,
```

#### 2932. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27660` → after: `L27864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27864) · [Before (L27660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27660)

```diff
-     const qY = 1e3 / bY(912).f.clientTicksPerSecond / 2,
+     const nO = 1e3 / EO(809).i.clientTicksPerSecond / 2,
```

#### 2933. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27680` → after: `L27884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27884) · [Before (L27680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27680)

```diff
-         const lY = this.restart ? YY : function(YY, QY, bY, lY, HY) {
+         const kO = this.restart ? OO : function(OO, yO, EO, kO, LO) {
```

#### 2934. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27694` → after: `L27898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27898) · [Before (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27694)

```diff
-         firstShotDue: void 0 === HY ? lY + vY(YY, QY) + qY : bY + Math.max(HY, qY),
+         firstShotDue: void 0 === LO ? kO + zO(OO, yO) + nO : EO + Math.max(LO, nO),
```

#### 2935. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27699` → after: `L27903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27903) · [Before (L27699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27699)

```diff
-   9225: (YY, QY, bY) => {
+   8948: (OO, yO, EO) => {
```

#### 2936. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27701-L27703` → after: `L27905-L27907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27905-L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27905-L27907) · [Before (L27701-L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27701-L27703)

```diff
-       c: () => ZY,
-       e: () => HY,
-       g: () => fY
+       d: () => hO,
+       f: () => LO,
+       j: () => VO
```

#### 2937. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27705` → after: `L27909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27909) · [Before (L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27705)

```diff
-     var lY = bY(9232);
+     var kO = EO(8955);
```

#### 2938. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27708` → after: `L27912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27912) · [Before (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27708)

```diff
-       return YY && QY === lY.r.DEFAULT
+       return OO && yO === kO.s.DEFAULT
```

#### 2939. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27718` → after: `L27922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27922) · [Before (L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27718)

```diff
-         this.JQ = 0, this.kQ = 0, this.yVelocity = 0
+         this.LE = 0, this.zE = 0, this.yVelocity = 0
```

#### 2940. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27721` → after: `L27925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27925) · [Before (L27721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27721)

```diff
-         this.JQ = 0, this.kQ = 0, this.yVelocity = 0
+         this.LE = 0, this.zE = 0, this.yVelocity = 0
```

#### 2941. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27727-L27728` → after: `L27931-L27932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27931-L27932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27931-L27932) · [Before (L27727-L27728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27727-L27728)

```diff
-       YY.JQ = QY ? Math.min(YY.JQ + qY / vY * HY, qY) : 0, 0 === bY ? YY.kQ = 0 : lY ? YY.kQ = HY : YY.kQ += HY;
-       const ZY = Math.min(YY.kQ, vY) / vY,
+       OO.LE = yO ? Math.min(OO.LE + nO / zO * LO, nO) : 0, 0 === EO ? OO.zE = 0 : kO ? OO.zE = LO : OO.zE += LO;
+       const hO = Math.min(OO.zE, zO) / zO,
```

#### 2942. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27733` → after: `L27937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27937) · [Before (L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27733)

```diff
-   44242: (YY, QY, bY) => {
+   43938: (OO, yO, EO) => {
```

#### 2943. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27735` → after: `L27939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27939) · [Before (L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27735)

```diff
-       e: () => lY
+       f: () => kO
```

#### 2944. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27739-L28265` → after: `L27943-L27944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27943-L27944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L27943-L27944) · [Before (L27739-L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L27739-L28265)

```diff
-   38275: () => {},
-   43884: (YY, QY, bY) => {
-     var lY = {
-       "./67/67_Atlas.png": 30341,
-       "./67/67_Model.glb": 36836,
-       "./67/67_Reconstructed.glb": 36841,
-       "./67/variations/0_67_default.png": 30348,
-       "./Armour Collector/Armour Collector_Atlas.png": 30351,
-       "./Armour Collector/Armour Collector_Model.glb": 36843,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 36847,
-       "./Armour Collector/variations/0_armour collector_default.png": 30353,
-       "./Bear/BearSaddle_Atlas.png": 30356,
-       "./Bear/Bear_Atlas.png": 30363,
-       "./Bear/Bear_Model.glb": 36851,
-       "./Bear/variations/0_bear_default.png": 30368,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 30372,
- ... (511 more removed lines; see GitHub link above)
+   37986: () => {},
+   44336: OO => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L4)

```diff
-   11855: (YY, QY, bY) => {
+   11602: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L8-L9)

```diff
-       h: () => qY,
-       l: () => VY
+       g: () => nO,
+       k: () => BO
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L11)

```diff
-     var lY = bY(2569);
+     var kO = EO(2463);
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L15)

```diff
-       return null !== (YY = null === (QY = lY.c.get("_spectatorHud")) || void 0 === QY ? void 0 : QY.watchingId) && void 0 !== YY ? YY : null
+       return null !== (OO = null === (yO = kO.e.get("_spectatorHud")) || void 0 === yO ? void 0 : yO.watchingId) && void 0 !== OO ? OO : null
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L31)

```diff
-       return null === bY ? QY(YY) : `${YY}` === `${bY}`
+       return null === EO ? yO(OO) : `${OO}` === `${EO}`
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L36)

```diff
-       return lY.c.subscribe("_spectatorHud", (() => {
+       return kO.e.subscribe("_spectatorHud", (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L42)

```diff
-   41834: (YY, QY, bY) => {
+   41487: (OO, yO, EO) => {
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L45-L50` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L45-L48) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L45-L50)

```diff
-       E: () => mY,
-       I: () => rY,
-       b: () => yY,
-       f: () => FY,
-       h: () => GY,
-       l: () => DY,
+       c: () => HO,
+       g: () => wO,
+       j: () => KO,
+       k: () => RO,
```

#### 9. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L54-L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L55) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L54-L55)

```diff
-       x: () => oY,
-       z: () => eY
+       x: () => fO
```

#### 10. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L57-L59` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L57-L59) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L57-L59)

```diff
-     var lY = bY(1847),
-       HY = bY(41843),
-       vY = bY(18);
+     var kO = EO(1700),
+       LO = EO(41492),
+       zO = EO(24);
```

#### 11. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L74)

```diff
-       (0, HY.e)(QY, pY) || (pY = QY, vY.n.Rp(qY, pY))
+       (0, LO.c)(yO, QO) || (QO = yO, zO.l.Bh(nO, QO))
```

#### 12. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L82)

```diff
-       0 === YY.size && 0 === ZY.size || (ZY = new Map(YY), vY.n.Rp(BY, ZY))
+       0 === OO.size && 0 === hO.size || (hO = new Map(OO), zO.l.Bh(dO, hO))
```

#### 13. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L90)

```diff
-       YY.length === fY.size && YY.every(((YY, QY) => fY.get(YY) === QY)) || (fY = new Map(YY.map(((YY, QY) => [YY, QY]))), vY.n.Rp(VY, fY))
+       OO.length === VO.size && OO.every(((OO, yO) => VO.get(OO) === yO)) || (VO = new Map(OO.map(((OO, yO) => [OO, yO]))), zO.l.Bh(BO, VO))
```

#### 14. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L100)

```diff
-         return lY ? null !== (HY = lY.stepsAway) && void 0 !== HY ? HY : 1 : QY.has(YY.name) ? -1 : 0
+         return kO ? null !== (LO = kO.stepsAway) && void 0 !== LO ? LO : 1 : yO.has(OO.name) ? -1 : 0
```

#### 15. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L124)

```diff
-       vY.n.Rp(yY, bY)
+       zO.l.Bh(HO, EO)
```

#### 16. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L132)

```diff
-       return (0, lY.b)(qY, CY)
+       return (0, kO.d)(nO, tO)
```

#### 17. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L136)

```diff
-       return (0, lY.b)(BY, FY)
+       return (0, kO.d)(dO, wO)
```

#### 18. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L140)

```diff
-       return (0, lY.b)(VY, KY)
+       return (0, kO.d)(BO, DO)
```

#### 19. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L143)

```diff
-   41558: (YY, QY, bY) => {
+   41225: (OO, yO, EO) => {
```

#### 20. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L145` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L145-L146) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L145)

```diff
-       e: () => qY,
+       b: () => nO,
+       f: () => wO,
```

#### 21. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L147-L150` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L148-L150) · [Before (L147-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L147-L150)

```diff
-       k: () => HY,
-       m: () => BY,
-       p: () => yY,
-       s: () => fY
+       j: () => dO,
+       n: () => HO,
+       q: () => VO
```

#### 22. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L152)

```diff
-     var lY = bY(41562);
+     var kO = EO(41229);
```

#### 23. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L176)

```diff
-       return QY.style[YY] = "0", QY.style.height = 100 * lY.d + "%", QY.style.background = "#000000", QY.style.pointerEvents = "auto", fY(QY), QY
+       return yO.style[OO] = "0", yO.style.height = 100 * kO.c + "%", yO.style.background = "#000000", yO.style.pointerEvents = "auto", VO(yO), yO
```

#### 24. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L208)

```diff
-         } = this.getElements(), HY = null !== (bY = VY) && void 0 !== bY ? bY : this.getContainer();
+         } = this.getElements(), LO = null !== (EO = BO) && void 0 !== EO ? EO : this.getContainer();
```

#### 25. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L210)

```diff
-         const vY = this.markHost(QY > 0 ? VY : null, QY >= 1);
+         const zO = this.markHost(yO > 0 ? BO : null, yO >= 1);
```

#### 26. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L260)

```diff
-   41752: (YY, QY, bY) => {
+   41423: (OO, yO, EO) => {
```

#### 27. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L262-L266` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L262-L266) · [Before (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L262-L266)

```diff
-       C: () => pY,
-       e: () => lY,
-       i: () => HY,
-       l: () => fY,
-       m: () => ZY,
+       D: () => QO,
+       c: () => kO,
+       f: () => LO,
+       j: () => VO,
+       k: () => hO,
```

#### 28. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L268)

```diff
-       p: () => oY,
+       r: () => gO,
```

#### 29. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L270-L271` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L270-L271) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L270-L271)

```diff
-       x: () => yY,
-       y: () => VY
+       v: () => HO,
+       z: () => BO
```

#### 30. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L290)

```diff
-       return QY < vY ? QY : 0
+       return yO < zO ? yO : 0
```

#### 31. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L319)

```diff
-   42019: (YY, QY, bY) => {
+   41670: (OO, yO, EO) => {
```

#### 32. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L321)

```diff
-       e: () => fY,
+       d: () => VO,
```

#### 33. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L323-L324` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L323-L324) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L323-L324)

```diff
-       i: () => ZY,
-       j: () => pY
+       j: () => hO,
+       k: () => QO
```

#### 34. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L326)

```diff
-     var lY = bY(41752);
+     var kO = EO(41423);
```

#### 35. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L334)

```diff
-       const HY = bY * lY.i;
+       const LO = EO * kO.f;
```

#### 36. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L351-L352` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L351-L352) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L351-L352)

```diff
-         const HY = null !== (QY = YY.dragHeading) && void 0 !== QY ? QY : 0,
-           vY = null !== (bY = YY.dragPitch) && void 0 !== bY ? bY : 0;
+         const LO = null !== (yO = OO.dragHeading) && void 0 !== yO ? yO : 0,
+           zO = null !== (EO = OO.dragPitch) && void 0 !== EO ? EO : 0;
```

#### 37. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L354)

```diff
-         this.yaw = (0, lY.y)(0, this.yaw + HY);
+         this.yaw = (0, kO.z)(0, this.yaw + LO);
```

#### 38. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L384-L387` → after: `L384-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L384-L387) · [Before (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L384-L387)

```diff
-         const HY = bY > 0 ? YY.pitch + this.pitch - lY.e : YY.pitch + this.pitch + lY.e;
-         (bY > 0 ? HY > 0 : bY < 0 && HY < 0) && (this.pitch -= bY > 0 ? Math.min(HY, bY) : Math.max(HY, bY)), Number.isFinite(YY.pitch) && (this.pitch = Math.max(-lY.e - qY - YY.pitch, Math.min(lY.e + qY - YY.pitch, this.pitch)));
-         const vY = (0, lY.m)(YY.pitch + this.pitch);
-         return QY.heading = (0, lY.x)(YY.heading + this.yaw), QY.pitch = vY, QY
+         const LO = EO > 0 ? OO.pitch + this.pitch - kO.c : OO.pitch + this.pitch + kO.c;
+         (EO > 0 ? LO > 0 : EO < 0 && LO < 0) && (this.pitch -= EO > 0 ? Math.min(LO, EO) : Math.max(LO, EO)), Number.isFinite(OO.pitch) && (this.pitch = Math.max(-kO.c - nO - OO.pitch, Math.min(kO.c + nO - OO.pitch, this.pitch)));
+         const zO = (0, kO.k)(OO.pitch + this.pitch);
+         return yO.heading = (0, kO.v)(OO.heading + this.yaw), yO.pitch = zO, yO
```

#### 39. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L391)

```diff
-   42016: (YY, QY, bY) => {
+   41662: (OO, yO, EO) => {
```

#### 40. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L393-L398` → after: `L393-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L393-L398) · [Before (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L393-L398)

```diff
-       d: () => qY,
-       f: () => HY,
-       g: () => vY,
-       h: () => lY,
-       k: () => pY,
-       o: () => ZY,
+       c: () => nO,
+       e: () => LO,
+       i: () => zO,
+       l: () => kO,
+       m: () => QO,
+       p: () => hO,
```

#### 41. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L448)

```diff
-           bY > HY ? YY = pY : QY = pY, pY = (YY + QY) / 2
+           EO > LO ? OO = QO : yO = QO, QO = (OO + yO) / 2
```

#### 42. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L469)

```diff
-   41562: (YY, QY, bY) => {
+   41229: (OO, yO, EO) => {
```

#### 43. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L471)

```diff
-       d: () => lY,
+       c: () => kO,
```

#### 44. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L477)

```diff
-   41491: (YY, QY, bY) => {
+   41158: (OO, yO, EO) => {
```

#### 45. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L479)

```diff
-     (0, bY(1517).b)(lY)
+     (0, EO(1358).d)(kO)
```

#### 46. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L481)

```diff
-   41874: (YY, QY, bY) => {
+   41522: (OO, yO, EO) => {
```

#### 47. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L483` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L483-L484) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L483)

```diff
-       e: () => CY,
+       d: () => tO,
+       g: () => VO,
```

#### 48. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L485-L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L486) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L485-L486)

```diff
-       i: () => pY,
-       l: () => ZY
+       i: () => hO
```

#### 49. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L490-L493` → after: `L490-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L490-L493) · [Before (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L490-L493)

```diff
-     var vY = bY(12523),
-       qY = bY(41882),
-       BY = bY(4347),
-       VY = bY(18);
+     var zO = EO(12286),
+       nO = EO(41531),
+       dO = EO(4234),
+       BO = EO(24);
```

#### 50. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L513)

```diff
-             if (YY !== qY.g)
+             if (OO !== nO.c)
```

#### 51. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L515)

```diff
-                 if (YY !== vY.h) Promise.all([bY.e(145), bY.e(142), bY.e(137)]).then((() => bY(55158))).then((bY => {
+                 if (OO !== zO.i) Promise.all([EO.e(145), EO.e(142), EO.e(137)]).then((() => EO(54813))).then((EO => {
```

#### 52. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L521)

```diff
-                   console.error(`Game message ${YY} failed`, QY)
+                   console.error(`Game message ${OO} failed`, yO)
```

#### 53. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L524)

```diff
-                   const lY = (0, vY.d)(QY);
+                   const kO = (0, zO.b)(yO);
```

#### 54. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L526)

```diff
-                   bY.e(243).then((() => bY(12521))).then((YY => {
+                   EO.e(243).then((() => EO(12279))).then((OO => {
```

#### 55. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L532)

```diff
-                     console.error(`Game message ${YY} failed`, QY)
+                     console.error(`Game message ${OO} failed`, yO)
```

#### 56. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L548)

```diff
-           return QY.length > 0 ? QY : null
+           return yO.length > 0 ? yO : null
```

#### 57. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L551)

```diff
-         bY.e(358).then((() => bY(55154))).then((YY => {
+         EO.e(358).then((() => EO(54808))).then((OO => {
```

#### 58. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L557)

```diff
-           console.error(`Game message ${YY} failed`, QY)
+           console.error(`Game message ${OO} failed`, yO)
```

#### 59. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L559)

```diff
-       } else(0, BY.c)() && Promise.all([bY.e(303), bY.e(334), bY.e(279)]).then((() => bY(43530))).then((YY => {
+       } else(0, dO.b)() && Promise.all([EO.e(303), EO.e(334), EO.e(279)]).then((() => EO(43237))).then((OO => {
```

#### 60. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L567-L569` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L567-L569) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L567-L569)

```diff
-       else VY.n.Rp("showPetUi", QY);
-       else VY.n.Rp("WorldLinkedSchematic", QY);
-       else VY.n.Rp("refetchCode")
+       else BO.l.Bh("showPetUi", yO);
+       else BO.l.Bh("WorldLinkedSchematic", yO);
+       else BO.l.Bh("refetchCode")
```

#### 61. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L572)

```diff
-   41843: (YY, QY, bY) => {
+   41492: (OO, yO, EO) => {
```

#### 62. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L577)

```diff
-       e: () => lY
+       c: () => kO
```

#### 63. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L580)

```diff
-   7471: (YY, QY, bY) => {
+   7275: (OO, yO, EO) => {
```

#### 64. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L583-L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L584) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L583-L584)

```diff
-       e: () => vY,
-       h: () => BY
+       f: () => dO
```

#### 65. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L586-L587` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L586-L587) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L586-L587)

```diff
-     var lY = bY(4127),
-       HY = bY(7479);
+     var kO = EO(4041),
+       LO = EO(7279);
```

#### 66. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L594)

```diff
-       return "mid-fire" === QY && 0 !== (bY & lY.d.AltLeftClick)
+       return "mid-fire" === yO && 0 !== (EO & kO.e.AltLeftClick)
```

#### 67. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L605)

```diff
-       const QY = HY.c[255 & YY];
+       const yO = LO.d[255 & OO];
```

#### 68. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L610)

```diff
-           down: 0 !== (bY & lY.d.Down),
+           down: 0 !== (EO & kO.e.Down),
```

#### 69. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L617)

```diff
-   41691: (YY, QY, bY) => {
+   41350: (OO, yO, EO) => {
```

#### 70. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L619-L620)

```diff
-       e: () => CY,
-       i: () => fY,
+       d: () => tO,
+       f: () => VO,
```

#### 71. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L622-L623` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L622-L623) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L622-L623)

```diff
-       m: () => GY,
-       o: () => ZY
+       n: () => KO,
+       r: () => hO
```

#### 72. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L625-L630` → after: `L625-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L625-L630) · [Before (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L625-L630)

```diff
-     var lY = bY(16),
-       HY = bY(4127),
-       vY = bY(4133),
-       qY = bY(4139),
-       BY = bY(4293),
-       VY = bY(18);
+     var kO = EO(21),
+       LO = EO(4041),
+       zO = EO(4050),
+       nO = EO(4054),
+       dO = EO(4185),
+       BO = EO(24);
```

#### 73. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L635-L636` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L635-L636) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L635-L636)

```diff
-       if (yY = 0 !== YY || 0 !== QY, (0, qY.d)() && yY) return !1;
-       const bY = (0, vY.q)(HY.i.Joystick, 0, YY, QY, 0);
+       if (HO = 0 !== OO || 0 !== yO, (0, nO.b)() && HO) return !1;
+       const EO = (0, zO.u)(LO.j.Joystick, 0, OO, yO, 0);
```

#### 74. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L668)

```diff
-       return document.documentElement.classList.contains(BY.m)
+       return document.documentElement.classList.contains(dO.g)
```

#### 75. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L732) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L732)

```diff
-         if (!QY) return void this.write(HY.i.TouchZone, YY, 0, 0, 0);
+         if (!yO) return void this.write(LO.j.TouchZone, OO, 0, 0, 0);
```

#### 76. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L737)

```diff
-         this.write(HY.i.TouchZone, YY, vY.x - this.canvasLeft, vY.y - this.canvasTop, eY(bY.width, bY.height));
+         this.write(LO.j.TouchZone, OO, zO.x - this.canvasLeft, zO.y - this.canvasTop, UO(EO.width, EO.height));
```

#### 77. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L739)

```diff
-         this.write(HY.i.TouchZone, 256 | YY, 0, 0, qY ? eY(qY.width, qY.height) : 0)
+         this.write(LO.j.TouchZone, 256 | OO, 0, 0, nO ? UO(nO.width, nO.height) : 0)
```

#### 78. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L743)

```diff
-           bY = lY.d.get("worldPanelHud");
+           EO = kO.e.get("worldPanelHud");
```

#### 79. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L751-L752` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L751-L752) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L751-L752)

```diff
-     }(vY.q);
-     (0, VY.p)(BY.f, (() => {
+     }(zO.u);
+     (0, BO.n)(dO.c, (() => {
```

#### 80. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L756)

```diff
-   41882: (YY, QY, bY) => {
+   41531: (OO, yO, EO) => {
```

#### 81. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L758-L760` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L758-L760) · [Before (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L758-L760)

```diff
-       e: () => HY,
-       g: () => lY,
-       i: () => BY
+       b: () => LO,
+       c: () => kO,
+       g: () => dO
```

#### 82. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L771)

```diff
-       return qY(YY) && vY.includes(YY.achKind) ? YY : (console.warn("Ignored a malformed achievements message"), null)
+       return nO(OO) && zO.includes(OO.achKind) ? OO : (console.warn("Ignored a malformed achievements message"), null)
```

#### 83. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L774)

```diff
-   12523: (YY, QY, bY) => {
+   12286: (OO, yO, EO) => {
```

#### 84. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L776-L778` → after: `L776-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/122.js#L776-L778) · [Before (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/122.js#L776-L778)

```diff
-       d: () => VY,
-       g: () => qY,
-       h: () => lY
+       b: () => BO,
+       e: () => nO,
+       i: () => kO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L4)

```diff
-   43268: (YY, QY, bY) => {
+   42955: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L7-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L7-L9)

```diff
-       e: () => qY
-     });
-     var lY = bY(18);
+       c: () => nO
+     });
+     var kO = EO(24);
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L17-L23` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L17-L23) · [Before (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L17-L23)

```diff
-       HY !== YY && (HY = YY, lY.n.Rp("replayViewer|videoExportChanged"))
-     }
-   },
-   38704: (YY, QY, bY) => {
-     bY.d(QY, {
-       c: () => BY,
-       g: () => vY,
+       LO !== OO && (LO = OO, kO.l.Bh("replayViewer|videoExportChanged"))
+     }
+   },
+   38404: (OO, yO, EO) => {
+     EO.d(yO, {
+       d: () => dO,
+       f: () => zO,
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L44)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => bY(2297))), Promise.resolve().then((() => bY(1776)))]);
+           }] = await Promise.all([Promise.resolve().then((() => EO(2158))), Promise.resolve().then((() => EO(1631)))]);
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L60-L70` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L60-L70) · [Before (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L60-L70)

```diff
-   41448: (YY, QY, bY) => {
-     bY.d(QY, {
-       c: () => fY,
-       e: () => pY,
-       i: () => CY,
-       m: () => ZY
-     });
-     var lY = bY(446),
-       HY = bY(1171),
-       vY = bY(1271),
-       qY = bY(29);
+   41126: (OO, yO, EO) => {
+     EO.d(yO, {
+       d: () => VO,
+       h: () => QO,
+       k: () => tO,
+       n: () => hO
+     });
+     var kO = EO(404),
+       LO = EO(1048),
+       zO = EO(1140),
+       nO = EO(32);
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L80-L95` → after: `L80-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L80-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L80-L95) · [Before (L80-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L80-L95)

```diff
-       let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
-       (0, vY.i)(YY, BY)
-     }
- 
-     function ZY() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).setItem(yY, !0)
-     }
- 
-     function fY() {
-       let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
-       return (0, vY.d)(YY, BY)
-     }
- 
-     function CY(YY) {
-       let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY.m;
-       const bY = (0, vY.d)(QY, BY),
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
+       (0, zO.f)(OO, dO)
+     }
+ 
+     function hO() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).setItem(HO, !0)
+     }
+ 
+     function VO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
+       return (0, zO.c)(OO, dO)
+     }
+ 
+     function tO(OO) {
+       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.k;
+       const EO = (0, zO.c)(yO, dO),
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L101)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).getItem(yY)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).getItem(HO)
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L104-L108` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L104-L108) · [Before (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L104-L108)

```diff
-       return fY = null !== bY && null !== pY && (0, vY.g)(QY, BY) && function(YY, QY, bY) {
-           const HY = (0, lY.Wb)(YY),
-             vY = (0, lY.Wb)(QY),
-             qY = (0, lY.Pb)(YY),
-             BY = (0, lY.Pb)(QY);
+       return VO = null !== EO && null !== QO && (0, zO.d)(yO, dO) && function(OO, yO, EO) {
+           const LO = (0, kO.Cb)(OO),
+             zO = (0, kO.Cb)(yO),
+             nO = (0, kO.Ab)(OO),
+             dO = (0, kO.Ab)(yO);
```

#### 9. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L110)

```diff
-         }(pY, YY, ZY) ? bY : (0, HY.f)(), (0, vY.k)(QY, BY, fY), QY.setItem(VY, YY),
+         }(QO, OO, hO) ? EO : (0, LO.g)(), (0, zO.i)(yO, dO, VO), yO.setItem(BO, OO),
```

#### 10. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L112)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).removeItem(yY)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).removeItem(HO)
```

#### 11. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L116-L119` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L116-L119) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L116-L119)

```diff
-   43336: (YY, QY, bY) => {
-     bY.d(QY, {
-       b: () => fY,
-       f: () => BY,
+   43032: (OO, yO, EO) => {
+     EO.d(yO, {
+       e: () => VO,
+       h: () => dO,
```

#### 12. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L121-L125` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L121-L125) · [Before (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L121-L125)

```diff
-       j: () => qY,
-       m: () => VY,
-       p: () => ZY
-     });
-     var lY = bY(5570);
+       l: () => nO,
+       o: () => BO,
+       r: () => hO
+     });
+     var kO = EO(5445);
```

#### 13. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L151)

```diff
-         return null === YY ? QY : null === QY ? YY : Math.min(YY, QY)
+         return null === OO ? yO : null === yO ? OO : Math.min(OO, yO)
```

#### 14. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L156-L161` → after: `L156-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L156-L161) · [Before (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L156-L161)

```diff
-         return bY >= 1 && bY <= 64 ? bY : null
-       }(location.search), (0, lY.k)() ? yY : null)
-     }
- 
-     function ZY(YY, QY) {
-       return null === QY ? YY : {
+         return EO >= 1 && EO <= 64 ? EO : null
+       }(location.search), (0, kO.k)() ? HO : null)
+     }
+ 
+     function hO(OO, yO) {
+       return null === yO ? OO : {
```

#### 15. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L168)

```diff
-       return null === QY ? YY : ZY(null !== YY && void 0 !== YY ? YY : {
+       return null === yO ? OO : hO(null !== OO && void 0 !== OO ? OO : {
```

#### 16. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L174-L175` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L174-L176) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L174-L175)

```diff
-   7471: (YY, QY, bY) => {
-     bY.d(QY, {
+   7275: (OO, yO, EO) => {
+     EO.d(yO, {
+       b: () => BO,
```

#### 17. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L177-L181` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L178-L181) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L177-L181)

```diff
-       e: () => vY,
-       h: () => BY
-     });
-     var lY = bY(4127),
-       HY = bY(7479);
+       f: () => dO
+     });
+     var kO = EO(4041),
+       LO = EO(7279);
```

#### 18. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L188)

```diff
-       return "mid-fire" === QY && 0 !== (bY & lY.d.AltLeftClick)
+       return "mid-fire" === yO && 0 !== (EO & kO.e.AltLeftClick)
```

#### 19. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L199)

```diff
-       const QY = HY.c[255 & YY];
+       const yO = LO.d[255 & OO];
```

#### 20. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L204)

```diff
-           down: 0 !== (bY & lY.d.Down),
+           down: 0 !== (EO & kO.e.Down),
```

#### 21. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L211-L214` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L211-L214) · [Before (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L211-L214)

```diff
-   43359: (YY, QY, bY) => {
-     bY.d(QY, {
-       b: () => HY,
-       e: () => vY
+   43049: (OO, yO, EO) => {
+     EO.d(yO, {
+       d: () => LO,
+       g: () => zO
```

#### 22. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L231-L238` → after: `L231-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L231-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L231-L238) · [Before (L231-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L231-L238)

```diff
-   40960: (YY, QY, bY) => {
-     bY.d(QY, {
-       d: () => pY,
-       h: () => VY,
-       i: () => BY,
-       m: () => yY
-     });
-     var lY = bY(2561);
+   40608: (OO, yO, EO) => {
+     EO.d(yO, {
+       c: () => QO,
+       f: () => BO,
+       j: () => dO,
+       l: () => HO
+     });
+     var kO = EO(2445);
```

#### 23. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L252)

```diff
-       HY = YY, vY++, (0, lY.c)();
+       LO = OO, zO++, (0, kO.b)();
```

#### 24. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L260-L263` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/123.js#L260-L263) · [Before (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/123.js#L260-L263)

```diff
-   43439: (YY, QY, bY) => {
-     bY.d(QY, {
-       d: () => vY,
-       g: () => HY
+   43130: (OO, yO, EO) => {
+     EO.d(yO, {
+       b: () => zO,
+       d: () => LO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   54407: (YY, QY, bY) => {
+   54019: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L7-L13` → after: `L7-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L7-L13) · [Before (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L7-L13)

```diff
-       DOCS_AGENT_PART_CHARS: () => tQ.e,
-       DOCS_LLMS_FULL_TXT_PATH: () => tQ.i,
-       DOCS_LLMS_TXT_PATH: () => tQ.m,
-       DOCS_LLMS_TXT_URL: () => tQ.q,
-       ROOT_LLMS_TXT_PATH: () => tQ.t,
-       allGamemodeSettings: () => lY.d,
-       arcadeModeStaticConfig: () => FY.b,
+       DOCS_AGENT_PART_CHARS: () => qy.b,
+       DOCS_LLMS_FULL_TXT_PATH: () => qy.c,
+       DOCS_LLMS_TXT_PATH: () => qy.f,
+       DOCS_LLMS_TXT_URL: () => qy.g,
+       ROOT_LLMS_TXT_PATH: () => qy.h,
+       allGamemodeSettings: () => kO.b,
+       arcadeModeStaticConfig: () => wO.c,
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L15)

```diff
-       backroomsStaticConfig: () => vQ.e,
+       backroomsStaticConfig: () => zy.b,
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L17-L18)

```diff
-       bedwarsStaticConfig: () => wY.e,
-       bloxdAggregatorConfig: () => BY.d,
+       bedwarsStaticConfig: () => mO.b,
+       bloxdAggregatorConfig: () => dO.e,
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L20-L22` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L20-L22) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L20-L22)

```diff
-       bloxdStagingAggregatorConfig: () => yY.b,
-       bridgeBattleStaticConfig: () => UY.b,
-       canCreateCustomLobbies: () => lY.e,
+       bloxdStagingAggregatorConfig: () => HO.e,
+       bridgeBattleStaticConfig: () => NO.d,
+       canCreateCustomLobbies: () => kO.f,
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L24-L25)

```diff
-       carDashStaticConfig: () => aY.d,
-       classicStaticConfig: () => zY.f,
+       carDashStaticConfig: () => PO.c,
+       classicStaticConfig: () => oO.c,
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L28-L29)

```diff
-       containmentBreachStaticConfig: () => bQ.b,
-       cookingStaticConfig: () => sY.e,
+       containmentBreachStaticConfig: () => Ey.e,
+       cookingStaticConfig: () => XO.c,
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L32)

```diff
-       crazyGamesNinetyNineNightsBundle: () => ZY.b,
+       crazyGamesNinetyNineNightsBundle: () => hO.c,
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L34-L36)

```diff
-       customGameSettings: () => lY.h,
-       customGamesListingHeading: () => OQ.d,
-       customGamesListingPath: () => OQ.h,
+       customGameSettings: () => kO.i,
+       customGamesListingHeading: () => Ty.e,
+       customGamesListingPath: () => Ty.f,
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L38-L42` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L38-L42) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L38-L42)

```diff
-       docsPageHtmlPath: () => tQ.v,
-       docsPageMarkdownPath: () => tQ.x,
-       docsPagePartPath: () => tQ.B,
-       docsPageTitles: () => cQ.b,
-       docsSitePageMarkdownPath: () => tQ.D,
+       docsPageHtmlPath: () => qy.l,
+       docsPageMarkdownPath: () => qy.o,
+       docsPagePartPath: () => qy.r,
+       docsPageTitles: () => Jy.e,
+       docsSitePageMarkdownPath: () => qy.v,
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L44-L45) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L44-L45)

```diff
-       doodleStaticConfig: () => cY.b,
-       dressUpStaticConfig: () => SY.b,
+       doodleStaticConfig: () => JO.e,
+       dressUpStaticConfig: () => eO.e,
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L47-L51` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L47-L51) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L47-L51)

```diff
-       escapeHtml: () => cQ.e,
-       eviltowerStaticConfig: () => eY.b,
-       exampleStaticConfig: () => xY.b,
-       extractionStaticConfig: () => nY.c,
-       firstPartyStudioGames: () => vY.b,
+       escapeHtml: () => Jy.f,
+       eviltowerStaticConfig: () => UO.e,
+       exampleStaticConfig: () => bO.d,
+       extractionStaticConfig: () => aO.d,
+       firstPartyStudioGames: () => zO.c,
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L53-L54)

```diff
-       gameImageVariantHeights: () => rQ.c,
-       gameImageVariantsEncoding: () => PQ.e,
+       gameImageVariantHeights: () => Zy.e,
+       gameImageVariantsEncoding: () => Gy.d,
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L56)

```diff
-       getConfiguredGameImagePaths: () => jQ.b,
+       getConfiguredGameImagePaths: () => vy.d,
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L58-L77` → after: `L58-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L58-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L58-L77) · [Before (L58-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L58-L77)

```diff
-       getCustomGameListingPage: () => OQ.j,
-       getCustomGamePagePath: () => cQ.i,
-       getCustomGamePageRedirectPath: () => cQ.j,
-       getCustomGameSchematicIdFromPath: () => cQ.l,
-       getCustomGameThumbnailCandidates: () => AQ.e,
-       getCustomGameThumbnailUrls: () => AQ.g,
-       getCustomGameUrlIdFromPath: () => cQ.m,
-       getFirstPartyStudioGameName: () => vY.d,
-       getGameCanonicalUrl: () => cQ.p,
-       getGameImageBlurhash: () => LQ.d,
-       getGameImagePath: () => jQ.d,
-       getGameImageVariantPath: () => rQ.k,
-       getGameImageVariantSource: () => mQ.b,
-       getGameImageVariants: () => mQ.f,
-       getGamePage: () => cQ.w,
-       getGamePageContentHeadings: () => hQ.e,
- ... (4 more removed lines; see GitHub link above)
+       getCustomGameListingPage: () => Ty.h,
+       getCustomGamePagePath: () => Jy.j,
+       getCustomGamePageRedirectPath: () => Jy.n,
+       getCustomGameSchematicIdFromPath: () => Jy.p,
+       getCustomGameThumbnailCandidates: () => cy.b,
+       getCustomGameThumbnailUrls: () => cy.d,
+       getCustomGameUrlIdFromPath: () => Jy.s,
+       getFirstPartyStudioGameName: () => zO.e,
+       getGameCanonicalUrl: () => Jy.t,
+       getGameImageBlurhash: () => Fy.b,
+       getGameImagePath: () => vy.h,
+       getGameImageVariantPath: () => Zy.l,
+       getGameImageVariantSource: () => fy.d,
+       getGameImageVariants: () => fy.h,
+       getGamePage: () => Jy.D,
+       getGamePageContentHeadings: () => py.g,
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L79-L82` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L79-L82) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L79-L82)

```diff
-       getIndexedGamePages: () => cQ.C,
-       getJsonLdScriptText: () => cQ.F,
-       getPathGamePageContentGame: () => cQ.I,
-       getPathSeoMetadata: () => cQ.L,
+       getIndexedGamePages: () => Jy.G,
+       getJsonLdScriptText: () => Jy.K,
+       getPathGamePageContentGame: () => Jy.O,
+       getPathSeoMetadata: () => Jy.S,
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L84-L90` → after: `L84-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L84-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L84-L90) · [Before (L84-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L84-L90)

```diff
-       getPlayerSeoMetadata: () => cQ.N,
-       getSeoMetaTagAttributes: () => cQ.O,
-       getShaderPackPolicy: () => lY.l,
-       getShaderPackSeoMetadata: () => cQ.R,
-       getStaticGameConfig: () => lY.o,
-       getStaticPageSeoMetadata: () => cQ.V,
-       getUndescribedPageSeoMetadata: () => cQ.Z,
+       getPlayerSeoMetadata: () => Jy.U,
+       getSeoMetaTagAttributes: () => Jy.X,
+       getShaderPackPolicy: () => kO.m,
+       getShaderPackSeoMetadata: () => Jy.Z,
+       getStaticGameConfig: () => kO.p,
+       getStaticPageSeoMetadata: () => Jy._,
+       getUndescribedPageSeoMetadata: () => Jy.$,
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L93-L94` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L93-L94) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L93-L94)

```diff
-       greenvilleStaticConfig: () => hY.c,
-       heroesvbrainrotsStaticConfig: () => YQ.b,
+       greenvilleStaticConfig: () => pO.d,
+       heroesvbrainrotsStaticConfig: () => Oy.c,
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L96-L97` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L96-L97) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L96-L97)

```diff
-       infectionStaticConfig: () => iY.c,
-       isGameIndexed: () => cQ._,
+       infectionStaticConfig: () => iO.e,
+       isGameIndexed: () => Jy.db,
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L100-L101)

```diff
-       loadGamePageContent: () => hQ.h,
-       luckyBattlegroundsStaticConfig: () => jY.d,
+       loadGamePageContent: () => py.j,
+       luckyBattlegroundsStaticConfig: () => vO.c,
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L104)

```diff
-       naturalDisasterStaticConfig: () => OY.c,
+       naturalDisasterStaticConfig: () => TO.d,
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L106)

```diff
-       normaliseFirstPartyGameNames: () => vY.f,
+       normaliseFirstPartyGameNames: () => zO.g,
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L111-L112` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L111-L112) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L111-L112)

```diff
-       piratesStaticConfig: () => mY.e,
-       plotsStaticConfig: () => LY.c,
+       piratesStaticConfig: () => fO.d,
+       plotsStaticConfig: () => FO.e,
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L114)

```diff
-       pvpCivStaticConfig: () => lQ.e,
+       pvpCivStaticConfig: () => ky.d,
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L116-L117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L116-L117) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L116-L117)

```diff
-       rankedStaticConfig: () => NY.e,
-       readDocsPageMarkdownPath: () => tQ.E,
+       rankedStaticConfig: () => IO.c,
+       readDocsPageMarkdownPath: () => qy.z,
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L119-L120` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L119-L120) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L119-L120)

```diff
-       renderSeoMetaTags: () => cQ.ab,
-       rocketParkourStaticConfig: () => EY.e,
+       renderSeoMetaTags: () => Jy.gb,
+       rocketParkourStaticConfig: () => xO.b,
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L122)

```diff
-       seoSiteOrigin: () => WQ.b,
+       seoSiteOrigin: () => uy.c,
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L126-L127` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L126-L127) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L126-L127)

```diff
-       skyblockStaticConfig: () => GY.d,
-       skywarsStaticConfig: () => AY.b,
+       skyblockStaticConfig: () => KO.c,
+       skywarsStaticConfig: () => cO.c,
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L130)

```diff
-       testGymStaticConfig: () => KY.b,
+       testGymStaticConfig: () => DO.d,
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L132)

```diff
-       tsunamiStaticConfig: () => IY.b,
+       tsunamiStaticConfig: () => YO.c,
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L136-L146` → after: `L136-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L136-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L136-L145) · [Before (L136-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L136-L146)

```diff
-     var lY = bY(131),
-       HY = bY(41468),
-       vY = bY(1345),
-       qY = bY(1370),
-       BY = bY(1341),
-       VY = bY(1333),
-       yY = bY(1335),
-       pY = bY(1326),
-       ZY = bY(1323),
-       fY = bY(143),
-       CY = bY(171),
+     var kO = EO(111),
+       LO = EO(41132),
+       zO = EO(1210),
+       nO = EO(1221),
+       dO = EO(1208),
+       BO = EO(1194),
+       HO = EO(1203),
+       QO = EO(1192),
+       hO = EO(1183),
+       VO = EO(122),
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L148-L152` → after: `L147-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L147-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L147-L156) · [Before (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L148-L152)

```diff
-       FY = bY(154),
-       xY = bY(158),
-       KY = bY(167),
-       eY = bY(176),
-       DY = bY(181),
+       gO = EO(125),
+       wO = EO(132),
+       bO = EO(139),
+       DO = EO(144),
+       UO = EO(150),
+       RO = EO(159),
+       KO = EO(161),
+       cO = EO(169),
+       FO = EO(174),
+       fO = EO(178),
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L155-L156` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L162) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L155-L156)

```diff
-       LY = bY(201),
-       mY = bY(204),
+       mO = EO(205),
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L158-L163` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L164-L167) · [Before (L158-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L158-L163)

```diff
-       rY = bY(216),
-       jY = bY(219),
-       cY = bY(221),
-       hY = bY(229),
-       wY = bY(234),
-       dY = bY(236),
+       sO = EO(220),
+       oO = EO(225),
+       iO = EO(232),
+       lO = EO(235),
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L166-L167` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L172-L173) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L166-L167)

```diff
-       iY = bY(260),
-       uY = bY(265),
+       NO = EO(259),
+       IO = EO(266),
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L171-L177` → after: `L176-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L176-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L176-L181) · [Before (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L171-L177)

```diff
-       EY = bY(285),
-       UY = bY(292),
-       NY = bY(295),
-       IY = bY(297),
-       sY = bY(302),
-       nY = bY(310),
-       MY = bY(314),
+       aO = EO(289),
+       CO = EO(296),
+       PO = EO(299),
+       rO = EO(306),
+       WO = EO(311),
+       AO = EO(318),
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L179-L190` → after: `L183-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L183-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L183-L190) · [Before (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L179-L190)

```diff
-       XY = bY(331),
-       TY = bY(333),
-       RY = bY(338),
-       SY = bY(340),
-       JY = bY(349),
-       kY = bY(357),
-       YQ = bY(363),
-       QQ = bY(371),
-       bQ = bY(375),
-       lQ = bY(383),
-       HQ = bY(391),
-       vQ = bY(398);
+       SO = EO(325),
+       MO = EO(334),
+       Oy = EO(337),
+       yy = EO(346),
+       Ey = EO(348),
+       ky = EO(354),
+       Ly = EO(360),
+       zy = EO(366);
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L406-L413` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L406-L413) · [Before (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L406-L413)

```diff
-     var AQ = bY(2016),
-       LQ = bY(2027),
-       mQ = bY(6206),
-       PQ = bY(6210),
-       rQ = bY(2025),
-       jQ = bY(4922),
-       cQ = bY(1993),
-       hQ = bY(2036);
+     var cy = EO(1898),
+       Fy = EO(1908),
+       fy = EO(6064),
+       Gy = EO(6070),
+       Zy = EO(1901),
+       vy = EO(4812),
+       Jy = EO(1857),
+       py = EO(1922);
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L416-L435` → after: `L416-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L416-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L416-L435) · [Before (L416-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L416-L435)

```diff
-       return `<${YY}><h2>${(0,cQ.e)(QY)}</h2>${bY}</${YY}>`
-     }
- 
-     function dQ(YY) {
-       return YY.map((YY => `<p>${(0,cQ.e)(YY)}</p>`)).join("")
-     }
- 
-     function gQ(YY) {
-       return `<ul>${YY.map((YY=>`<li>${YY}</li>`)).join("")}</ul>`
-     }
- 
-     function zQ(YY) {
-       return gQ(YY.map(cQ.e))
-     }
- 
-     function iQ(YY, QY) {
- ... (4 more removed lines; see GitHub link above)
+       return `<${OO}><h2>${(0,Jy.f)(yO)}</h2>${EO}</${OO}>`
+     }
+ 
+     function jy(OO) {
+       return OO.map((OO => `<p>${(0,Jy.f)(OO)}</p>`)).join("")
+     }
+ 
+     function sy(OO) {
+       return `<ul>${OO.map((OO=>`<li>${OO}</li>`)).join("")}</ul>`
+     }
+ 
+     function oy(OO) {
+       return sy(OO.map(Jy.f))
+     }
+ 
+     function iy(OO, yO) {
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L439)

```diff
-       const bY = (0, cQ.w)(YY);
+       const EO = (0, Jy.D)(OO);
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L441-L442` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L441-L442) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L441-L442)

```diff
-       const lY = await (0, hQ.h)(bY),
-         HY = (0, hQ.e)(lY),
+       const kO = await (0, py.j)(EO),
+         LO = (0, py.g)(kO),
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L448)

```diff
-           return `<h3>${(0,cQ.e)(QY)}</h3><p>${(0,cQ.e)(bY)}</p>`
+           return `<h3>${(0,Jy.f)(yO)}</h3><p>${(0,Jy.f)(EO)}</p>`
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L450-L454` → after: `L450-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L450-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L450-L454) · [Before (L450-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L450-L454)

```diff
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,cQ.e)(lY.name)}</h1><p>${(0,cQ.e)(lY.description)}</p></header>`,wQ("section",HY.whatIs,dQ(lY.whatIs)),wQ("section",HY.howToPlay,dQ(lY.howToPlay)) … [truncated]
-     }
-     var OQ = bY(2030),
-       WQ = bY(773),
-       tQ = bY(7487)
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,Jy.f)(kO.name)}</h1><p>${(0,Jy.f)(kO.description)}</p></header>`,my("section",LO.whatIs,jy(kO.whatIs)),my("section",LO.howToPlay,jy(kO.howToPlay)) … [truncated]
+     }
+     var Ty = EO(1913),
+       uy = EO(716),
+       qy = EO(7291)
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L456)

```diff
-   7487: (YY, QY, bY) => {
+   7291: (OO, yO, EO) => {
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L458-L465` → after: `L458-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L458-L465) · [Before (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L458-L465)

```diff
-       B: () => ZY,
-       D: () => FY,
-       E: () => CY,
-       e: () => HY,
-       i: () => VY,
-       m: () => vY,
-       q: () => qY,
-       t: () => BY,
+       b: () => LO,
+       c: () => BO,
+       f: () => zO,
+       g: () => nO,
+       h: () => dO,
+       l: () => bO,
+       o: () => QO,
+       r: () => hO,
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L467)

```diff
-       x: () => pY
+       z: () => tO
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L469)

```diff
-     var lY = bY(773);
+     var kO = EO(716);
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L472)

```diff
-       qY = `${lY.b}${vY}`,
+       nO = `${kO.c}${zO}`,
```

#### 49. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L481)

```diff
-       return `/docs/${yY(YY)}.md`
+       return `/docs/${HO(OO)}.md`
```

#### 50. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L485)

```diff
-       return `/docs/${yY(YY)}/${QY+1}.md`
+       return `/docs/${HO(OO)}/${yO+1}.md`
```

#### 51. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L506)

```diff
-       return `/docsHtml/${yY(YY)}.html`
+       return `/docsHtml/${HO(OO)}.html`
```

#### 52. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L509)

```diff
-   41468: (YY, QY, bY) => {
+   41132: (OO, yO, EO) => {
```

#### 53. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L513)

```diff
-     var lY = bY(131);
+     var kO = EO(111);
```

#### 54. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/124.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/124.js#L517)

```diff
-       return null !== (QY = null === (bY = (0, lY.o)(YY)) || void 0 === bY ? void 0 : bY.defaultListedVariation) && void 0 !== QY ? QY : YY
+       return null !== (yO = null === (EO = (0, kO.p)(OO)) || void 0 === EO ? void 0 : EO.defaultListedVariation) && void 0 !== yO ? yO : OO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (115 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   40976: (YY, QY, bY) => {
+   40638: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L6)

```diff
-       c: () => BY,
+       d: () => dO,
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L9)

```diff
-     var lY = bY(5922);
+     var kO = EO(5810);
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L14)

```diff
-       return vY ??= bY.e(293).then((() => bY(40826))).then((YY => {
+       return zO ??= EO.e(293).then((() => EO(40462))).then((OO => {
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L22)

```diff
-             vY = (0, lY.v)(QY);
+             zO = (0, kO.t)(yO);
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L26)

```diff
-             for (const BY of bY.split(lY.r)) HY.add(BY);
+             for (const dO of EO.split(kO.p)) LO.add(dO);
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L28)

```diff
-         }(QY.split(lY.r), bY, vY)
+         }(yO.split(kO.p), EO, zO)
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L39)

```diff
-   40901: (YY, QY, bY) => {
+   40543: (OO, yO, EO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L42)

```diff
-       f: () => cY,
+       h: () => JO,
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L44)

```diff
-       m: () => wY
+       l: () => mO
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L46-L63` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L46-L63) · [Before (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L46-L63)

```diff
-     var lY = bY(40905),
-       HY = bY(9798),
-       vY = bY(9886),
-       qY = bY(40909),
-       BY = bY(40913),
-       VY = bY(40919),
-       yY = bY(10204),
-       pY = bY(10319),
-       ZY = bY(40923),
-       fY = bY(10540),
-       CY = bY(9655),
-       oY = bY(10803),
-       FY = bY(40928),
-       xY = bY(40930),
-       KY = bY(10838),
-       eY = bY(40935),
- ... (2 more removed lines; see GitHub link above)
+     var kO = EO(40551),
+       LO = EO(9562),
+       zO = EO(9632),
+       nO = EO(40553),
+       dO = EO(40562),
+       BO = EO(40568),
+       HO = EO(9962),
+       QO = EO(10107),
+       hO = EO(40575),
+       VO = EO(10323),
+       tO = EO(9403),
+       gO = EO(10582),
+       wO = EO(40582),
+       bO = EO(40586),
+       DO = EO(10607),
+       UO = EO(40592),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L65-L69` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L65-L69) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L65-L69)

```diff
-         redTeam: vY.d,
-         blueTeam: xY.e,
-         greenTeam: DY.g,
-         yellowTeam: KY.h,
-         cyanTeam: VY.c,
+         redTeam: zO.f,
+         blueTeam: bO.h,
+         greenTeam: RO.i,
+         yellowTeam: DO.g,
+         cyanTeam: BO.e,
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L72-L74) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L72-L74)

```diff
-         grayTeam: ZY.g,
-         blackTeam: FY.g,
-         orangeTeam: eY.i,
+         grayTeam: hO.f,
+         blackTeam: wO.h,
+         orangeTeam: UO.f,
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L76-L78` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L76-L78) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L76-L78)

```diff
-         purpleTeam: fY.f,
-         magentaTeam: BY.f,
-         brownTeam: lY.e,
+         purpleTeam: VO.e,
+         magentaTeam: dO.h,
+         brownTeam: kO.h,
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L80-L81)

```diff
-         lightGrayTeam: yY.e,
-         lightBlueTeam: oY.c
+         lightGrayTeam: HO.d,
+         lightBlueTeam: gO.g
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L86)

```diff
-       return `team-${YY.iconName}`
+       return `team-${OO.iconName}`
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L91)

```diff
-         QY = GY.C[dY];
+         yO = KO.v[jO];
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L115)

```diff
-       return "string" === typeof YY && rY && null !== (QY = PY.get(YY.toLowerCase())) && void 0 !== QY ? QY : null
+       return "string" === typeof OO && ZO && null !== (yO = GO.get(OO.toLowerCase())) && void 0 !== yO ? yO : null
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L124)

```diff
-   40895: (YY, QY, bY) => {
+   40538: (OO, yO, EO) => {
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L126-L127` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L126-L127) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L126-L127)

```diff
-       b: () => HY,
-       f: () => qY
+       d: () => LO,
+       e: () => nO
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L129)

```diff
-     var lY = bY(10937);
+     var kO = EO(10690);
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L136)

```diff
-         path: "string" === typeof lY ? lY : lY.join(" ")
+         path: "string" === typeof kO ? kO : kO.join(" ")
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L140)

```diff
-       ["trophy", HY(lY.d)]
+       ["trophy", LO(kO.e)]
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L145)

```diff
-       return null !== (QY = vY.get(YY)) && void 0 !== QY ? QY : null
+       return null !== (yO = zO.get(OO)) && void 0 !== yO ? yO : null
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L148)

```diff
-   40960: (YY, QY, bY) => {
+   40608: (OO, yO, EO) => {
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L150-L153` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L150-L153) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L150-L153)

```diff
-       d: () => pY,
-       h: () => VY,
-       i: () => BY,
-       m: () => yY
+       c: () => QO,
+       f: () => BO,
+       j: () => dO,
+       l: () => HO
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L155)

```diff
-     var lY = bY(2561);
+     var kO = EO(2445);
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L169)

```diff
-       HY = YY, vY++, (0, lY.c)();
+       LO = OO, zO++, (0, kO.b)();
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L177)

```diff
-   40974: (YY, QY, bY) => {
+   40632: (OO, yO, EO) => {
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L179)

```diff
-       e: () => qY,
+       d: () => nO,
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L182)

```diff
-     var lY = bY(40976);
+     var kO = EO(40638);
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L187)

```diff
-       return HY ??= bY.e(84).then((() => bY(44857))).catch((YY => {
+       return LO ??= EO.e(84).then((() => EO(44507))).catch((OO => {
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L201)

```diff
-   40898: (YY, QY, bY) => {
+   40540: (OO, yO, EO) => {
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L205-L210` → after: `L205-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L205-L210) · [Before (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L205-L210)

```diff
-     var lY = bY(7501),
-       HY = bY(1577),
-       vY = bY(717),
-       qY = bY(2603),
-       BY = bY(40901),
-       VY = bY(40892);
+     var kO = EO(7309),
+       LO = EO(1418),
+       zO = EO(681),
+       nO = EO(2510),
+       dO = EO(40543),
+       BO = EO(40532);
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L230)

```diff
-     const xY = new Set(lY.b);
+     const bO = new Set(kO.d);
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L233)

```diff
-       return "string" === typeof YY ? (0, VY.m)(YY, QY) : QY
+       return "string" === typeof OO ? (0, BO.q)(OO, yO) : yO
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L242)

```diff
-       const lY = null !== (bY = YY.applyTo) && void 0 !== bY ? bY : "both";
+       const kO = null !== (EO = OO.applyTo) && void 0 !== EO ? EO : "both";
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L248)

```diff
-       return "glow" === YY.style ? QY * ZY : Math.ceil(QY / 2) + 1
+       return "glow" === OO.style ? yO * hO : Math.ceil(yO / 2) + 1
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L253)

```diff
-       const AY = null !== (lY = FY(YY.info)) && void 0 !== lY ? lY : {},
+       const cO = null !== (kO = wO(OO.info)) && void 0 !== kO ? kO : {},
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L258)

```diff
-         rY = "" === LY || !0 === YY.mesh ? LY : (0, HY.b)(LY, !bY.canSeeRealPlayerNames, PY);
+         ZO = "" === FO || !0 === OO.mesh ? FO : (0, LO.c)(FO, !EO.canSeeRealPlayerNames, GO);
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L261-L262) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L261-L262)

```diff
-         cY = Object.hasOwn(vY.w, jY) ? vY.w[jY] : void 0,
-         hY = AY.content ? (0, VY.g)(AY.content, VY.d.DEFAULT_FONT_SIZE, bY, cY) : [{
+         JO = Object.hasOwn(zO.y, vO) ? zO.y[vO] : void 0,
+         pO = cO.content ? (0, BO.h)(cO.content, BO.d.DEFAULT_FONT_SIZE, EO, JO) : [{
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L276)

```diff
-         const YY = (0, VY.q)(HY);
+         const OO = (0, BO.u)(LO);
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L286-L287` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L286-L287) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L286-L287)

```diff
-         rank: qY.h[zY]
-       }), "number" === typeof YY.GV && wY.push({
+         rank: nO.j[oO]
+       }), "number" === typeof OO.qB && mO.push({
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L289)

```diff
-         text: ` ${YY.GV}m`,
+         text: ` ${OO.qB}m`,
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L293)

```diff
-       const iY = mY ? (0, VY.g)(mY, VY.d.DEFAULT_SUBTITLE_FONT_SIZE, bY) : null,
+       const iO = fO ? (0, BO.h)(fO, BO.d.DEFAULT_SUBTITLE_FONT_SIZE, EO) : null,
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L300-L301)

```diff
-         NY = (0, VY.e)(wY, QY, bY),
-         IY = (0, VY.e)(null !== iY && void 0 !== iY ? iY : [], QY, bY),
+         IO = (0, BO.g)(mO, yO, EO),
+         YO = (0, BO.g)(null !== iO && void 0 !== iO ? iO : [], yO, EO),
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L309)

```diff
-         XY = "never" === (null !== (pY = null === WY || void 0 === WY ? void 0 : WY.display) && void 0 !== pY ? pY : "onDamage") ? 0 : MY + aY,
+         rO = "never" === (null !== (QO = null === uO || void 0 === uO ? void 0 : uO.display) && void 0 !== QO ? QO : "onDamage") ? 0 : CO + PO,
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L328)

```diff
-           if (YY.fillStyle = uY, YY.fillRect(bQ, lQ, QQ, NY.height), (0, VY.l)(wY, (SY - kY) / 2 + VY.d.HORIZONTAL_PADDING / 2, lQ, NY.height, YY, bY, QY), iY) {
+           if (OO.fillStyle = lO, OO.fillRect(Ey, ky, yy, IO.height), (0, BO.o)(mO, (eO - MO) / 2 + BO.d.HORIZONTAL_PADDING / 2, ky, IO.height, OO, EO, yO), iO) {
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L330)

```diff
-             YY.fillStyle = OY, YY.fillRect(bQ, lY, QQ, IY.height), (0, VY.l)(iY, (SY - YQ) / 2 + VY.d.HORIZONTAL_PADDING / 2, lY, IY.height, YY, bY, QY)
+             OO.fillStyle = TO, OO.fillRect(Ey, kO, yy, YO.height), (0, BO.o)(iO, (eO - Oy) / 2 + BO.d.HORIZONTAL_PADDING / 2, kO, YO.height, OO, EO, yO)
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L338)

```diff
-               const lY = [...Array.isArray(bY) && bY.length > 0 ? bY : fY].sort(((YY, QY) => YY.healthFraction - QY.healthFraction)),
+               const kO = [...Array.isArray(EO) && EO.length > 0 ? EO : VO].sort(((OO, yO) => OO.healthFraction - yO.healthFraction)),
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L340)

```diff
-               return (null !== HY && void 0 !== HY ? HY : lY[lY.length - 1]).colour
+               return (null !== LO && void 0 !== LO ? LO : kO[kO.length - 1]).colour
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L387)

```diff
-           }(0, VY.i)(QY, YY);
+           }(0, BO.k)(yO, OO);
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L396)

```diff
-   40892: (YY, QY, bY) => {
+   40532: (OO, yO, EO) => {
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L401-L403` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L400-L401) · [Before (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L401-L403)

```diff
-       i: () => mY,
-       j: () => LY,
-       l: () => AY,
+       h: () => wO,
+       k: () => fO,
```

#### 55. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L405` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L403-L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L405)

```diff
-       q: () => CY
+       o: () => cO,
+       q: () => hO,
+       u: () => tO
```

#### 56. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L407-L410` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L407-L410) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L407-L410)

```diff
-     var lY = bY(717),
-       HY = bY(438),
-       vY = bY(2696),
-       qY = bY(40895);
+     var kO = EO(681),
+       LO = EO(399),
+       zO = EO(2595),
+       nO = EO(40538);
```

#### 57. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L423)

```diff
-       return `bolder ${YY}px 'Jetbrains Mono'`
+       return `bolder ${OO}px 'Jetbrains Mono'`
```

#### 58. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L431-L432)

```diff
-       const bY = "number" === typeof YY ? YY : "string" === typeof YY ? Number(YY.replace("px", "")) : NaN;
-       return Number.isFinite(bY) && bY > 0 ? bY : QY
+       const EO = "number" === typeof OO ? OO : "string" === typeof OO ? Number(OO.replace("px", "")) : NaN;
+       return Number.isFinite(EO) && EO > 0 ? EO : yO
```

#### 59. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L436)

```diff
-       return pY(YY) ? YY : void 0
+       return QO(OO) ? OO : void 0
```

#### 60. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L440-L441` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L440-L441) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L440-L441)

```diff
-       const QY = "number" === typeof YY ? lY.z[YY] : YY;
-       return "string" === typeof QY && Object.hasOwn(lY.m, QY) ? lY.m[QY] : void 0
+       const yO = "number" === typeof OO ? kO.B[OO] : OO;
+       return "string" === typeof yO && Object.hasOwn(kO.k, yO) ? kO.k[yO] : void 0
```

#### 61. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L445)

```diff
-       return "string" === typeof YY ? YY : pY(YY) ? "string" === typeof YY.translationKey ? QY.translate(YY.translationKey, YY.params).map((YY => "string" === typeof YY ? YY : YY.icon)).join("") : "string" === typeof YY.entityName ? QY.shownPlayerName(YY.entityName) : "" : void 0 … [truncated]
+       return "string" === typeof OO ? OO : QO(OO) ? "string" === typeof OO.translationKey ? yO.translate(OO.translationKey, OO.params).map((OO => "string" === typeof OO ? OO : OO.icon)).join("") : "string" === typeof OO.entityName ? yO.shownPlayerName(OO.entityName) : "" : void 0 … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L466)

```diff
-             colour: (0, HY.hc)(YY)
+             colour: (0, LO.Kb)(OO)
```

#### 63. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L470)

```diff
-         if (pY(yY) && (0, HY.Hb)(yY)) {
+         if (QO(HO) && (0, LO.ob)(HO)) {
```

#### 64. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L480)

```diff
-         pY(yY) && (0, HY.Db)(yY) ? (YY = bY.keyBindingText(String(yY.action)), CY = fY(yY.style)) : pY(yY) && "str" in yY ? (YY = yY.str, CY = fY(yY.style)) : YY = yY;
+         QO(HO) && (0, LO.nb)(HO) ? (OO = EO.keyBindingText(String(HO.action)), tO = VO(HO.style)) : QO(HO) && "str" in HO ? (OO = HO.str, tO = VO(HO.style)) : OO = HO;
```

#### 65. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L482)

```diff
-           xY = null !== (VY = (0, HY.hc)(CY)) && void 0 !== VY ? VY : lY;
+           bO = null !== (BO = (0, LO.Kb)(tO)) && void 0 !== BO ? BO : kO;
```

#### 66. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L524)

```diff
-       return "icon" === YY.kind ? YY.size : "rank" === YY.kind ? YY.rank.icon === lY.p ? vY.b + BY.HORIZONTAL_PADDING : function(YY, QY) {
+       return "icon" === OO.kind ? OO.size : "rank" === OO.kind ? OO.rank.icon === kO.o ? zO.c + dO.HORIZONTAL_PADDING : function(OO, yO) {
```

#### 67. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L565)

```diff
-         const lY = (0, qY.f)(YY.icon);
+         const kO = (0, nO.e)(OO.icon);
```

#### 68. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L570)

```diff
-         }(lY, QY, bY + BY.VERTICAL_PADDING / 2, YY.size, null !== (FY = YY.colour) && void 0 !== FY ? FY : "white", pY), YY.size;
+         }(kO, yO, EO + dO.VERTICAL_PADDING / 2, OO.size, null !== (wO = OO.colour) && void 0 !== wO ? wO : "white", QO), OO.size;
```

#### 69. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L580)

```diff
-         const qY = null !== CY && void 0 !== CY ? CY : DY(YY, pY, ZY);
+         const nO = null !== tO && void 0 !== tO ? tO : RO(OO, QO, hO);
```

#### 70. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L586)

```diff
-           if (fY.icon === lY.p) return void(0, vY.g)(BY, QY, bY, HY, qY, ((YY, QY, bY, lY, HY, vY) => {
+           if (VO.icon === kO.o) return void(0, zO.k)(dO, yO, EO, LO, nO, ((OO, yO, EO, kO, LO, zO) => {
```

#### 71. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L601)

```diff
-       const KY = null !== CY && void 0 !== CY ? CY : pY.measureText(YY.text).width;
+       const DO = null !== tO && void 0 !== tO ? tO : QO.measureText(OO.text).width;
```

#### 72. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L608)

```diff
-       }(YY.text, QY, bY + HY - BY.VERTICAL_PADDING + 5, xY, null !== (oY = YY.colour) && void 0 !== oY ? oY : "white", pY), KY
+       }(OO.text, yO, EO + LO - dO.VERTICAL_PADDING + 5, bO, null !== (gO = OO.colour) && void 0 !== gO ? gO : "white", QO), DO
```

#### 73. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L632)

```diff
-   40951: (YY, QY, bY) => {
+   40606: (OO, yO, EO) => {
```

#### 74. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L637-L638` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L636-L637) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L637-L638)

```diff
-       j: () => JY,
-       l: () => kY,
+       h: () => AO,
+       i: () => SO,
```

#### 75. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L640-L642` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L639-L642) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L640-L642)

```diff
-       o: () => pQ,
-       r: () => SY,
-       s: () => XY
+       q: () => Oy,
+       u: () => Qy,
+       x: () => eO,
+       y: () => rO
```

#### 76. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L644-L656` → after: `L644-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L644-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L644-L656) · [Before (L644-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L644-L656)

```diff
-     var lY = bY(7501),
-       HY = bY(40981),
-       vY = bY(38412),
-       qY = bY(5916),
-       BY = bY(5912),
-       VY = bY(1834),
-       yY = bY(40885),
-       pY = bY(105),
-       ZY = bY(1574),
-       fY = bY(40901),
-       CY = bY(40960),
-       oY = bY(446),
-       FY = bY(40964);
+     var kO = EO(7309),
+       LO = EO(40645),
+       zO = EO(38100),
+       nO = EO(5807),
+       dO = EO(5805),
+       BO = EO(1689),
+       HO = EO(40525),
+       QO = EO(92),
+       hO = EO(1409),
+       VO = EO(40543),
+       tO = EO(40608),
+       gO = EO(404),
+       wO = EO(40613);
```

#### 77. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L671)

```diff
-       AY = new RegExp(`[${GY.rest.map((YY=>{let[QY,bY]=YY;return`\\u{${QY.toString(16)}}-\\u{${bY.toString(16)}}`})).join("")}]`, "u");
+       cO = new RegExp(`[${KO.rest.map((OO=>{let[yO,EO]=OO;return`\\u{${yO.toString(16)}}-\\u{${EO.toString(16)}}`})).join("")}]`, "u");
```

#### 78. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L675)

```diff
-         console.warn(`[bloxd-wasm-client] the text font's ${YY} file did not load`, QY)
+         console.warn(`[bloxd-wasm-client] the text font's ${OO} file did not load`, yO)
```

#### 79. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L682-L690` → after: `L682-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L682-L690) · [Before (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L682-L690)

```diff
-     var cY = bY(40974),
-       hY = bY(11221),
-       wY = bY(10623),
-       dY = bY(10820),
-       gY = bY(10960),
-       zY = bY(11072),
-       iY = bY(11089),
-       uY = bY(11110),
-       OY = bY(40895);
+     var JO = EO(40632),
+       pO = EO(10993),
+       mO = EO(10413),
+       jO = EO(10587),
+       sO = EO(10704),
+       oO = EO(10832),
+       iO = EO(10849),
+       lO = EO(10861),
+       TO = EO(40538);
```

#### 80. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L692-L694` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L692-L694) · [Before (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L692-L694)

```diff
-         youtube: hY.e,
-         "person-military-pointing": wY.c,
-         sparkle: dY.h,
+         youtube: pO.g,
+         "person-military-pointing": mO.f,
+         sparkle: jO.f,
```

#### 81. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L697-L698` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L697-L698) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L697-L698)

```diff
-         wrench: iY.g,
-         zap: uY.g,
+         wrench: iO.i,
+         zap: lO.f,
```

#### 82. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L703)

```diff
-         return [QY, (0, OY.b)(bY)]
+         return [yO, (0, TO.d)(EO)]
```

#### 83. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L734)

```diff
-     }(0, fY.m)((() => {
+     }(0, VO.l)((() => {
```

#### 84. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L736)

```diff
-     })), (0, VY.s)((() => {
+     })), (0, BO.t)((() => {
```

#### 85. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L748) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L748)

```diff
-           this.latin = new FontFace(xY, `url(${(0,FY.g)()}) format("woff2")`, {
+           this.latin = new FontFace(bO, `url(${(0,wO.d)()}) format("woff2")`, {
```

#### 86. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L753)

```diff
-           const YY = new FontFace(xY, `url(${(0,FY.j)()}) format("woff2")`, {
+           const OO = new FontFace(bO, `url(${(0,wO.g)()}) format("woff2")`, {
```

#### 87. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L774)

```diff
-         await this.load(), this.loadFor(YY), await document.fonts.load(`16px '${xY}'`, YY).catch((QY => {
+         await this.load(), this.loadFor(OO), await document.fonts.load(`16px '${bO}'`, OO).catch((yO => {
```

#### 88. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L797)

```diff
-           const QY = YY.flatMap((YY => null === YY ? [] : [(0, oY.tc)(YY)]));
+           const yO = OO.flatMap((OO => null === OO ? [] : [(0, gO.$b)(OO)]));
```

#### 89. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L814)

```diff
-       const HY = bY ? `${YY}#${bY.join(",")}` : YY,
+       const LO = EO ? `${OO}#${EO.join(",")}` : OO,
```

#### 90. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L818)

```diff
-         image: null !== (lY = lQ.get(HY)) && void 0 !== lY ? lY : null
+         image: null !== (kO = ky.get(LO)) && void 0 !== kO ? kO : null
```

#### 91. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L829)

```diff
-             const vY = (0, yY.e)(YY.width, YY.height),
+             const zO = (0, HO.d)(OO.width, OO.height),
```

#### 92. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L833)

```diff
-             return vY.drawImage(YY, 0, 0), vY.globalCompositeOperation = "multiply", vY.fillStyle = `rgb(${bY}, ${lY}, ${HY})`, vY.fillRect(0, 0, qY.width, qY.height), vY.globalCompositeOperation = "destination-in", vY.drawImage(YY, 0, 0), qY
+             return zO.drawImage(OO, 0, 0), zO.globalCompositeOperation = "multiply", zO.fillStyle = `rgb(${EO}, ${kO}, ${LO})`, zO.fillRect(0, 0, nO.width, nO.height), zO.globalCompositeOperation = "destination-in", zO.drawImage(OO, 0, 0), nO
```

#### 93. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L841)

```diff
-         console.warn(`[bloxd-wasm-client] text icon ${YY} did not load`, QY), bQ.get(HY) === qY && (bQ.delete(HY), lQ.delete(HY), null !== qY.image && SY(!1))
+         console.warn(`[bloxd-wasm-client] text icon ${OO} did not load`, yO), Ey.get(LO) === nO && (Ey.delete(LO), ky.delete(LO), null !== nO.image && eO(!1))
```

#### 94. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L843)

```diff
-     }(0, CY.d)((() => {
+     }(0, tO.c)((() => {
```

#### 95. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L850)

```diff
-     const vQ = new Set(lY.b),
+     const zy = new Set(kO.d),
```

#### 96. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L858)

```diff
-       return vQ.has(YY) ? HQ(`icon:${YY}`, (async () => {
+       return zy.has(OO) ? Ly(`icon:${OO}`, (async () => {
```

#### 97. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L860)

```diff
-         return null !== (QY = null === (bY = (0, CY.i)()) || void 0 === bY ? void 0 : bY.textureUrl(YY)) && void 0 !== QY ? QY : (await (0, cY.e)()).ingameIconUrl(YY)
+         return null !== (yO = null === (EO = (0, tO.j)()) || void 0 === EO ? void 0 : EO.textureUrl(OO)) && void 0 !== yO ? yO : (await (0, JO.d)()).ingameIconUrl(OO)
```

#### 98. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L874)

```diff
-       shownPlayerName: YY => (0, ZY.g)(YY, sY.hiddenNames),
+       shownPlayerName: OO => (0, hO.h)(OO, XO.hiddenNames),
```

#### 99. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L876-L877` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L876-L877) · [Before (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L876-L877)

```diff
-         const bY = "object" === typeof QY && null !== QY ? QY : void 0;
-         return sY.translate(YY, (0, ZY.k)(bY, sY.hiddenNames))
+         const EO = "object" === typeof yO && null !== yO ? yO : void 0;
+         return XO.translate(OO, (0, hO.i)(EO, XO.hiddenNames))
```

#### 100. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L888)

```diff
-         const QY = (0, qY.c)(YY),
+         const yO = (0, nO.b)(OO),
```

#### 101. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L891)

```diff
-         const lY = (0, BY.d)(YY),
+         const kO = (0, dO.b)(OO),
```

#### 102. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L895-L896` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L895-L896) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L895-L896)

```diff
-           pY = null !== lY && void 0 !== lY ? lY : YY;
-         return HQ(VY ? `block:${pY}` : `item:${pY}`, (async () => {
+           QO = null !== kO && void 0 !== kO ? kO : OO;
+         return Ly(BO ? `block:${QO}` : `item:${QO}`, (async () => {
```

#### 103. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L898)

```diff
-           const bY = (0, CY.i)(),
+           const EO = (0, tO.j)(),
```

#### 104. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L900-L901)

```diff
-           return null !== (YY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.textureUrl(pY)) && void 0 !== QY ? QY : lY.itemSpriteUrl(pY)) && void 0 !== YY ? YY : VY ? null : lY.notFoundUrl()
-         }), yY ? (0, HY.e)(YY) : void 0)
+           return null !== (OO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.textureUrl(QO)) && void 0 !== yO ? yO : kO.itemSpriteUrl(QO)) && void 0 !== OO ? OO : BO ? null : kO.notFoundUrl()
+         }), HO ? (0, LO.h)(OO) : void 0)
```

#### 105. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L907-L909` → after: `L907-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L907-L909) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L907-L909)

```diff
-         const bY = (0, VY.c)(YY, (0, VY.j)(YY));
-         if (!bY) return (0, VY.f)("brands") && (0, VY.f)("solid") ? UY.has(YY) || (UY.add(YY), console.warn(`[bloxd-wasm-client] unknown rank icon "${YY}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : EY = !0, null;
-         const lY = (0, OY.b)(bY);
+         const EO = (0, BO.g)(OO, (0, BO.m)(OO));
+         if (!EO) return (0, BO.k)("brands") && (0, BO.k)("solid") ? NO.has(OO) || (NO.add(OO), console.warn(`[bloxd-wasm-client] unknown rank icon "${OO}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : xO = !0, null;
+         const kO = (0, TO.d)(EO);
```

#### 106. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L923)

```diff
-   40964: (YY, QY, bY) => {
+   40613: (OO, yO, EO) => {
```

#### 107. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L925` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L925) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L925)

```diff
-       return bY(40967)
+       return EO(40615)
```

#### 108. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L929)

```diff
-       return bY(40972)
+       return EO(40623)
```

#### 109. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L937-L938` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L937-L938) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L937-L938)

```diff
-       g: () => lY,
-       j: () => HY
+       d: () => kO,
+       g: () => LO
```

#### 110. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L941` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L941) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L941)

```diff
-   40981: (YY, QY, bY) => {
+   40645: (OO, yO, EO) => {
```

#### 111. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L954)

```diff
-       e: () => lY
+       h: () => kO
```

#### 112. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L982)

```diff
-   7501: (YY, QY, bY) => {
+   7309: (OO, yO, EO) => {
```

#### 113. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L984` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L984) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L984)

```diff
-       b: () => lY
+       d: () => kO
```

#### 114. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L988) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L988)

```diff
-   40967: (YY, QY, bY) => {
+   40615: (OO, yO, EO) => {
```

#### 115. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/125.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/125.js#L991)

```diff
-   40972: (YY, QY, bY) => {
+   40623: (OO, yO, EO) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   7523: (YY, QY, bY) => {
+   7324: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L7)

```diff
-       g: () => zY
+       h: () => oO
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L9-L10)

```diff
-     var lY = bY(7531),
-       HY = bY(438);
+     var kO = EO(7329),
+       LO = EO(399);
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L21-L23)

```diff
-       FY = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${oY}$`),
-       xY = new RegExp(`[?\uff1f]${oY}$`),
-       KY = new RegExp(`[!\uff01]${oY}$`),
+       wO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${gO}$`),
+       bO = new RegExp(`[?\uff1f]${gO}$`),
+       DO = new RegExp(`[!\uff01]${gO}$`),
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L26-L27)

```diff
-       GY = new RegExp(`[${DY}]`),
-       AY = new RegExp(`[${DY}]|[^${DY}]+`, "g"),
+       KO = new RegExp(`[${RO}]`),
+       cO = new RegExp(`[${RO}]|[^${RO}]+`, "g"),
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L42)

```diff
-       const HY = null !== (QY = bY.match(LY)) && void 0 !== QY ? QY : [];
+       const LO = null !== (yO = EO.match(FO)) && void 0 !== yO ? yO : [];
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L45)

```diff
-         const YY = null !== (vY = null === (qY = bY.match(/\p{L}/gu)) || void 0 === qY ? void 0 : qY.length) && void 0 !== vY ? vY : 0;
+         const OO = null !== (zO = null === (nO = EO.match(/\p{L}/gu)) || void 0 === nO ? void 0 : nO.length) && void 0 !== zO ? zO : 0;
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L64-L65)

```diff
-       const CY = QY && (0, lY.h)(QY),
-         oY = null !== (bY = null === CY || void 0 === CY ? void 0 : CY.syllableMs) && void 0 !== bY ? bY : lY.b,
+       const tO = yO && (0, kO.j)(yO),
+         gO = null !== (EO = null === tO || void 0 === tO ? void 0 : tO.syllableMs) && void 0 !== EO ? EO : kO.d,
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L68)

```diff
-           for (const lY of (0, HY.pc)(YY))
+           for (const kO of (0, LO.Rb)(OO))
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L88)

```diff
-                 for (const HY of null !== (bY = YY.match(AY)) && void 0 !== bY ? bY : []) {
+                 for (const LO of null !== (EO = OO.match(cO)) && void 0 !== EO ? EO : []) {
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L115)

```diff
-         const YY = null !== (dY = null === (gY = lY.at(-1)) || void 0 === gY ? void 0 : gY.text) && void 0 !== dY ? dY : "",
+         const OO = null !== (jO = null === (sO = kO.at(-1)) || void 0 === sO ? void 0 : sO.text) && void 0 !== jO ? jO : "",
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L129)

```diff
-             qY += mY(`${rY(KY.text)}|${HY}`) * vY.variationSemitones;
+             nO += fO(`${ZO(DO.text)}|${LO}`) * zO.variationSemitones;
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L141)

```diff
-           wY += lY * oY + (FY.test(KY.text) ? qY : eY.test(KY.text) ? vY : 0)
+           mO += kO * gO + (wO.test(DO.text) ? nO : UO.test(DO.text) ? zO : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L145)

```diff
-         pieces: DY.map((YY => "space" === YY.kind ? YY : "icon" === YY.kind ? {
+         pieces: RO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L157-L159)

```diff
-     var hY = bY(1517),
-       wY = bY(1561),
-       dY = bY(2553);
+     var pO = EO(1358),
+       mO = EO(1400),
+       jO = EO(2441);
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L163-L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L163-L164) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L163-L164)

```diff
-       const QY = wY.g.get().getCurrentLanguageCode();
-       return (0, hY.r)(QY, YY.translationKey, (0, hY.q)(YY.params, dY.d.shown))
+       const yO = mO.d.get().getCurrentLanguageCode();
+       return (0, pO.s)(yO, OO.translationKey, (0, pO.r)(OO.params, jO.c.shown))
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L168-L169)

```diff
-       const QY = void 0 === YY.voice ? null : (0, lY.k)(YY.voice),
-         bY = QY && (0, lY.h)(QY);
+       const yO = void 0 === OO.voice ? null : (0, kO.m)(OO.voice),
+         EO = yO && (0, kO.j)(yO);
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L186)

```diff
-   65583: (YY, QY, bY) => {
+   65134: (OO, yO, EO) => {
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L190-L196` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L190-L196) · [Before (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L190-L196)

```diff
-     var lY = bY(962),
-       HY = bY(105),
-       vY = bY(3848),
-       qY = bY(44493),
-       BY = bY(65576),
-       VY = bY(12541),
-       yY = bY(44512);
+     var kO = EO(849),
+       LO = EO(92),
+       zO = EO(3784),
+       nO = EO(44154),
+       dO = EO(65130),
+       BO = EO(12305),
+       HO = EO(44172);
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L212)

```diff
-         blendMode: vY.g.Add,
+         blendMode: zO.f.Add,
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L228-L229` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L228-L229) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L228-L229)

```diff
-       const QY = VY.f[YY];
-       return 0 !== YY && !QY.model && !QY.aZ && !QY.transTex
+       const yO = BO.h[OO];
+       return 0 !== OO && !yO.model && !yO.kV && !yO.transTex
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L287)

```diff
-         if (!(0, yY.g)(qY) || !this.dripsUnder(YY, QY, vY, lY)) return;
+         if (!(0, HO.d)(nO) || !this.dripsUnder(OO, yO, zO, kO)) return;
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L327-L328` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L327-L328) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L327-L328)

```diff
-             if (VY.f[QY].aZ) {
-               const bY = !xY(CY) && QY < this.fluidColumn.length && YY.drawsLoweredFluidTops() ? this.fluidColumn[QY] & qY.d : 0;
+             if (BO.h[yO].kV) {
+               const EO = !bO(tO) && yO < this.fluidColumn.length && OO.drawsLoweredFluidTops() ? this.fluidColumn[yO] & nO.e : 0;
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L333)

```diff
-               pY.speck = (0, yY.g)(QY), pY.drop = 4 * (vY - fY - (pY.speck ? 1 : 0));
+               QO.speck = (0, HO.d)(yO), QO.drop = 4 * (zO - VO - (QO.speck ? 1 : 0));
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L354)

```diff
-     var LY = bY(45546);
+     var FO = EO(45175);
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L357)

```diff
-         this.localPlayerId = YY, this.lava = QY, this.hold = new LY.e
+         this.localPlayerId = OO, this.lava = yO, this.hold = new FO.b
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L389-L391` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L389-L391) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L389-L391)

```diff
-     var PY = bY(912),
-       rY = bY(12515),
-       jY = bY(18);
+     var GO = EO(809),
+       ZO = EO(12277),
+       vO = EO(24);
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L394)

```diff
-       wY = PY.f.Mf * PY.f.playerEyeToHeightRatio;
+       mO = GO.i.Ot * GO.i.playerEyeToHeightRatio;
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L402)

```diff
-           WY: this.popAt,
+           qO: this.popAt,
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L425)

```diff
-         const lY = (0, rY.f)("lavaPop");
+         const kO = (0, ZO.g)("lavaPop");
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L432)

```diff
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (jY.n.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (jY.n.unsubscribe(this.adWatch), this.adWatch = null)
+         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (vO.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (vO.l.unsubscribe(this.adWatch), this.adWatch = null)
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L460)

```diff
-         VY ? Math.abs(BY - this.levels[QY]) > .002 && (this.levels[QY] = BY, VY.setRelativeVolume(BY)) : (this.levels[QY] = BY, this.loops[QY] = YY.playSound(this.localPlayerId, "lavaNear", BY, 1, void 0, !0), this.volumeWatch ??= jY.n.subscribe("appManagerUpdated|soundVolume", t … [truncated]
+         BO ? Math.abs(dO - this.levels[yO]) > .002 && (this.levels[yO] = dO, BO.setRelativeVolume(dO)) : (this.levels[yO] = dO, this.loops[yO] = OO.playSound(this.localPlayerId, "lavaNear", dO, 1, void 0, !0), this.volumeWatch ??= vO.l.subscribe("appManagerUpdated|soundVolume", t … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/126.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/126.js#L512)

```diff
-         blendMode: vY.g.Add,
+         blendMode: zO.f.Add,
```
