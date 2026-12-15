# Changed — Bundle Modifications Report (Part 016 / 143)

- **Updated at**: `2026-12-15T20:42 JST`
- **Part**: `16 / 143` (**387** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c · continued)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (2944 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 818. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7034` → after: `L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7568) · [Before (L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7034)

```diff
-         "noClip" === VY ? this.warnOnce(`${bY}|${yY}`, `Can't play "${bY}": ${yY} has no clip by that name`) : "ambiguous" === VY && this.warnOnce(`${bY}|${yY}`, `Can't play "${bY}" on ${yY}: several clips are called that, so give its full name`)
+         "noClip" === BO ? this.warnOnce(`${EO}|${HO}`, `Can't play "${EO}": ${HO} has no clip by that name`) : "ambiguous" === BO && this.warnOnce(`${EO}|${HO}`, `Can't play "${EO}" on ${HO}: several clips are called that, so give its full name`)
```

#### 819. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7045` → after: `L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7579) · [Before (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7045)

```diff
-         this.now = QY, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = yO, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 820. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7048` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7582) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7048)

```diff
-         ZY(this.attachments, YY).set(QY.VQ, QY), this.bumpMeshRevision(YY)
+         hO(this.attachments, OO).set(yO.Qy, yO), this.bumpMeshRevision(OO)
```

#### 821. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7055` → after: `L7589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7589) · [Before (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7055)

```diff
-         return [...null !== (QY = null === (bY = this.attachments.get(YY)) || void 0 === bY ? void 0 : bY.values()) && void 0 !== QY ? QY : []]
+         return [...null !== (yO = null === (EO = this.attachments.get(OO)) || void 0 === EO ? void 0 : EO.values()) && void 0 !== yO ? yO : []]
```

#### 822. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7073` → after: `L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7607) · [Before (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7073)

```diff
-         HY || (HY = Object.create(null), this.particleSystemUpdates.set(YY, HY)), (0, lY.n)(HY[QY] ??= {}, bY), this.bumpMeshRevision(YY)
+         LO || (LO = Object.create(null), this.particleSystemUpdates.set(OO, LO)), (0, kO.p)(LO[yO] ??= {}, EO), this.bumpMeshRevision(OO)
```

#### 823. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7104` → after: `L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7638) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7104)

```diff
-         return null !== (QY = this.effects.get(YY)) && void 0 !== QY ? QY : BY
+         return null !== (yO = this.effects.get(OO)) && void 0 !== yO ? yO : dO
```

#### 824. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7112` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7646) · [Before (L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7112)

```diff
-           JH: QY ? bY : null
+           kz: yO ? EO : null
```

#### 825. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7119` → after: `L7653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7653) · [Before (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7119)

```diff
-         QY ? this.pH.add(YY) : this.pH.delete(YY)
+         yO ? this.bL.add(OO) : this.bL.delete(OO)
```

#### 826. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7122` → after: `L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7656) · [Before (L7122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7122)

```diff
-         return this.pH.has(YY)
+         return this.bL.has(OO)
```

#### 827. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7129` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7663) · [Before (L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7129)

```diff
-         return null !== (QY = this.healthFracs.get(YY)) && void 0 !== QY ? QY : null
+         return null !== (yO = this.healthFracs.get(OO)) && void 0 !== yO ? yO : null
```

#### 828. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7132` → after: `L7666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7666) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7132)

```diff
-         this.animations.remove(YY), this.attachments.delete(YY), this.attachmentGenerations.delete(YY), this.particleSystemUpdates.delete(YY), this.meshRevisions.delete(YY), this.effects.delete(YY), this.floating.delete(YY), this.pH.delete(YY), this.healthFracs.delete(YY)
+         this.animations.remove(OO), this.attachments.delete(OO), this.attachmentGenerations.delete(OO), this.particleSystemUpdates.delete(OO), this.meshRevisions.delete(OO), this.effects.delete(OO), this.floating.delete(OO), this.bL.delete(OO), this.healthFracs.delete(OO)
```

#### 829. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7135` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7669) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7135)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.pH.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.bL.clear(), this.healthFracs.clear()
```

#### 830. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7148-L7151` → after: `L7682-L7685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7682-L7685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7682-L7685) · [Before (L7148-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7148-L7151)

```diff
-               VQ: QY,
-               yQ: bY,
-               pQ: lY,
-               ZQ: HY
+               Qy: yO,
+               hy: EO,
+               Vy: kO,
+               ty: LO
```

#### 831. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7154-L7156` → after: `L7688-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7688-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7688-L7690) · [Before (L7154-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7154-L7156)

```diff
-               yQ: bY,
-               pQ: lY,
-               ZQ: HY
+               hy: EO,
+               Vy: kO,
+               ty: LO
```

#### 832. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7160` → after: `L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7694) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7160)

```diff
-           mw: JSON.parse(JSON.stringify(null !== (QY = this.particleSystemUpdates.get(YY)) && void 0 !== QY ? QY : {})),
+           IG: JSON.parse(JSON.stringify(null !== (yO = this.particleSystemUpdates.get(OO)) && void 0 !== yO ? yO : {})),
```

#### 833. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7162-L7164` → after: `L7696-L7698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7696-L7698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7696-L7698) · [Before (L7162-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7162-L7164)

```diff
-           floating: null !== (bY = this.floating.get(YY)) && void 0 !== bY ? bY : null,
-           pH: this.pH.has(YY),
-           hQ: this.getHealthFrac(YY)
+           floating: null !== (EO = this.floating.get(OO)) && void 0 !== EO ? EO : null,
+           bL: this.bL.has(OO),
+           iy: this.getHealthFrac(OO)
```

#### 834. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7168` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7702) · [Before (L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7168)

```diff
-         return this.animations.retainedTypes(YY).length > 0 || this.attachments.has(YY) || this.attachmentGenerations.has(YY) || this.particleSystemUpdates.has(YY) || this.effects.has(YY) || this.floating.has(YY) || this.pH.has(YY) || this.healthFracs.has(YY)
+         return this.animations.retainedTypes(OO).length > 0 || this.attachments.has(OO) || this.attachmentGenerations.has(OO) || this.particleSystemUpdates.has(OO) || this.effects.has(OO) || this.floating.has(OO) || this.bL.has(OO) || this.healthFracs.has(OO)
```

#### 835. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7188` → after: `L7722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7722) · [Before (L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7188)

```diff
-   43867: (YY, QY, bY) => {
+   43551: (OO, yO, EO) => {
```

#### 836. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7190-L7191` → after: `L7724-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7724-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7724-L7725) · [Before (L7190-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7190-L7191)

```diff
-       d: () => pb,
-       g: () => ob,
+       e: () => hE,
+       i: () => wE,
```

#### 837. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7196-L7199` → after: `L7730-L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7730-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7730-L7733) · [Before (L7196-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7196-L7199)

```diff
-     var lY = bY(42991),
-       HY = bY(42996),
-       vY = bY(3200),
-       qY = bY(37830);
+     var kO = EO(42645),
+       LO = EO(42652),
+       zO = EO(3138),
+       nO = EO(37513);
```

#### 838. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7233` → after: `L7767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7767) · [Before (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7233)

```diff
-       return null !== QY && void 0 !== QY ? QY : BY[YY]
+       return null !== yO && void 0 !== yO ? yO : dO[OO]
```

#### 839. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7236-L7245` → after: `L7770-L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7770-L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7770-L7779) · [Before (L7236-L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7236-L7245)

```diff
-     var pY = bY(44094),
-       ZY = bY(44034),
-       fY = bY(43893),
-       CY = bY(3213),
-       oY = bY(43872),
-       FY = bY(44215),
-       xY = bY(44239),
-       KY = bY(3848),
-       eY = bY(44242),
-       DY = bY(43835);
+     var QO = EO(43790),
+       hO = EO(43732),
+       VO = EO(43589),
+       tO = EO(3154),
+       gO = EO(43558),
+       wO = EO(43909),
+       bO = EO(43929),
+       DO = EO(3784),
+       UO = EO(43938),
+       RO = EO(43524);
```

#### 840. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7257-L7260` → after: `L7791-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7791-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7791-L7794) · [Before (L7257-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7257-L7260)

```diff
-           BQ: bY,
-           VQ: lY,
-           yQ: HY
-         } = QY, vY = (0, qY.d)(bY), BY = YY.Xw.o_(vY);
+           Hy: EO,
+           Qy: kO,
+           hy: LO
+         } = yO, zO = (0, nO.d)(EO), dO = OO.WG.v_(zO);
```

#### 841. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7262-L7264` → after: `L7796-L7798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7796-L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7796-L7798) · [Before (L7262-L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7262-L7264)

```diff
-         const VY = BY.K4;
-         if (null === VY) return console.error(`attachMeshToEntity: parent ${bY} has no thin instance - not supported`), null;
-         const yY = YY.DZ.O4,
+         const BO = dO.jW;
+         if (null === BO) return console.error(`attachMeshToEntity: parent ${EO} has no thin instance - not supported`), null;
+         const HO = OO.uh.eW,
```

#### 842. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7266` → after: `L7800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7800) · [Before (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7266)

```diff
-         return null === pY ? (console.error(`Couldn't find node ${lY} on ${bY} to attach mesh ${HY}`), null) : {
+         return null === QO ? (console.error(`Couldn't find node ${kO} on ${EO} to attach mesh ${LO}`), null) : {
```

#### 843. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7280` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7814) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7280)

```diff
-         for (const qY of bY.iterateAttachedThinObjects(lY, HY))(0, oY.e)(YY, vY, qY) || bY.delete(qY);
+         for (const nO of EO.iterateAttachedThinObjects(kO, LO))(0, gO.d)(OO, zO, nO) || EO.delete(nO);
```

#### 844. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7282` → after: `L7816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7816) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7282)

```diff
-       }(YY, bY), QY.yQ && function(YY, QY, bY) {
+       }(OO, EO), yO.hy && function(OO, yO, EO) {
```

#### 845. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7284-L7288` → after: `L7818-L7822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7818-L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7818-L7822) · [Before (L7284-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7284-L7288)

```diff
-           BQ: lY,
-           yQ: HY,
-           VQ: vY,
-           pQ: qY,
-           ZQ: BY
+           Hy: kO,
+           hy: LO,
+           Qy: zO,
+           Vy: nO,
+           ty: dO
```

#### 846. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7294` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7828) · [Before (L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7294)

```diff
-         } = QY, FY = (0, KY.r)(HY);
+         } = yO, wO = (0, DO.s)(LO);
```

#### 847. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7302-L7303` → after: `L7836-L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7836-L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7836-L7837) · [Before (L7302-L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7302-L7303)

```diff
-           pQ: qY,
-           ZQ: BY,
+           Vy: nO,
+           ty: dO,
```

#### 848. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7305` → after: `L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7839) · [Before (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7305)

```diff
-           VQ: vY,
+           Qy: zO,
```

#### 849. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7314` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7848) · [Before (L7314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7314)

```diff
-           } = bY, BY = CY.f.itemsClient[HY];
+           } = EO, dO = tO.i.itemsClient[LO];
```

#### 850. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7317` → after: `L7851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7851) · [Before (L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7317)

```diff
-             [yY, pY, ZY] = Array.isArray(vY) ? vY : [vY, vY, vY],
+             [HO, QO, hO] = Array.isArray(zO) ? zO : [zO, zO, zO],
```

#### 851. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7324` → after: `L7858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7858) · [Before (L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7324)

```diff
-             FY = eY.e.includes(qY) ? qY : void 0;
+             wO = UO.f.includes(nO) ? nO : void 0;
```

#### 852. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7333` → after: `L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7867) · [Before (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7333)

```diff
-         const uY = (0, CY.c)().client.meshCreator.getEntityMesh(AY, dY, (QY => {
+         const lO = (0, tO.e)().client.meshCreator.getEntityMesh(cO, jO, (yO => {
```

#### 853. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7335` → after: `L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7869) · [Before (L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7335)

```diff
-             if (HY = bY, !("SbY" in HY) || !0 !== HY.SbY) return void console.error(`Box attachment ${bY.name} is not an instance`);
+             if (LO = EO, !("IEO" in LO) || !0 !== LO.IEO) return void console.error(`Box attachment ${EO.name} is not an instance`);
```

#### 854. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7338` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7872) · [Before (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7338)

```diff
-               qY = PY(bY.KZ, vY),
+               nO = GO(EO.ih, zO),
```

#### 855. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7340-L7342` → after: `L7874-L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7874-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7874-L7876) · [Before (L7340-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7340-L7342)

```diff
-                 const HY = bY.GHY.aShaderPackItem,
-                   vY = (0, xY.k)(lY),
-                   qY = `nodeAttachment|${bY.name}|${bY.uniqueId}|${vY}`;
+                 const LO = EO.bLO.aShaderPackItem,
+                   zO = (0, bO.i)(kO),
+                   nO = `nodeAttachment|${EO.name}|${EO.uniqueId}|${zO}`;
```

#### 856. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7344-L7345` → after: `L7878-L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7878-L7879) · [Before (L7344-L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7344-L7345)

```diff
-                   const BY = bY.clone(`thinNodeAttachment_${bY.name}|${vY}`, null);
-                   BY.makeGeometryUnique(), lY && (BY.sideOrientation = fY.e.ClockWiseSideOrientation), QY.newObjectType(qY, BY, {
+                   const dO = EO.clone(`thinNodeAttachment_${EO.name}|${zO}`, null);
+                   dO.makeGeometryUnique(), kO && (dO.sideOrientation = VO.b.ClockWiseSideOrientation), yO.newObjectType(nO, dO, {
```

#### 857. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7348-L7349` → after: `L7882-L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7882-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7882-L7883) · [Before (L7348-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7348-L7349)

```diff
-                     strides: HY ? wY : hY
-                   }), QY.setPickableForType(qY, !1), YY.DZ.KqY(BY)
+                     strides: LO ? mO : pO
+                   }), yO.setPickableForType(nO, !1), OO.uh.wnO(dO)
```

#### 858. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7354` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7888) · [Before (L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7354)

```diff
-               }(YY, QY, bY.JbY, rY(qY, vY));
+               }(OO, yO, EO.YEO, ZO(nO, zO));
```

#### 859. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7361` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7895) · [Before (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7361)

```diff
-           K4: WY
+           jW: uO
```

#### 860. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7364-L7366` → after: `L7898-L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7898-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7898-L7900) · [Before (L7364-L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7364-L7366)

```diff
-         OY && !OY.E1() && (! function(YY, QY, bY, lY) {
-           (0, ZY.q)(QY, bY[0], bY[1], bY[2]), QY.rotation.set(lY[0], lY[1], lY[2])
-         }(YY.DZ, OY, qY, BY), VY.attachTransformNode(OY, yY, pY))
+         TO && !TO.YM() && (! function(OO, yO, EO, kO) {
+           (0, hO.p)(yO, EO[0], EO[1], EO[2]), yO.rotation.set(kO[0], kO[1], kO[2])
+         }(OO.uh, TO, nO, dO), BO.attachTransformNode(TO, HO, QO))
```

#### 861. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7371` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7905) · [Before (L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7371)

```diff
-       return !QY.has(bY.parentThinObjectId) || (0, DY.e)(YY).getAttachmentGeneration(bY.clientifiedAttachToEId, bY.VQ) !== bY.generation
+       return !yO.has(EO.parentThinObjectId) || (0, RO.e)(OO).getAttachmentGeneration(EO.clientifiedAttachToEId, EO.Qy) !== EO.generation
```

#### 862. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7379` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7913) · [Before (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7379)

```diff
-       return new HY.l(QY ? -YY.x : YY.x, YY.y, YY.z)
+       return new LO.m(yO ? -OO.x : OO.x, OO.y, OO.z)
```

#### 863. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7391-L7392` → after: `L7925-L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7925-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7925-L7926) · [Before (L7391-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7391-L7392)

```diff
-         pQ: yY,
-         ZQ: ZY,
+         Vy: HO,
+         ty: hO,
```

#### 864. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7395` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7929) · [Before (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7395)

```diff
-       cY(QY, bY, yY, ZY), QY.setScale(bY, lY.x, lY.y, lY.z), QY.attachThinObject(bY, BY, VY), QY.set(bY, "aOpacity", (0, FY.e)(YY, fY)), QY.set(bY, "aLightLevels", null !== (vY = null === (qY = YY.Xw.dBY(fY)) || void 0 === qY ? void 0 : qY._lightLevels) && void 0 !== vY ? vY : pY … [truncated]
+       JO(yO, EO, HO, hO), yO.setScale(EO, kO.x, kO.y, kO.z), yO.attachThinObject(EO, dO, BO), yO.set(EO, "aOpacity", (0, wO.d)(OO, VO)), yO.set(EO, "aLightLevels", null !== (zO = null === (nO = OO.WG.odO(VO)) || void 0 === nO ? void 0 : nO._lightLevels) && void 0 !== zO ? zO : QO … [truncated]
```

#### 865. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7401` → after: `L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7935) · [Before (L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7401)

```diff
-       const YY = (0, CY.d)();
+       const OO = (0, tO.h)();
```

#### 866. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7403` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7937) · [Before (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7403)

```diff
-           VQ: bY
+           Qy: EO
```

#### 867. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7405-L7409` → after: `L7939-L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7939-L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7939-L7943) · [Before (L7405-L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7405-L7409)

```diff
-         BQ: QY,
-         VQ: bY,
-         yQ: null,
-         pQ: [0, 0, 0],
-         ZQ: [0, 0, 0]
+         Hy: yO,
+         Qy: EO,
+         hy: null,
+         Vy: [0, 0, 0],
+         ty: [0, 0, 0]
```

#### 868. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7421-L7424` → after: `L7955-L7958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7955-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7955-L7958) · [Before (L7421-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7421-L7424)

```diff
-     bY(16);
-     var dY = bY(18),
-       gY = bY(43829);
-     bY(44247);
+     EO(21);
+     var jO = EO(24),
+       sO = EO(43514);
+     EO(43941);
```

#### 869. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7426-L7429` → after: `L7960-L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7960-L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7960-L7963) · [Before (L7426-L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7426-L7429)

```diff
-     var iY = bY(1765),
-       uY = bY(1447),
-       OY = bY(1521);
-     bY(44223), bY(12052);
+     var iO = EO(1611),
+       lO = EO(1286),
+       TO = EO(1363);
+     EO(43912), EO(11812);
```

#### 870. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7431` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7965) · [Before (L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7431)

```diff
-     const aY = ["b", 0, 1, 8, 116, "a", 22, 24, 5, "f", 4, 255, "length", 2, 108, "g", "undefined", void 0, "d", 171, "c", 63, 6, "fromCodePoint", 7, 12, "push", 180, 3, 237, "h", 219, "i", 91, 75, 8191, 88, 13, 14, 40, 80, 161, null, 79, 81, 82, "te", 90, "||", "split", "e", 182 … [truncated]
+     const PO = [1, 2, 0, "h", 3, 174, "g", 5, "f", "d", 8, 255, "length", "a", "undefined", void 0, "b", 4, "c", 63, 6, "fromCodePoint", 7, 12, "push", 180, 91, 8191, 88, 13, 14, 47, 40, 150, null, "te", 116, "||", "split", "e", 239, "i", !1, !0, 127, 128, 168, 87, 68, 165, 175];
```

#### 871. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7434-L7437` → after: `L7968-L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7968-L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7968-L7971) · [Before (L7434-L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7434-L7437)

```diff
-       return YY[aY[12]] = aY[2], typeof WY[YY[aY[1]]] === aY[16] ? WY[YY[aY[1]]] = function(...YY) {
-         for (RY(YY[aY[12]] = aY[2], YY[aY[5]] = '!mD4fX?C/_~,ru)$=WicPp%hTvzHLOejdN;w]|(S1"J#gsE<UBVx2^0b+>QAY*k`o7{FZ9an[Iq}&tR5lGMKy.36:8@', YY[aY[0]] = "" + (YY[aY[1]] || ""), YY[-aY[4]] = YY[aY[0]].length, YY[aY[10]] = [], YY[aY[8]] = aY[1], YY[aY[9]] = aY[1], YY[-aY[7]] = -a … [truncated]
-           if (YY[-aY[6]] = YY[aY[5]].indexOf(YY[aY[0]][YY[aY[3]]]), YY[-aY[6]] !== -aY[2])
-             if (YY[-aY[7]] < aY[1]) YY[-aY[7]] = YY[-aY[6]];
+       return OO[PO[12]] = PO[0], typeof uO[OO[PO[2]]] === PO[14] ? uO[OO[PO[2]]] = function(...OO) {
+         for (eO(OO[PO[12]] = PO[0], OO[PO[0]] = 'ynbQMedfIW6N"2,Y_05tAi(g`<rBC^D+oslaLq.Ew:P%X9zkK*j]U&78S1?#~$h)vTHcRxJm=>3p{|/@!Z[FGu4O}V;', OO[PO[1]] = "" + (OO[PO[2]] || ""), OO[PO[4]] = OO[PO[1]].length, OO[PO[9]] = [], OO[PO[7]] = PO[2], OO[PO[8]] = PO[2], OO[PO[6]] = -PO[0 … [truncated]
+           if (OO[PO[5]] = OO[PO[0]].indexOf(OO[PO[1]][OO[PO[3]]]), OO[PO[5]] !== -PO[0])
+             if (OO[PO[6]] < PO[2]) OO[PO[6]] = OO[PO[5]];
```

#### 872. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7439` → after: `L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7973) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7439)

```diff
-               RY(YY[-aY[7]] += YY[-aY[6]] * aY[33], YY[aY[8]] |= YY[-aY[7]] << YY[aY[9]], YY[aY[9]] += (YY[-aY[7]] & aY[35]) > aY[36] ? aY[37] : aY[38]);
+               eO(OO[PO[6]] += OO[PO[5]] * PO[26], OO[PO[7]] |= OO[PO[6]] << OO[PO[8]], OO[PO[8]] += (OO[PO[6]] & PO[27]) > PO[28] ? PO[29] : PO[30]);
```

#### 873. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7441-L7445` → after: `L7975-L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7975-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7975-L7979) · [Before (L7441-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7441-L7445)

```diff
-                 RY(YY[aY[10]].push(YY[aY[8]] & aY[11]), YY[aY[8]] >>= aY[3], YY[aY[9]] -= aY[3])
-               } while (YY[aY[9]] > aY[24]);
-               YY[-aY[7]] = -aY[2]
-             } return YY[-aY[7]] > -aY[2] && YY[aY[10]].push((YY[aY[8]] | YY[-aY[7]] << YY[aY[9]]) & aY[11]), TY(YY[aY[10]])
-       }(tY[YY[aY[1]]]) : WY[YY[aY[1]]]
+                 eO(OO[PO[9]].push(OO[PO[7]] & PO[11]), OO[PO[7]] >>= PO[10], OO[PO[8]] -= PO[10])
+               } while (OO[PO[8]] > PO[22]);
+               OO[PO[6]] = -PO[0]
+             } return OO[PO[6]] > -PO[0] && OO[PO[9]].push((OO[PO[7]] | OO[PO[6]] << OO[PO[8]]) & PO[11]), WO(OO[PO[9]])
+       }(qO[OO[PO[2]]]) : uO[OO[PO[2]]]
```

#### 874. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7449` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7983) · [Before (L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7449)

```diff
-       return YY[aY[12]] = aY[2], typeof UY !== aY[16] && UY ? (new UY).decode(new NY(YY[aY[1]])) : typeof IY !== aY[16] && IY ? IY.from(YY[aY[1]]).toString("utf-8") : MY(YY[aY[1]])
+       return OO[PO[12]] = PO[0], typeof NO !== PO[14] && NO ? (new NO).decode(new IO(OO[PO[2]])) : typeof YO !== PO[14] && YO ? YO.from(OO[PO[2]]).toString("utf-8") : CO(OO[PO[2]])
```

#### 875. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7455-L7456` → after: `L7991-L7992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7991-L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L7991-L7992) · [Before (L7455-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7455-L7456)

```diff
-     RY(WY = {}, tY = ["Qzjfst!", 'j$_}p1@l&k2p_Yh"KjYq(MW"tA"Ur<{iQ79f1}d]&^odZH/', "ur5L;1;]~b>I&TBH", "kPHd]w{lJP4RNB6;A_?C*Qr2j`W}>u~jsjc[W9,v[Pe7!$Hw[s`I0M(T70Ulm", "D{Athnki(cw{Aa!e:AmdvK4cc_~h9U2;fZ4O%>A<$YkA0*(|&7dB?3rQR^k+m", "4B2jZ5FxOi+l]4", "b0~OSI0EB{<I$)7J.I{/jRdi*+6 … [truncated]
-       RY(YY[aY[12]] = aY[1], YY[aY[14]] = [function() {
+     eO(uO = {}, qO = ["8]8UEROa$,DfV`9.*KsD={F^O2P!u<FlJy", '_%?o4m}`w2)Cx~`Cni_7a$Sz7vuc~Ko5DYa=O1SD*"P!B#TqO9b', "b7[^NhYtG2r8bZ)^GTsBUE33DH:!3<f<ids]E)H`f", "?Q)W7?>^p0Ax;rY", "olOMLu~z^H|N?<sq,d%o;#$^hIgTvB@ExqbBO.g^0Y:U9=c+p0cIOu9n", ',MF^)l7UZ",A].2B^n', 'FJQ3$l"?0)BT?*L5mh … [truncated]
+       eO(OO[PO[12]] = PO[2], OO[PO[13]] = [function() {
```

#### 876. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7464` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8000) · [Before (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7464)

```diff
-       }], YY[aY[2]] = aY[17], YY[aY[13]] = []);
+       }], OO[PO[0]] = PO[15], OO[PO[1]] = []);
```

#### 877. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7466` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8002) · [Before (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7466)

```diff
-         RY(YY[aY[2]] = Object, YY[aY[13]][aY[26]]("".__proto__.constructor.name))
+         eO(OO[PO[0]] = Object, OO[PO[1]][PO[24]]("".__proto__.constructor.name))
```

#### 878. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7468-L7471` → after: `L8004-L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8004-L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8004-L8007) · [Before (L7468-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7468-L7471)

```diff
-       YY: for (YY[aY[9]] = aY[1]; YY[aY[9]] < YY[aY[14]][aY[12]]; YY[aY[9]]++) try {
-         for (YY[aY[2]] = YY[aY[14]][YY[aY[9]]](), YY[aY[15]] = aY[1]; YY[aY[15]] < YY[aY[13]][aY[12]]; YY[aY[15]]++)
-           if (typeof YY[aY[2]][YY[aY[13]][YY[aY[15]]]] === aY[16]) continue YY;
-         return YY[aY[2]]
+       OO: for (OO[PO[9]] = PO[2]; OO[PO[9]] < OO[PO[13]][PO[12]]; OO[PO[9]]++) try {
+         for (OO[PO[0]] = OO[PO[13]][OO[PO[9]]](), OO[PO[8]] = PO[2]; OO[PO[8]] < OO[PO[1]][PO[12]]; OO[PO[8]]++)
+           if (typeof OO[PO[0]][OO[PO[1]][OO[PO[8]]]] === PO[14]) continue OO;
+         return OO[PO[0]]
```

#### 879. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7473-L7475` → after: `L8009-L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8009-L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8009-L8011) · [Before (L7473-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7473-L7475)

```diff
-       return YY[aY[2]] || this
-     }() || {}, UY = EY.TextDecoder, NY = EY.Uint8Array, IY = EY.Sp, sY = EY.String || String, nY = EY.Array || Array, MY = function(...YY) {
-       return RY(YY[aY[12]] = aY[1], YY[aY[0]] = new nY(128), YY[-aY[27]] = sY[aY[23]] || sY.fromCharCode, YY[aY[18]] = []),
+       return OO[PO[0]] || this
+     }() || {}, NO = xO.TextDecoder, IO = xO.Uint8Array, YO = xO.Hh, XO = xO.String || String, aO = xO.Array || Array, CO = function(...OO) {
+       return eO(OO[PO[12]] = PO[2], OO[PO[25]] = new aO(PO[45]), OO[PO[16]] = XO[PO[21]] || XO.fromCharCode, OO[PO[1]] = []),
```

#### 880. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7477-L7478` → after: `L8013-L8014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8013-L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8013-L8014) · [Before (L7477-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7477-L7478)

```diff
-           for (RY(QY[aY[12]] = aY[2], QY[aY[2]] = aY[17], QY[aY[0]] = aY[17], QY[aY[20]] = QY[aY[1]][aY[12]], YY[aY[18]][aY[12]] = aY[1]), QY[-aY[19]] = aY[1]; QY[-aY[19]] < QY[aY[20]];) RY(QY[aY[0]] = QY[aY[1]][QY[-aY[19]]++], QY[aY[0]] <= 127 ? QY[aY[2]] = QY[aY[0]] : QY[aY[0]] … [truncated]
-           return YY[aY[18]].join("")
+           for (eO(yO[PO[12]] = PO[0], yO[PO[0]] = PO[15], yO[PO[16]] = PO[15], yO[PO[18]] = yO[PO[2]][PO[12]], OO[PO[1]][PO[12]] = PO[2]), yO[PO[17]] = PO[2]; yO[PO[17]] < yO[PO[18]];) eO(yO[PO[16]] = yO[PO[2]][yO[PO[17]]++], yO[PO[16]] <= PO[44] ? yO[PO[0]] = yO[PO[16]] : yO[PO[ … [truncated]
+           return OO[PO[1]].join("")
```

#### 881. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7482-L7485` → after: `L8018-L8023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8018-L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8018-L8023) · [Before (L7482-L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7482-L7485)

```diff
-         return YY[aY[12]] = aY[2], typeof WY[YY[aY[1]]] === aY[16] ? WY[YY[aY[1]]] = function(...YY) {
-           for (RY(YY[aY[12]] = aY[2], YY[aY[31]] = ']=h5ApyxdQEYS7w!`BZqabP/,0.v#+jJUWt1zD^6eT|>9C*o[f%@)}nN"4mFs2:H{r~kL8?$uIGiO(RgXV3<_l;Kc&M', YY[aY[29]] = "" + (YY[aY[1]] || ""), YY[aY[28]] = YY[aY[29]].length, YY[aY[10]] = [], YY[aY[34]] = aY[1], YY[aY[22]] = aY[1], YY[aY[15 … [truncated]
-             if (YY[aY[32]] = YY[aY[31]].indexOf(YY[aY[29]][YY[aY[30]]]), YY[aY[32]] !== -aY[2])
-               if (YY[aY[15]] < aY[1]) YY[aY[15]] = YY[aY[32]];
+         return OO[PO[12]] = PO[0], typeof uO[OO[PO[2]]] === PO[14] ? uO[OO[PO[2]]] = function(OO) {
+           var yO, EO, kO, LO, zO, nO, dO;
+           for (eO(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = PO[2], zO = PO[2], nO = -PO[0]), dO = PO[2]; dO < EO; dO++) {
+             var BO = 'q+jf<G1lM(>QwFR53ECo{HX[9UhIbd7p4W!`8TvDxBZ06z;L"]_m$2=i&|n,SA^K#c%PsJ:*t~}.yV)aue@grkNO?Y/'.indexOf(yO[dO]);
+             if (BO !== -PO[0])
+               if (nO < PO[2]) nO = BO;
```

#### 882. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7487` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8025) · [Before (L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7487)

```diff
-                 RY(YY[aY[15]] += YY[aY[32]] * aY[33], YY[aY[34]] |= YY[aY[15]] << YY[aY[22]], YY[aY[22]] += (YY[aY[15]] & aY[35]) > aY[36] ? aY[37] : aY[38]);
+                 eO(nO += BO * PO[26], LO |= nO << zO, zO += (nO & PO[27]) > PO[28] ? PO[29] : PO[30]);
```

#### 883. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7489-L7493` → after: `L8027-L8033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8027-L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8027-L8033) · [Before (L7489-L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7489-L7493)

```diff
-                   RY(YY[aY[10]].push(YY[aY[34]] & aY[11]), YY[aY[34]] >>= aY[3], YY[aY[22]] -= aY[3])
-                 } while (YY[aY[22]] > aY[24]);
-                 YY[aY[15]] = -aY[2]
-               } return YY[aY[15]] > -aY[2] && YY[aY[10]].push((YY[aY[34]] | YY[aY[15]] << YY[aY[22]]) & aY[11]), TY(YY[aY[10]])
-         }(tY[YY[aY[1]]]) : WY[YY[aY[1]]]
+                   eO(kO.push(LO & PO[11]), LO >>= PO[10], zO -= PO[10])
+                 } while (zO > PO[22]);
+                 nO = -PO[0]
+               }
+           }
+           return nO > -PO[0] && kO.push((LO | nO << zO) & PO[11]), WO(kO)
+         }(qO[OO[PO[2]]]) : uO[OO[PO[2]]]
```

#### 884. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7495` → after: `L8035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8035) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7495)

```diff
-       dY.n.subscribe(XY(aY[34]) + YY(76) + YY(77) + aY[15], (async () => {
+       jO.l.subscribe(rO(98) + OO(99) + OO(100) + PO[6], (async () => {
```

#### 885. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7499-L7502` → after: `L8039-L8042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8039-L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8039-L8042) · [Before (L7499-L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7499-L7502)

```diff
-           return YY[aY[12]] = aY[2], typeof WY[YY[aY[1]]] === aY[16] ? WY[YY[aY[1]]] = function(...YY) {
-             for (RY(YY[aY[12]] = aY[2], YY[aY[2]] = 'w$v>x~2+L5(1RkyXWtHa[]K6EYQ^z0?9!_G8oTs3Jl&.fV#dSM%NpBA4Z=gP*7<q;bIui)CU}m"|,nc/`rO:{hFD@je', YY[aY[13]] = "" + (YY[aY[1]] || ""), YY[aY[39]] = YY[aY[13]].length, YY[aY[18]] = [], YY[aY[25]] = aY[1], YY[aY[22]] = aY[1], YY[-aY[ … [truncated]
-               if (YY[-aY[40]] = YY[aY[2]].indexOf(YY[aY[13]][YY[aY[30]]]), YY[-aY[40]] !== -aY[2])
-                 if (YY[-aY[41]] < aY[1]) YY[-aY[41]] = YY[-aY[40]];
+           return OO[PO[12]] = PO[0], typeof uO[OO[PO[2]]] === PO[14] ? uO[OO[PO[2]]] = function(...OO) {
+             for (eO(OO[PO[12]] = PO[0], OO[PO[13]] = 'LXPi:kObS7J1Uh=FZd6H[DEAarm8o^fwC,<BjR(/pVKMQI}GgT"eutW@yq.?n`l29xv!|csN35;>&~{0_#+4%)$Yz]*', OO[PO[31]] = "" + (OO[PO[2]] || ""), OO[PO[4]] = OO[PO[31]].length, OO[PO[9]] = [], OO[PO[33]] = PO[2], OO[PO[20]] = PO[2], OO[PO[22 … [truncated]
+               if (OO[PO[32]] = OO[PO[13]].indexOf(OO[PO[31]][OO[PO[10]]]), OO[PO[32]] !== -PO[0])
+                 if (OO[PO[22]] < PO[2]) OO[PO[22]] = OO[PO[32]];
```

#### 886. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7504` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8044) · [Before (L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7504)

```diff
-                   RY(YY[-aY[41]] += YY[-aY[40]] * aY[33], YY[aY[25]] |= YY[-aY[41]] << YY[aY[22]], YY[aY[22]] += (YY[-aY[41]] & aY[35]) > aY[36] ? aY[37] : aY[38]);
+                   eO(OO[PO[22]] += OO[PO[32]] * PO[26], OO[PO[33]] |= OO[PO[22]] << OO[PO[20]], OO[PO[20]] += (OO[PO[22]] & PO[27]) > PO[28] ? PO[29] : PO[30]);
```

#### 887. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7506-L7510` → after: `L8046-L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8046-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8046-L8050) · [Before (L7506-L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7506-L7510)

```diff
-                     RY(YY[aY[18]].push(YY[aY[25]] & aY[11]), YY[aY[25]] >>= aY[3], YY[aY[22]] -= aY[3])
-                   } while (YY[aY[22]] > aY[24]);
-                   YY[-aY[41]] = -aY[2]
-                 } return YY[-aY[41]] > -aY[2] && YY[aY[18]].push((YY[aY[25]] | YY[-aY[41]] << YY[aY[22]]) & aY[11]), TY(YY[aY[18]])
-           }(tY[YY[aY[1]]]) : WY[YY[aY[1]]]
+                     eO(OO[PO[9]].push(OO[PO[33]] & PO[11]), OO[PO[33]] >>= PO[10], OO[PO[20]] -= PO[10])
+                   } while (OO[PO[20]] > PO[22]);
+                   OO[PO[22]] = -PO[0]
+                 } return OO[PO[22]] > -PO[0] && OO[PO[9]].push((OO[PO[33]] | OO[PO[22]] << OO[PO[20]]) & PO[11]), WO(OO[PO[9]])
+           }(qO[OO[PO[2]]]) : uO[OO[PO[2]]]
```

#### 888. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7513-L7515` → after: `L8053-L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8053-L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8053-L8056) · [Before (L7513-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7513-L7515)

```diff
-         const qY = YY(78) + aY[50],
-           BY = (QY = (bY = (lY = (HY = Object[vY(aY[43]) + vY(aY[40]) + vY(aY[44]) + vY(aY[45])](navigator, vY(83) + vY(84) + vY(85) + "y") !== aY[17] ? vY(86) + aY[46] : aY[17]) !== aY[42] && void 0 !== HY ? HY : aY[17]) !== aY[42] && void 0 !== lY ? lY : Object[vY(aY[43]) + vY( … [truncated]
-         let VY = (0, iY[aY[50]])()[vY(94) + vY(95)];
+         const zO = PO[43],
+           nO = LO(101) + PO[39],
+           dO = (OO = (yO = (EO = (kO = Object[LO(102) + LO(103) + LO(104)](navigator, LO(105) + LO(106) + LO(107) + "y") !== PO[15] ? LO(108) + PO[35] : PO[15]) !== PO[34] && void 0 !== kO ? kO : zO ? PO[15] : LO(109) + LO(110)) !== PO[34] && void 0 !== EO ? EO : Object[LO(111) + … [truncated]
+         let BO = (0, iO[PO[39]])()[LO(120) + LO(121)];
```

#### 889. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7517` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8058) · [Before (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7517)

```diff
-           VY = OY[vY(96)][vY(97) + vY(98) + vY(99) + vY(100)](VY);
+           BO = TO[LO(126)][LO(PO[44]) + LO(PO[45]) + LO(129)](BO);
```

#### 890. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7520-L7522` → after: `L8061-L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8061-L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8061-L8063) · [Before (L7520-L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7520-L7522)

```diff
-               for (RY(YY[aY[12]] = aY[2], YY[aY[5]] = '&1:0*5}+~$=^42(7HeYzp.QgULXyTGixRn{)w3!Cjf>#,AJ"KsDBNWm9[]?tkO<VbZdqvE8@SMol`|r%h6uac/PI_F;', YY[-aY[51]] = "" + (YY[aY[1]] || ""), YY[aY[20]] = YY[-aY[51]].length, YY[aY[10]] = [], YY[aY[50]] = aY[1], YY[-aY[25]] = aY[1], YY … [truncated]
-                 if (YY[aY[32]] = YY[aY[5]].indexOf(YY[-aY[51]][YY[-aY[52]]]), YY[aY[32]] !== -aY[2])
-                   if (YY[aY[15]] < aY[1]) YY[aY[15]] = YY[aY[32]];
+               for (eO(OO[PO[12]] = PO[0], OO[PO[13]] = 'wB;d7cGxKu$mrRT0P{<)][+}gOV5_~X?tA&%LSqzjZsIp`!ilE.9Nby1^DaFo3H(=e4fQ|C,6:W>8/@nJY"*MU2#hvk', OO[PO[46]] = "" + (OO[PO[2]] || ""), OO[PO[4]] = OO[PO[46]].length, OO[PO[17]] = [], OO[PO[49]] = PO[2], OO[PO[50]] = PO[2], OO[-P … [truncated]
+                 if (OO[PO[41]] = OO[PO[13]].indexOf(OO[PO[46]][OO[PO[47]]]), OO[PO[41]] !== -PO[0])
+                   if (OO[-PO[48]] < PO[2]) OO[-PO[48]] = OO[PO[41]];
```

#### 891. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7524` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8065) · [Before (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7524)

```diff
-                     RY(YY[aY[15]] += YY[aY[32]] * aY[33], YY[aY[50]] |= YY[aY[15]] << YY[-aY[25]], YY[-aY[25]] += (YY[aY[15]] & aY[35]) > aY[36] ? aY[37] : aY[38]);
+                     eO(OO[-PO[48]] += OO[PO[41]] * PO[26], OO[PO[49]] |= OO[-PO[48]] << OO[PO[50]], OO[PO[50]] += (OO[-PO[48]] & PO[27]) > PO[28] ? PO[29] : PO[30]);
```

#### 892. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7526-L7529` → after: `L8067-L8070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8067-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8067-L8070) · [Before (L7526-L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7526-L7529)

```diff
-                       RY(YY[aY[10]].push(YY[aY[50]] & aY[11]), YY[aY[50]] >>= aY[3], YY[-aY[25]] -= aY[3])
-                     } while (YY[-aY[25]] > aY[24]);
-                     YY[aY[15]] = -aY[2]
-                   } return YY[aY[15]] > -aY[2] && YY[aY[10]].push((YY[aY[50]] | YY[aY[15]] << YY[-aY[25]]) & aY[11]), TY(YY[aY[10]])
+                       eO(OO[PO[17]].push(OO[PO[49]] & PO[11]), OO[PO[49]] >>= PO[10], OO[PO[50]] -= PO[10])
+                     } while (OO[PO[50]] > PO[22]);
+                     OO[-PO[48]] = -PO[0]
+                   } return OO[-PO[48]] > -PO[0] && OO[PO[17]].push((OO[PO[49]] | OO[-PO[48]] << OO[PO[50]]) & PO[11]), WO(OO[PO[17]])
```

#### 893. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7533` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8074) · [Before (L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7533)

```diff
-               return YY[aY[12]] = aY[2], typeof WY[YY[aY[1]]] === aY[16] ? WY[YY[aY[1]]] = yY(tY[YY[aY[1]]]) : WY[YY[aY[1]]]
+               return OO[PO[12]] = PO[0], typeof uO[OO[PO[2]]] === PO[14] ? uO[OO[PO[2]]] = HO(qO[OO[PO[2]]]) : uO[OO[PO[2]]]
```

#### 894. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7535-L7536` → after: `L8076-L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8076-L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8076-L8077) · [Before (L7535-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7535-L7536)

```diff
-             await (0, uY[pY(101) + pY(102) + pY(103) + pY(104) + pY(105) + aY[50]])(VY + (pY(106) + "s/") + BY[aY[49]](aY[48])[aY[1]] + pY(107), {
-               [pY(aY[14])]: BY
+             await (0, lO[LO(130) + QO(131) + QO(132) + QO(133) + PO[39]])(BO + (QO(134) + "s/") + dO[PO[38]](PO[37])[PO[2]] + QO(135), {
+               [QO(136)]: dO
```

#### 895. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7538` → after: `L8079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8079) · [Before (L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7538)

```diff
-               [pY(109) + "s"]: aY[1]
+               [QO(137) + "s"]: PO[2]
```

#### 896. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7544-L7554` → after: `L8151-L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8151-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8151-L8161) · [Before (L7544-L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7544-L7554)

```diff
-     var SY = bY(44297),
-       JY = bY(3148),
-       kY = bY(4447),
-       YQ = bY(3161),
-       QQ = bY(44696),
-       bQ = bY(731),
-       lQ = bY(44712),
-       HQ = bY(44702),
-       vQ = bY(722),
-       qQ = bY(769),
-       BQ = bY(44706);
+     var SO = EO(43978),
+       MO = EO(3080),
+       Oy = EO(4308),
+       yy = EO(3091),
+       Ey = EO(44363),
+       ky = EO(690),
+       Ly = EO(44373),
+       zy = EO(44367),
+       ny = EO(687),
+       dy = EO(709),
+       By = EO(44369);
```

#### 897. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7565` → after: `L8172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8172) · [Before (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7565)

```diff
-       const lY = (0, BQ.c)(QY),
+       const kO = (0, By.b)(yO),
```

#### 898. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7579` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8186) · [Before (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7579)

```diff
-         shadowSize: pQ * YY * (null !== (bY = lY.modelScale) && void 0 !== bY ? bY : 1)
+         shadowSize: hy * OO * (null !== (EO = kO.modelScale) && void 0 !== EO ? EO : 1)
```

#### 899. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7582-L7586` → after: `L8189-L8193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8189-L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8189-L8193) · [Before (L7582-L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7582-L7586)

```diff
-     var xQ = bY(446),
-       KQ = bY(5838),
-       eQ = bY(40981),
-       DQ = bY(410),
-       GQ = bY(457),
+     var Dy = EO(404),
+       Uy = EO(5733),
+       Ry = EO(40645),
+       Ky = EO(373),
+       cy = EO(412),
```

#### 900. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7588-L7593` → after: `L8195-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8195-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8195-L8200) · [Before (L7588-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7588-L7593)

```diff
-       LQ = bY(2569);
-     var mQ = bY(5796),
-       PQ = bY(739),
-       rQ = bY(5805),
-       jQ = bY(43887),
-       cQ = bY(5849);
+       fy = EO(2463);
+     var Gy = EO(5689),
+       Zy = EO(692),
+       vy = EO(5698),
+       Jy = EO(43586),
+       py = EO(5745);
```

#### 901. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7597-L7611` → after: `L8204-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8204-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8204-L8218) · [Before (L7597-L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7597-L7611)

```diff
-       gQ = new HY.l;
-     var zQ = bY(43880),
-       iQ = bY(44253),
-       uQ = bY(44278),
-       OQ = bY(44002),
-       WQ = bY(44006),
-       tQ = bY(44449),
-       EQ = bY(44369),
-       UQ = bY(43996),
-       NQ = bY(43928),
-       IQ = bY(43962),
-       sQ = bY(43876),
-       nQ = bY(44031),
-       MQ = bY(44305),
-       aQ = bY(44100);
+       oy = new LO.m;
+     var iy = EO(43572),
+       ly = EO(43948),
+       Ty = EO(43958),
+       uy = EO(43709),
+       qy = EO(43711),
+       xy = EO(44112),
+       Ny = EO(44049),
+       Iy = EO(43695),
+       Yy = EO(43620),
+       Xy = EO(43658),
+       ay = EO(43564),
+       Cy = EO(43730),
+       Py = EO(43987),
+       ry = EO(43801);
```

#### 902. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7614` → after: `L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8221) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7614)

```diff
-         this.modelUrl = YY, this.container = QY, this.adoptedNodes = bY, this.KB = lY
+         this.modelUrl = OO, this.container = yO, this.adoptedNodes = EO, this.TO = kO
```

#### 903. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7619` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8226) · [Before (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7619)

```diff
-         if (!HY) throw new Error(`Could not find root node in model: ${lY}`);
+         if (!LO) throw new Error(`Could not find root node in model: ${kO}`);
```

#### 904. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7621` → after: `L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8228) · [Before (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7621)

```diff
-         HY.KZ.set(-HY.KZ.x, HY.KZ.y, HY.KZ.z), SQ(HY, vY);
+         LO.ih.set(-LO.ih.x, LO.ih.y, LO.ih.z), Sy(LO, zO);
```

#### 905. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7631` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8238) · [Before (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7631)

```diff
-         return vY.KZ.set(-vY.KZ.x, vY.KZ.y, vY.KZ.z), {
+         return zO.ih.set(-zO.ih.x, zO.ih.y, zO.ih.z), {
```

#### 906. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7642` → after: `L8249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8249) · [Before (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7642)

```diff
-         if (0 === lY.length) return void console.warn(`Mesh "${bY}" not found in model: ${this.modelUrl}`);
+         if (0 === kO.length) return void console.warn(`Mesh "${EO}" not found in model: ${this.modelUrl}`);
```

#### 907. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7644` → after: `L8251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8251) · [Before (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7644)

```diff
-         if (!HY) throw new Error(`Could not merge the meshes named ${bY} in model: ${this.modelUrl}`);
+         if (!LO) throw new Error(`Could not merge the meshes named ${EO} in model: ${this.modelUrl}`);
```

#### 908. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7658` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8265) · [Before (L7658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7658)

```diff
-             const YY = JQ(bY, vY, this.KB),
+             const OO = My(EO, zO, this.TO),
```

#### 909. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7663` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8270) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7663)

```diff
-         else console.warn(`Node "${bY}" not found in model: ${this.modelUrl}`)
+         else console.warn(`Node "${EO}" not found in model: ${this.modelUrl}`)
```

#### 910. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7673` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8280) · [Before (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7673)

```diff
-             const YY = "string" === typeof CY ? CY : CY.nodeName;
+             const OO = "string" === typeof tO ? tO : tO.nodeName;
```

#### 911. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7679` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8286) · [Before (L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7679)

```diff
-         if (0 === VY.length) return void console.warn(`No descendant meshes under "${lY}" to merge in model: ${this.modelUrl}`);
+         if (0 === BO.length) return void console.warn(`No descendant meshes under "${kO}" to merge in model: ${this.modelUrl}`);
```

#### 912. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7693` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8300) · [Before (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7693)

```diff
-         if (!ZY) return void console.warn(`Merge failed for "${lY}" in model: ${this.modelUrl}`);
+         if (!hO) return void console.warn(`Merge failed for "${kO}" in model: ${this.modelUrl}`);
```

#### 913. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7699-L7700` → after: `L8306-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8306-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8306-L8307) · [Before (L7699-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7699-L7700)

```diff
-           of pY) null === oY || oY.E1() || (oY.computeWorldMatrix(!0), Yb(CY, oY), RQ(CY, FY.multiply(oY.getWorldMatrix().clone().invert())));
-         ZY.name = HY, (0, jQ.u)(ZY, (() => {
+           of QO) null === gO || gO.YM() || (gO.computeWorldMatrix(!0), yE(tO, gO), ey(tO, wO.multiply(gO.getWorldMatrix().clone().invert())));
+         hO.name = LO, (0, Jy.w)(hO, (() => {
```

#### 914. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7709` → after: `L8316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8316) · [Before (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7709)

```diff
-         return null !== (QY = null !== (bY = this.container.transformNodes.find((QY => QY.name === YY))) && void 0 !== bY ? bY : this.container.meshes.find((QY => QY.name === YY))) && void 0 !== QY ? QY : null
+         return null !== (yO = null !== (EO = this.container.transformNodes.find((yO => yO.name === OO))) && void 0 !== EO ? EO : this.container.meshes.find((yO => yO.name === OO))) && void 0 !== yO ? yO : null
```

#### 915. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7718` → after: `L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8325) · [Before (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7718)

```diff
-         for (const QY of [...YY]) QY.E1() || this.adoptedNodes.has(QY) || QY.dispose()
+         for (const yO of [...OO]) yO.YM() || this.adoptedNodes.has(yO) || yO.dispose()
```

#### 916. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7727-L7730` → after: `L8334-L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8334-L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8334-L8337) · [Before (L7727-L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7727-L7730)

```diff
-       const bY = new HY.l,
-         lY = new HY.i,
-         vY = new HY.l;
-       QY.decompose(vY, lY, bY), YY.position = bY, YY.rotationQuaternion = lY, YY.KZ = vY
+       const EO = new LO.m,
+         kO = new LO.f,
+         zO = new LO.m;
+       yO.decompose(zO, kO, EO), OO.position = EO, OO.rotationQuaternion = kO, OO.ih = zO
```

#### 917. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7735` → after: `L8342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8342) · [Before (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7735)

```diff
-       QY.position = YY.position.clone(), bY ? QY.rotationQuaternion = new HY.i(bY.x, bY.y, bY.z, bY.w) : QY.rotation = YY.rotation.clone(), QY.KZ = YY.KZ.clone()
+       yO.position = OO.position.clone(), EO ? yO.rotationQuaternion = new LO.f(EO.x, EO.y, EO.z, EO.w) : yO.rotation = OO.rotation.clone(), yO.ih = OO.ih.clone()
```

#### 918. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7739` → after: `L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8346) · [Before (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7739)

```diff
-       return (0, nQ.f)(QY) ? (0, MQ.m)(QY.DZ, YY) : new((0, aQ.e)().TransformNode)(YY, bY)
+       return (0, Cy.d)(yO) ? (0, Py.k)(yO.uh, OO) : new((0, ry.c)().TransformNode)(OO, EO)
```

#### 919. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7743` → after: `L8350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8350) · [Before (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7743)

```diff
-       return (0, nQ.f)(YY[0]) ? (0, MQ.h)(YY, !1) : (0, jQ.v)(YY)
+       return (0, Cy.d)(OO[0]) ? (0, Py.e)(OO, !1) : (0, Jy.x)(OO)
```

#### 920. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7751` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8358) · [Before (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7751)

```diff
-       return ["Mesh", "LiteMesh"].includes(YY.getClassName()) && YY.getTotalVertices() > 0 ? YY : null
+       return ["Mesh", "LiteMesh"].includes(OO.getClassName()) && OO.getTotalVertices() > 0 ? OO : null
```

#### 921. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7758-L7764` → after: `L8365-L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8365-L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8365-L8371) · [Before (L7758-L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7758-L7764)

```diff
-     var Hb = bY(44319),
-       vb = bY(43940),
-       qb = bY(43934);
-     bY(44650);
-     var Bb = bY(44207),
-       Vb = bY(44645),
-       yb = bY(6951);
+     var zE = EO(44001),
+       nE = EO(43639),
+       dE = EO(43630);
+     EO(44320);
+     var BE = EO(43901),
+       HE = EO(44313),
+       QE = EO(6746);
```

#### 922. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7787-L7788` → after: `L8394-L8395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8394-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8394-L8395) · [Before (L7787-L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7787-L7788)

```diff
-       const qY = (0, Hb.d)(YY),
-         BY = null !== (bY = qY.meshMetadata.lifeformTypeForModelOverride) && void 0 !== bY ? bY : YY,
+       const nO = (0, zE.b)(OO),
+         dO = null !== (EO = nO.meshMetadata.lifeformTypeForModelOverride) && void 0 !== EO ? EO : OO,
```

#### 923. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7792-L7793` → after: `L8399-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8399-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8399-L8400) · [Before (L7792-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7792-L7793)

```diff
-         for (const YY of SY.d) VY.push(JY.f[YY][(0, kY.e)(YY)].atlasIdx);
-         yY = YQ.f
+         for (const OO of SO.d) BO.push(MO.e[OO][(0, Oy.e)(OO)].atlasIdx);
+         HO = yy.g
```

#### 924. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7797` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8404) · [Before (L7797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7797)

```diff
-         for (VY.push(bY.atlasIdx1), VY.push(bY.atlasIdx2), VY.push(bY.atlasIdx3); yY * yY < bQ.s[QY].length;) yY *= 2
+         for (BO.push(EO.atlasIdx1), BO.push(EO.atlasIdx2), BO.push(EO.atlasIdx3); HO * HO < ky.r[yO].length;) HO *= 2
```

#### 925. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7807` → after: `L8414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8414) · [Before (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7807)

```diff
-         } = (0, Hb.d)(YY), lY = (0, DQ.h)() || !1, HY = null !== (QY = bY.lifeformTypeForModelOverride) && void 0 !== QY ? QY : YY, vY = lY ? mQ.e.getModel(`${HY}_Model`, rQ.f.LIFEFORM) : null, qY = vY && !vY.notFound;
+         } = (0, zE.b)(OO), kO = (0, Ky.f)() || !1, LO = null !== (yO = EO.lifeformTypeForModelOverride) && void 0 !== yO ? yO : OO, zO = kO ? Gy.c.getModel(`${LO}_Model`, vy.g.LIFEFORM) : null, nO = zO && !zO.notFound;
```

#### 926. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7811-L7813` → after: `L8418-L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8418-L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8418-L8420) · [Before (L7811-L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7811-L7813)

```diff
-           BY = mQ.e.getTexture("Player_Atlas", YY).url
-         } else BY = mQ.e.getTexture(`${YY}_Atlas`, rQ.h.LIFEFORM_ATLAS).url;
-         let VY = qY ? vY.url : (0, zQ.c)(HY, `${HY}_Model.glb`);
+           dO = Gy.c.getTexture("Player_Atlas", OO).url
+         } else dO = Gy.c.getTexture(`${OO}_Atlas`, vy.h.LIFEFORM_ATLAS).url;
+         let BO = nO ? zO.url : (0, iy.f)(LO, `${LO}_Model.glb`);
```

#### 927. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7815` → after: `L8422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8422) · [Before (L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7815)

```diff
-         const yY = (0, lQ.d)(HY),
+         const HO = (0, Ly.e)(LO),
```

#### 928. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7819` → after: `L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8426) · [Before (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7819)

```diff
-               lY = (0, zQ.c)(YY, `${YY}${hQ}`)
+               kO = (0, iy.f)(OO, `${OO}${my}`)
```

#### 929. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7823-L7829` → after: `L8430-L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8430-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8430-L8436) · [Before (L7823-L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7823-L7829)

```diff
-             const HY = (0, cQ.m)(lY);
-             if (!HY) return console.error(`Pre-reconstructed GLB for ${YY} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const vY = (0, cQ.m)(QY);
-             if (!vY) return console.error(`GLB for ${YY} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const qY = (0, cQ.c)(HY.base64),
-               BY = (0, jQ.j)(bY, vY.base64);
-             if ((0, jQ.z)(qY) !== BY) return console.error(`Stale pre-reconstructed model for ${YY} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const LO = (0, py.l)(kO);
+             if (!LO) return console.error(`Pre-reconstructed GLB for ${OO} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const zO = (0, py.l)(yO);
+             if (!zO) return console.error(`GLB for ${OO} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const nO = (0, py.e)(LO.base64),
+               dO = (0, Jy.l)(EO, zO.base64);
+             if ((0, Jy.C)(nO) !== dO) return console.error(`Stale pre-reconstructed model for ${OO} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 930. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7838` → after: `L8445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8445) · [Before (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7838)

```diff
-       await (0, yb.o)(`lifeform ${YY} materials`);
+       await (0, QE.u)(`lifeform ${OO} materials`);
```

#### 931. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7849` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8456) · [Before (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7849)

```diff
-       if (!(0, PQ.E)(qY.getArmourMetadata)) {
+       if (!(0, Zy.C)(nO.getArmourMetadata)) {
```

#### 932. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7858` → after: `L8465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8465) · [Before (L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7858)

```diff
-             KB: bY,
+             TO: EO,
```

#### 933. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7860` → after: `L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8467) · [Before (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7860)

```diff
-               transparencyMode: fY.e.MATERIAL_OPAQUE,
+               transparencyMode: VO.b.MATERIAL_OPAQUE,
```

#### 934. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7865` → after: `L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8472) · [Before (L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7865)

```diff
-                 samplingMode: vb.c.nearest,
+                 samplingMode: nE.g.nearest,
```

#### 935. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7875` → after: `L8482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8482) · [Before (L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7875)

```diff
-               (0, qb.j)(YY, tQ.e, {
+               (0, dE.n)(OO, xy.e, {
```

#### 936. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7877` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8484) · [Before (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7877)

```diff
-               }), (0, WQ.e)(YY, (0, CY.d)().DZ), (0, UQ.d)(YY), (0, qb.j)(YY, EQ.b), (0, qb.w)(YY)
+               }), (0, qy.c)(OO, (0, tO.h)().uh), (0, Iy.b)(OO), (0, dE.n)(OO, Ny.c), (0, dE.E)(OO)
```

#### 937. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7881` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8488) · [Before (L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7881)

```diff
-         }(`${YY}ArmourMaterial`, bY, QY), AY = bY.textureOffsets, LY = bY.isArmourVisibleByDefault
+         }(`${OO}ArmourMaterial`, EO, yO), cO = EO.textureOffsets, FO = EO.isArmourVisibleByDefault
```

#### 938. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7883` → after: `L8490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8490) · [Before (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7883)

```diff
-       const mY = (0, lQ.d)(BY);
+       const fO = (0, Ly.e)(dO);
```

#### 939. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7885` → after: `L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8492) · [Before (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7885)

```diff
-         const HY = await (0, IQ.g)(bY, lY, {}).catch((YY => (console.error(`Failed to parse pre-reconstructed model for ${QY} - falling back to runtime reconstruction.`, YY, ...null !== YY && void 0 !== YY && YY.innerError ? [YY.innerError] : []), null)));
+         const LO = await (0, Xy.h)(EO, kO, {}).catch((OO => (console.error(`Failed to parse pre-reconstructed model for ${yO} - falling back to runtime reconstruction.`, OO, ...null !== OO && void 0 !== OO && OO.innerError ? [OO.innerError] : []), null)));
```

#### 940. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7887` → after: `L8494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8494) · [Before (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7887)

```diff
-         await (0, yb.o)(`lifeform ${YY} model`), HY.addAllToScene();
+         await (0, QE.u)(`lifeform ${OO} model`), LO.addAllToScene();
```

#### 941. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7899` → after: `L8506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8506) · [Before (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7899)

```diff
-         if (!vY) return HY.dispose(), console.error(`Corrupt pre-reconstructed model for ${QY} (no __root__) - falling back to runtime reconstruction.`), null;
+         if (!zO) return LO.dispose(), console.error(`Corrupt pre-reconstructed model for ${yO} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 942. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7903` → after: `L8510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8510) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7903)

```diff
-         const bY = await (0, IQ.g)("", QY, {
+         const EO = await (0, Xy.h)("", yO, {
```

#### 943. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7906` → after: `L8513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8513) · [Before (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7906)

```diff
-         await (0, yb.o)(`lifeform ${YY} model`), PY = mY ? XQ.reconstructModel(bY, mY.reconstructionSchema, QY, ZY) : {
+         await (0, QE.u)(`lifeform ${OO} model`), GO = fO ? Wy.reconstructModel(EO, fO.reconstructionSchema, yO, hO) : {
```

#### 944. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7911-L7912` → after: `L8518-L8519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8518-L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8518-L8519) · [Before (L7911-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7911-L7912)

```diff
-       await (0, yb.o)(`lifeform ${YY} meshes`);
-       const rY = (0, CY.d)(),
+       await (0, QE.u)(`lifeform ${OO} meshes`);
+       const ZO = (0, tO.h)(),
```

#### 945. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7914` → after: `L8521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8521) · [Before (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7914)

```diff
-           DZ: jY
+           uh: vO
```

#### 946. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7916-L7917` → after: `L8523-L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8523-L8524) · [Before (L7916-L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7916-L7917)

```diff
-         cY = jY.O4,
-         hY = vY || !jY.zW;
+         JO = vO.eW,
+         pO = zO || !vO.QJ;
```

#### 947. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7920-L7921` → after: `L8527-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8527-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8527-L8528) · [Before (L7920-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7920-L7921)

```diff
-         const YY = (0, zQ.b)(HY) ? GY : null !== (wY = null !== FY && void 0 !== FY && FY.includes(HY.name) ? DY : null) && void 0 !== wY ? wY : eY;
-         YY && hY && (vY ? QY.llY(HY, !1) : jY.KqY(HY)), (0, jQ.q)(HY) || (0, jQ.x)(HY, 1 / 512), HY.DHY(), HY.material = YY, HY.sideOrientation = fY.e.CounterClockWiseSideOrientation, (0, nQ.f)(HY) ? null !== xY && void 0 !== xY && xY.includes(HY.name) && (HY.noSunShadowVertices  … [truncated]
+         const OO = (0, iy.e)(LO) ? KO : null !== (mO = null !== wO && void 0 !== wO && wO.includes(LO.name) ? RO : null) && void 0 !== mO ? mO : UO;
+         OO && pO && (zO ? yO.rEO(LO, !1) : vO.wnO(LO)), (0, Jy.s)(LO) || (0, Jy.z)(LO, 1 / 512), LO.wLO(), LO.material = OO, LO.sideOrientation = VO.b.CounterClockWiseSideOrientation, (0, Cy.d)(LO) ? null !== bO && void 0 !== bO && bO.includes(LO.name) && (LO.noSunShadowVertices  … [truncated]
```

#### 948. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7924` → after: `L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8531) · [Before (L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7924)

```diff
-         ((0, nQ.f)(HY) ? !HY.material : !HY.F_().meshes.includes(HY)) && 0 === HY.getChildMeshes().length && HY.sG(!1)
+         ((0, Cy.d)(LO) ? !LO.material : !LO.p_().meshes.includes(LO)) && 0 === LO.getChildMeshes().length && LO.JF(!1)
```

#### 949. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7930` → after: `L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8537) · [Before (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7930)

```diff
-           "ArmLeftMesh" === fY.name && fY.translate(HY.l.LeftReadOnly, YY), "ArmRightMesh" === fY.name && fY.translate(HY.l.RightReadOnly, YY), "HeadMesh" === fY.name && fY.translate(HY.l.DownReadOnly, YY), "LegLeftMesh" === fY.name && fY.translate(HY.l.UpReadOnly, YY), "LegRight … [truncated]
+           "ArmLeftMesh" === VO.name && VO.translate(LO.m.LeftReadOnly, OO), "ArmRightMesh" === VO.name && VO.translate(LO.m.RightReadOnly, OO), "HeadMesh" === VO.name && VO.translate(LO.m.DownReadOnly, OO), "LegLeftMesh" === VO.name && VO.translate(LO.m.UpReadOnly, OO), "LegRight … [truncated]
```

#### 950. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7937` → after: `L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8544) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7937)

```diff
-         for (const HY of zY) HY.material && jY.KqY(HY);
+         for (const LO of oO) LO.material && vO.wnO(LO);
```

#### 951. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7939-L7940` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8546-L8547) · [Before (L7939-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7939-L7940)

```diff
-         const YY = (0, zQ.c)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
-           bY = await (0, IQ.c)("", QY, {
+         const OO = (0, iy.f)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+           EO = await (0, Xy.d)("", yO, {
```

#### 952. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7946-L7948` → after: `L8553-L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8553-L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8553-L8555) · [Before (L7946-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7946-L7948)

```diff
-           } = QY.x_();
-           if (HY.l.DistanceSquared(YY.minimum, YY.maximum)) {
-             (0, jQ.q)(QY) || (0, jQ.x)(QY, 1 / 128), QY.name = "Cape", QY.KZ = QY.KZ.scale(.12), QY.rT = !1, dY = QY;
+           } = yO.m_();
+           if (LO.m.DistanceSquared(OO.minimum, OO.maximum)) {
+             (0, Jy.s)(yO) || (0, Jy.z)(yO, 1 / 128), yO.name = "Cape", yO.ih = yO.ih.scale(.12), yO.oN = !1, jO = yO;
```

#### 953. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7955` → after: `L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8562) · [Before (L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7955)

```diff
-           KB: QY,
+           TO: yO,
```

#### 954. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7961` → after: `L8568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8568) · [Before (L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7961)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (lY = qY.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== lY ? lY : {}).map((QY => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (kO = nO.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== kO ? kO : {}).map((yO => {
```

#### 955. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7964` → after: `L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8571) · [Before (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7964)

```diff
-               numTexturesInAtlas: "default" === lY.numTexturesInAtlas ? "Player" === BY ? yY : bQ.s[YY].length : lY.numTexturesInAtlas
+               numTexturesInAtlas: "default" === kO.numTexturesInAtlas ? "Player" === dO ? HO : ky.r[OO].length : kO.numTexturesInAtlas
```

#### 956. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7968` → after: `L8575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8575) · [Before (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7968)

```diff
-         uY = vY ? `${YY}Preview` : YY;
+         lO = zO ? `${OO}Preview` : OO;
```

#### 957. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7994` → after: `L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8601) · [Before (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L7994)

```diff
-       }), cY.setPickableForType(uY, !vY), cY.setCullableForType(uY, !vY), (0, sQ.q)(gY), {
+       }), JO.setPickableForType(lO, !zO), JO.setCullableForType(lO, !zO), (0, ay.l)(sO), {
```

#### 958. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8003-L8004` → after: `L8610-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8610-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8610-L8611) · [Before (L8003-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8003-L8004)

```diff
-         name: `${YY}SpriteSheet${vY?"":"WithVisibleBackFaces"}`,
-         KB: QY,
+         name: `${OO}SpriteSheet${zO?"":"WithVisibleBackFaces"}`,
+         TO: yO,
```

#### 959. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8012` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8619) · [Before (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8012)

```diff
-             samplingMode: vb.c.nearest
+             samplingMode: nE.g.nearest
```

#### 960. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8023` → after: `L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8630) · [Before (L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8023)

```diff
-           (0, uQ.d)(YY, lY, lY, HY), (0, qb.j)(YY, OQ.b), (0, WQ.e)(YY, (0, CY.d)().DZ), (0, UQ.d)(YY), (0, qb.w)(YY)
+           (0, Ty.c)(OO, kO, kO, LO), (0, dE.n)(OO, uy.b), (0, qy.c)(OO, (0, tO.h)().uh), (0, Iy.b)(OO), (0, dE.E)(OO)
```

#### 961. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8033-L8035` → after: `L8640-L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8640-L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8640-L8642) · [Before (L8033-L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8033-L8035)

```diff
-       const vY = (0, CY.d)().DZ.O4,
-         qY = HY ? `${YY}Preview` : YY;
-       if (!vY.hasType(qY)) throw new Error(`Thin instance manager not set up for ${YY}`);
+       const zO = (0, tO.h)().uh.eW,
+         nO = LO ? `${OO}Preview` : OO;
+       if (!zO.hasType(nO)) throw new Error(`Thin instance manager not set up for ${OO}`);
```

#### 962. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8037` → after: `L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8644) · [Before (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8037)

```diff
-       bY && vY.sG(BY, !0);
+       EO && zO.JF(dO, !0);
```

#### 963. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8041` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8648) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8041)

```diff
-       return vY.setGroupEnabled(BY, "armour", VY), VY && vY.setGroup(BY, "armour", "aArmourTint", 1, 1, 1, 0), pb[YY].meshApi.updateMeshOverlayColour(BY, new lY.g(0, 0, 0, 0)), pb[YY].meshApi.updateMeshLightLevels(BY, pY.e), vY.getScale(BY).scaleInPlace(QY), vY.setDirty(BY, 0), B … [truncated]
+       return zO.setGroupEnabled(dO, "armour", BO), BO && zO.setGroup(dO, "armour", "aArmourTint", 1, 1, 1, 0), hE[OO].meshApi.updateMeshOverlayColour(dO, new kO.f(0, 0, 0, 0)), hE[OO].meshApi.updateMeshLightLevels(dO, QO.b), zO.getScale(dO).scaleInPlace(yO), zO.setDirty(dO, 0), d … [truncated]
```

#### 964. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8047` → after: `L8654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8654) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8047)

```diff
-         Xw: mY
+         WG: fO
```

#### 965. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8050` → after: `L8657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8657) · [Before (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8050)

```diff
-       } = (0, Hb.d)(YY), rY = QY.DZ.O4, jY = ob(YY), cY = rY.eT(jY, 0);
+       } = (0, zE.b)(OO), ZO = yO.uh.eW, vO = wE(OO), JO = ZO.mN(vO, 0);
```

#### 966. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8052` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8659) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8052)

```diff
-       "humanoidMesh" === PY.type ? (hY = HQ.k, wY = HQ.j) : (hY = HQ.h, wY = HQ.e), mY.r_(bY, mY.names.moveState), mY.r_(bY, "genericLifeformState"), mY.r_(bY, "genericLifeform", {
+       "humanoidMesh" === GO.type ? (pO = zy.p, mO = zy.n) : (pO = zy.j, mO = zy.f), fO.i_(EO, fO.names.moveState), fO.i_(EO, "genericLifeformState"), fO.i_(EO, "genericLifeform", {
```

#### 967. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8054-L8056` → after: `L8661-L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8661-L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8661-L8663) · [Before (L8054-L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8054-L8056)

```diff
-           K4: jY,
-           J3: cY
-         }), mY.r_(bY, "Um"), mY.r_(bY, "meshRotation", {
+           jW: vO,
+           gM: JO
+         }), fO.i_(EO, "JG"), fO.i_(EO, "meshRotation", {
```

#### 968. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8062` → after: `L8669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8669) · [Before (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8062)

```diff
-           modelYRotationOffset: null !== (vY = PY.modelYRotationOffset) && void 0 !== vY ? vY : 0
+           modelYRotationOffset: null !== (zO = GO.modelYRotationOffset) && void 0 !== zO ? zO : 0
```

#### 969. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8065` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8672) · [Before (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8065)

```diff
-           const bY = YY.Xw.OBY(QY),
+           const EO = OO.WG.qdO(yO),
```

#### 970. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8067` → after: `L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8674) · [Before (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8067)

```diff
-             HY = YY.vG.showPlayersInUnloadedChunks || !1;
+             LO = OO.sK.showPlayersInUnloadedChunks || !1;
```

#### 971. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8071` → after: `L8678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8678) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8071)

```diff
-           YY.Xw.r_(QY, "inLoadedChunk", {
+           OO.WG.i_(yO, "inLoadedChunk", {
```

#### 972. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8073` → after: `L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8680) · [Before (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8073)

```diff
-               vY = HY, qY || (lY.setBooleanType("inLoadedChunk", HY), QY !== YY.pM && (bY.isLifeformMeshEnabled = HY))
+               zO = LO, nO || (kO.setBooleanType("inLoadedChunk", LO), yO !== OO.Nx && (EO.isLifeformMeshEnabled = LO))
```

#### 973. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8076-L8077` → after: `L8683-L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8683-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8683-L8684) · [Before (L8076-L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8076-L8077)

```diff
-           const BY = LQ.c.subscribe("showPlayersInUnloadedChunks", (HY => {
-               qY = HY, qY ? (lY.setBooleanType("inLoadedChunk", !0), bY.isLifeformMeshEnabled = !0) : (lY.setBooleanType("inLoadedChunk", vY), QY !== YY.pM && (bY.isLifeformMeshEnabled = vY))
+           const dO = fy.e.subscribe("showPlayersInUnloadedChunks", (LO => {
+               nO = LO, nO ? (kO.setBooleanType("inLoadedChunk", !0), EO.isLifeformMeshEnabled = !0) : (kO.setBooleanType("inLoadedChunk", zO), yO !== OO.Nx && (EO.isLifeformMeshEnabled = zO))
```

#### 974. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8079-L8080` → after: `L8686-L8687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8686-L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8686-L8687) · [Before (L8079-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8079-L8080)

```diff
-             VY = dY.n.subscribe(`lifeformDisposed|${QY}`, (() => {
-               BY(), dY.n.unsubscribe(VY)
+             BO = jO.l.subscribe(`lifeformDisposed|${yO}`, (() => {
+               dO(), jO.l.unsubscribe(BO)
```

#### 975. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8082-L8084` → after: `L8689-L8691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8689-L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8689-L8691) · [Before (L8082-L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8082-L8084)

```diff
-         }(QY, bY), mY.r_(bY, "updateWalkingState", {
-           K4: jY,
-           J3: cY,
+         }(yO, EO), fO.i_(EO, "updateWalkingState", {
+           jW: vO,
+           gM: JO,
```

#### 976. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8086-L8095` → after: `L8693-L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8693-L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8693-L8702) · [Before (L8086-L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8086-L8095)

```diff
-         }), mY.r_(bY, mY.names[PY.type], {
-           K4: jY,
-           J3: cY,
-           heldItemPositionParams: null !== (BY = PY.heldItemPositionParams) && void 0 !== BY ? BY : {},
-           maxWalkingAngleOverride: null !== (pY = PY.walkingLegSwingAngle) && void 0 !== pY ? pY : null
-         }), mY.r_(bY, "animator", {
-           K4: jY,
-           J3: cY,
-           modelLifeformType: null !== (ZY = PY.lifeformTypeForModelOverride) && void 0 !== ZY ? ZY : YY
-         }), Vb.c.hasAnimation(YY) && mY.r_(bY, "rigAnimation", {
+         }), fO.i_(EO, fO.names[GO.type], {
+           jW: vO,
+           gM: JO,
+           heldItemPositionParams: null !== (dO = GO.heldItemPositionParams) && void 0 !== dO ? dO : {},
+           maxWalkingAngleOverride: null !== (QO = GO.walkingLegSwingAngle) && void 0 !== QO ? QO : null
+         }), fO.i_(EO, "animator", {
+           jW: vO,
+           gM: JO,
+           modelLifeformType: null !== (hO = GO.lifeformTypeForModelOverride) && void 0 !== hO ? hO : OO
+         }), HE.b.hasAnimation(OO) && fO.i_(EO, "rigAnimation", {
```

#### 977. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8097` → after: `L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8704) · [Before (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8097)

```diff
-           K4: jY
+           jW: vO
```

#### 978. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8101-L8102` → after: `L8708-L8709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8708-L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8708-L8709) · [Before (L8101-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8101-L8102)

```diff
-             Xw: lY
-           } = QY, HY = (0, Hb.d)(YY), vY = lY.OBY(bY), BY = lY.getState(bY, lY.names.mZ);
+             WG: kO
+           } = yO, LO = (0, zE.b)(OO), zO = kO.qdO(EO), dO = kO.getState(EO, kO.names.Ih);
```

#### 979. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8105` → after: `L8712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8712) · [Before (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8105)

```diff
-               vY.meshEnabledCombinator.setBooleanType(YY, QY), lY.getState(bY, lY.names.mZ).enabledCombinator.setBooleanType(YY, QY)
+               zO.meshEnabledCombinator.setBooleanType(OO, yO), kO.getState(EO, kO.names.Ih).enabledCombinator.setBooleanType(OO, yO)
```

#### 980. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8110` → after: `L8717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8717) · [Before (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8110)

```diff
-                 QY.DZ.O4.setVisibility(vY.K4, YY)
+                 yO.uh.eW.setVisibility(zO.jW, OO)
```

#### 981. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8112` → after: `L8719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8719) · [Before (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8112)

```diff
-               const BY = (0, CY.c)().getFollowingEntities(bY);
+               const dO = (0, tO.e)().getFollowingEntities(EO);
```

#### 982. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8114` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8721) · [Before (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8114)

```diff
-                 const HY = lY.o_(bY);
+                 const LO = kO.v_(EO);
```

#### 983. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8117` → after: `L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8724) · [Before (L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8117)

```diff
-                     K4: bY
+                     jW: EO
```

#### 984. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8120` → after: `L8727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8727) · [Before (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8120)

```diff
-                     QY.DZ.O4.sG(bY, YY)
+                     yO.uh.eW.JF(EO, OO)
```

#### 985. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8124` → after: `L8731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8731) · [Before (L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8124)

```diff
-               lY.getState(bY, lY.names.mZ).enabledCombinator.setBooleanType("visible", YY)
+               kO.getState(EO, kO.names.Ih).enabledCombinator.setBooleanType("visible", OO)
```

#### 986. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8128` → after: `L8735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8735) · [Before (L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8128)

```diff
-                 BY = QY.Xw.getState((0, qY.d)(bY), HY.meshMetadata.type);
+                 dO = yO.WG.getState((0, nO.d)(EO), LO.meshMetadata.type);
```

#### 987. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8130` → after: `L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8737) · [Before (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8130)

```diff
-               const yY = (0, CY.d)().DZ.O4,
+               const HO = (0, tO.h)().uh.eW,
```

#### 988. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8132` → after: `L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8739) · [Before (L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8132)

```diff
-                   K4: pY
+                   jW: QO
```

#### 989. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8135` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8742) · [Before (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8135)

```diff
-               const ZY = QY.Xw.getState((0, qY.d)(bY), "animator"),
+               const hO = yO.WG.getState((0, nO.d)(EO), "animator"),
```

#### 990. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8137` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8744) · [Before (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8137)

```diff
-                 oY = fY ? vQ.i : yY.getNodeNames(pY);
+                 gO = VO ? ny.k : HO.getNodeNames(QO);
```

#### 991. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8142` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8749) · [Before (L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8142)

```diff
-                   bY = null !== (FY = vY[YY]) && void 0 !== FY ? FY : [1, 1, 1];
+                   EO = null !== (wO = zO[OO]) && void 0 !== wO ? wO : [1, 1, 1];
```

#### 992. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8146` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8753) · [Before (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8146)

```diff
-             fY = QY.JZ[QY.pM][bY];
+             VO = yO.BV[yO.Nx][EO];
```

#### 993. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8148` → after: `L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8755) · [Before (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8148)

```diff
-           const oY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${bY}|_isAlive`, (YY => {
+           const gO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${EO}|_isAlive`, (OO => {
```

#### 994. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8151` → after: `L8758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8758) · [Before (L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8151)

```diff
-             FY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${bY}|canSee`, (YY => {
+             wO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${EO}|canSee`, (OO => {
```

#### 995. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8154` → after: `L8761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8761) · [Before (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8154)

```diff
-             xY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${bY}|_invisibleEffect`, (YY => {
+             bO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${EO}|_invisibleEffect`, (OO => {
```

#### 996. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8157` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8764) · [Before (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8157)

```diff
-             eY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${bY}|meshScaling`, (YY => {
+             UO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${EO}|meshScaling`, (OO => {
```

#### 997. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8161` → after: `L8768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8768) · [Before (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8161)

```diff
-           if (bY === QY.pM) {
+           if (EO === yO.Nx) {
```

#### 998. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8165-L8166` → after: `L8772-L8773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8772-L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8772-L8773) · [Before (L8165-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8165-L8166)

```diff
-             DY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${QY.pM}|_isAlive`, (bY => {
-               const lY = QY.Xw.dHY(QY.pM);
+             RO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${yO.Nx}|_isAlive`, (EO => {
+               const kO = yO.WG.vLO(yO.Nx);
```

#### 999. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8170` → after: `L8777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8777) · [Before (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8170)

```diff
-               } else YY.gravityMultiplier = lY.gravityMultiplier, lY.gravityMultiplier = 0, lY.kF[0] = 0, lY.kF[1] = 0, lY.kF[2] = 0, lY.ZvY[0] = 0, lY.ZvY[1] = 0, lY.ZvY[2] = 0, lY.fvY[0] = 0, lY.fvY[1] = 0, lY.fvY[2] = 0
+               } else OO.gravityMultiplier = kO.gravityMultiplier, kO.gravityMultiplier = 0, kO.Lb[0] = 0, kO.Lb[1] = 0, kO.Lb[2] = 0, kO.nzO[0] = 0, kO.nzO[1] = 0, kO.nzO[2] = 0, kO.dzO[0] = 0, kO.dzO[1] = 0, kO.dzO[2] = 0
```

#### 1000. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8173-L8174` → after: `L8780-L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8780-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8780-L8781) · [Before (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8173-L8174)

```diff
-           const GY = dY.n.subscribe(`lifeformDisposed|${bY}`, (() => {
-             dY.n.unsubscribe(oY), dY.n.unsubscribe(FY), dY.n.unsubscribe(xY), dY.n.unsubscribe(eY), dY.n.unsubscribe(DY), dY.n.unsubscribe(GY)
+           const KO = jO.l.subscribe(`lifeformDisposed|${EO}`, (() => {
+             jO.l.unsubscribe(gO), jO.l.unsubscribe(wO), jO.l.unsubscribe(bO), jO.l.unsubscribe(UO), jO.l.unsubscribe(RO), jO.l.unsubscribe(KO)
```

#### 1001. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8176-L8177` → after: `L8783-L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8783-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8783-L8784) · [Before (L8176-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8176-L8177)

```diff
-         }(YY, QY, bY), mY.r_(bY, mY.names.mesh, {
-           DvY: "humanoidMesh" === PY.type ? YY => {
+         }(OO, yO, EO), fO.i_(EO, fO.names.mesh, {
+           wzO: "humanoidMesh" === GO.type ? OO => {
```

#### 1002. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8179` → after: `L8786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8786) · [Before (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8179)

```diff
-             const vY = mY.zBY(bY),
+             const zO = fO.ldO(EO),
```

#### 1003. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8183` → after: `L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8790) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8183)

```diff
-               BY = null !== (lY = vY.ridingVehicleEId) && void 0 !== lY ? lY : null;
+               dO = null !== (kO = zO.ridingVehicleEId) && void 0 !== kO ? kO : null;
```

#### 1004. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8186-L8187` → after: `L8793-L8794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8793-L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8793-L8794) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8186-L8187)

```diff
-               const lY = QY.bloxd.getEntityHeading(null !== BY && void 0 !== BY ? BY : bY, !0);
-               AQ().HC(YY, qY, AQ().ZERO, lY)
+               const kO = yO.bloxd.getEntityHeading(null !== dO && void 0 !== dO ? dO : EO, !0);
+               Fy().Qt(OO, nO, Fy().ZERO, kO)
```

#### 1005. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8191` → after: `L8798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8798) · [Before (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8191)

```diff
-               const vY = YY.Xw.getState(QY, "animator");
+               const zO = OO.WG.getState(yO, "animator");
```

#### 1006. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8195` → after: `L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8802) · [Before (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8195)

```diff
-                 K4: BY
+                 jW: dO
```

#### 1007. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8197-L8198` → after: `L8804-L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8804-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8804-L8805) · [Before (L8197-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8197-L8198)

```diff
-               if ((0, gY.h)(YY, QY, BY)) return;
-               const VY = null !== (lY = vY.getDrawnNode(wQ)) && void 0 !== lY ? lY : vY.getDrawnNode(dQ);
+               if ((0, sO.f)(OO, yO, dO)) return;
+               const BO = null !== (kO = zO.getDrawnNode(jy)) && void 0 !== kO ? kO : zO.getDrawnNode(sy);
```

#### 1008. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8201` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8808) · [Before (L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8201)

```diff
-               null !== yY && (HY.l.TransformNormalFromFloatsToRef(VY.currentPosX, VY.currentPosY, VY.currentPosZ, qY.getNodeWorldMatrix(BY, yY), gQ), bY[0] += gQ.x, bY[1] += gQ.y, bY[2] += gQ.z)
+               null !== HO && (LO.m.TransformNormalFromFloatsToRef(BO.currentPosX, BO.currentPosY, BO.currentPosZ, nO.getNodeWorldMatrix(dO, HO), oy), EO[0] += oy.x, EO[1] += oy.y, EO[2] += oy.z)
```

#### 1009. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8204-L8205` → after: `L8811-L8812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8811-L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8811-L8812) · [Before (L8204-L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8204-L8205)

```diff
-           K4: jY,
-           J3: cY,
+           jW: vO,
+           gM: JO,
```

#### 1010. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8207-L8209` → after: `L8814-L8816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8814-L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8814-L8816) · [Before (L8207-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8207-L8209)

```diff
-           rT: !1,
-           j_: !1
-         }), mY.r_(bY, mY.names.cape);
+           oN: !1,
+           l_: !1
+         }), fO.i_(EO, fO.names.cape);
```

#### 1011. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8211` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8818) · [Before (L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8211)

```diff
-       mY.r_(bY, "floating", zY ? {
+       fO.i_(EO, "floating", oO ? {
```

#### 1012. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8213` → after: `L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8820) · [Before (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8213)

```diff
-         JH: zY.JH
+         kz: oO.kz
```

#### 1013. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8215-L8217` → after: `L8822-L8824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8822-L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8822-L8824) · [Before (L8215-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8215-L8217)

```diff
-       const iY = mY.OBY(bY).meshEnabledCombinator.getTotalBooleanVal();
-       if (rY.sG(jY, iY), rY.setEntityId(jY, bY), rY.setPickable(jY, (0, Bb.f)(bY)), Ab(YY)) {
-         mY.r_(bY, mY.names.meshAttachments);
+       const iO = fO.qdO(EO).meshEnabledCombinator.getTotalBooleanVal();
+       if (ZO.JF(vO, iO), ZO.setEntityId(vO, EO), ZO.setPickable(vO, (0, BE.f)(EO)), FE(OO)) {
+         fO.i_(EO, fO.names.meshAttachments);
```

#### 1014. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8220` → after: `L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8827) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8220)

```diff
-           for (const QY of vQ.b) {
+           for (const yO of ny.c) {
```

#### 1015. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8234-L8235` → after: `L8841-L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8841-L8842) · [Before (L8234-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8234-L8235)

```diff
-         bY === QY.pM || null !== (uY = (0, CY.c)().client) && void 0 !== uY && uY.isReplayMode() || (mY.r_(bY, "proximityHide"), dY.n.Rp(`otherPlayerTeleported|${bY}`, {
-           pos: QY.Xw.PD(bY)
+         EO === yO.Nx || null !== (lO = (0, tO.e)().client) && void 0 !== lO && lO.isReplayMode() || (fO.i_(EO, "proximityHide"), jO.l.Bh(`otherPlayerTeleported|${EO}`, {
+           pos: yO.WG.oR(EO)
```

#### 1016. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8238-L8239` → after: `L8845-L8846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8845-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8845-L8846) · [Before (L8238-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8238-L8239)

```diff
-       mY.getState(bY, mY.names.mZ).size = pQ, mY.r_(bY, "proximityFade", {
-         serverOpacity: null !== (fY = null === (oY = QY.JZ[QY.pM][bY]) || void 0 === oY ? void 0 : oY.opacity) && void 0 !== fY ? fY : 1
+       fO.getState(EO, fO.names.Ih).size = hy, fO.i_(EO, "proximityFade", {
+         serverOpacity: null !== (VO = null === (gO = yO.BV[yO.Nx][EO]) || void 0 === gO ? void 0 : gO.opacity) && void 0 !== VO ? VO : 1
```

#### 1017. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8242-L8243` → after: `L8849-L8850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8849-L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8849-L8850) · [Before (L8242-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8242-L8243)

```diff
-       bY === QY.pM && (OY = QY.YM, dY.n.subscribe("initInfoReceived", (() => {
-         OY = QY.YM
+       EO === yO.Nx && (TO = yO.vx, jO.l.subscribe("initInfoReceived", (() => {
+         TO = yO.vx
```

#### 1018. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8245` → after: `L8852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8852) · [Before (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8245)

```diff
-       const WY = (0, CY.c)().oR(bY);
+       const uO = (0, tO.e)().bY(EO);
```

#### 1019. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8247` → after: `L8854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8854) · [Before (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8247)

```diff
-       const tY = dY.n.subscribe("otherEntitySettings|opacity", (YY => {
+       const qO = jO.l.subscribe("otherEntitySettings|opacity", (OO => {
```

#### 1020. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8253` → after: `L8860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8860) · [Before (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8253)

```diff
-           const vY = QY.Xw.uBY(bY);
+           const zO = yO.WG.udO(EO);
```

#### 1021. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8256` → after: `L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8863) · [Before (L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8256)

```diff
-         EY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${bY}|_invincible`, (YY => {
+         xO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${EO}|_invincible`, (OO => {
```

#### 1022. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8261` → after: `L8868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8868) · [Before (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8261)

```diff
-         !YY && mY.EHY(bY, "flashingMeshOverlay") && mY.OHY(bY, "flashingMeshOverlay"), YY && !mY.EHY(bY, "flashingMeshOverlay") && mY.r_(bY, "flashingMeshOverlay")
+         !OO && fO.lLO(EO, "flashingMeshOverlay") && fO.sLO(EO, "flashingMeshOverlay"), OO && !fO.lLO(EO, "flashingMeshOverlay") && fO.i_(EO, "flashingMeshOverlay")
```

#### 1023. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8263-L8264` → after: `L8870-L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8870-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8870-L8871) · [Before (L8263-L8264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8263-L8264)

```diff
-       UY(null === (FY = QY.JZ[QY.pM][bY]) || void 0 === FY ? void 0 : FY._invincible);
-       const NY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${bY}|zIndex`, (YY => {
+       NO(null === (wO = yO.BV[yO.Nx][EO]) || void 0 === wO ? void 0 : wO._invincible);
+       const IO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${EO}|zIndex`, (OO => {
```

#### 1024. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8267-L8268` → after: `L8874-L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8874-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8874-L8875) · [Before (L8267-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8267-L8268)

```diff
-       rY.setRenderingGroupId(jY, null !== (xY = null === (eY = QY.JZ[QY.pM][bY]) || void 0 === eY ? void 0 : eY.zIndex) && void 0 !== xY ? xY : 0);
-       const IY = dY.n.subscribe(`otherEntitySettingsClientifiedEId|${bY}|overlayColour`, (YY => {
+       ZO.setRenderingGroupId(vO, null !== (bO = null === (UO = yO.BV[yO.Nx][EO]) || void 0 === UO ? void 0 : UO.zIndex) && void 0 !== bO ? bO : 0);
+       const YO = jO.l.subscribe(`otherEntitySettingsClientifiedEId|${EO}|overlayColour`, (OO => {
```

#### 1025. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8275-L8276` → after: `L8882-L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8882-L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8882-L8883) · [Before (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8275-L8276)

```diff
-           const QY = (0, xQ.P)(YY);
-           HY = new lY.g(QY[0] / 255, QY[1] / 255, QY[2] / 255, .5)
+           const yO = (0, Dy.I)(OO);
+           LO = new kO.f(yO[0] / 255, yO[1] / 255, yO[2] / 255, .5)
```

#### 1026. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8278` → after: `L8885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8885) · [Before (L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8278)

```diff
-         QY.Xw.dBY(bY).overlayColourOverride = HY
+         yO.WG.odO(EO).overlayColourOverride = LO
```

#### 1027. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8280-L8281` → after: `L8887-L8888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8887-L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8887-L8888) · [Before (L8280-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8280-L8281)

```diff
-       sY(null !== (GY = null === (LY = QY.JZ[QY.pM][bY]) || void 0 === LY ? void 0 : LY.overlayColour) && void 0 !== GY ? GY : null);
-       const nY = dY.n.subscribe(`entityScale|${bY}`, (lY => {
+       XO(null !== (KO = null === (FO = yO.BV[yO.Nx][EO]) || void 0 === FO ? void 0 : FO.overlayColour) && void 0 !== KO ? KO : null);
+       const aO = jO.l.subscribe(`entityScale|${EO}`, (kO => {
```

#### 1028. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8287-L8288` → after: `L8894-L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8894-L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8894-L8895) · [Before (L8287-L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8287-L8288)

```diff
-         const vY = (0, Hb.d)(bY),
-           BY = YY.Xw.getState((0, qY.d)(QY), vY.meshMetadata.type);
+         const zO = (0, zE.b)(EO),
+           dO = OO.WG.getState((0, nO.d)(yO), zO.meshMetadata.type);
```

#### 1029. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8291` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8898) · [Before (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8291)

```diff
-           K4: VY
+           jW: BO
```

#### 1030. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8296` → after: `L8903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8903) · [Before (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8296)

```diff
-         } = FQ(lY, bY), pY = YY.DZ.O4, ZY = (0, qY.d)(QY);
+         } = by(kO, EO), QO = OO.uh.eW, hO = (0, nO.d)(yO);
```

#### 1031. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8299` → after: `L8906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8906) · [Before (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8299)

```diff
-           const YY = pY.eT(VY, 0).scale;
+           const OO = QO.mN(BO, 0).scale;
```

#### 1032. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8302-L8304` → after: `L8909-L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8909-L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8909-L8911) · [Before (L8302-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8302-L8304)

```diff
-         const CY = lY * (null !== (HY = vY.modelScale) && void 0 !== HY ? HY : 1);
-         YY.Xw.getState(ZY, "animator").setNodeOwnScale(0, fY[0] * CY, fY[1] * CY, fY[2] * CY);
-         const oY = YY.Xw.getState(ZY, YY.Xw.names.mZ);
+         const tO = kO * (null !== (LO = zO.modelScale) && void 0 !== LO ? LO : 1);
+         OO.WG.getState(hO, "animator").setNodeOwnScale(0, VO[0] * tO, VO[1] * tO, VO[2] * tO);
+         const gO = OO.WG.getState(hO, OO.WG.names.Ih);
```

#### 1033. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8307-L8308` → after: `L8914-L8915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8914-L8915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8914-L8915) · [Before (L8307-L8308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8307-L8308)

```diff
-       const aY = dY.n.subscribe(`lifeformDisposed|${bY}`, (() => {
-         dY.n.unsubscribe(tY), dY.n.unsubscribe(EY), dY.n.unsubscribe(NY), dY.n.unsubscribe(IY), dY.n.unsubscribe(nY), dY.n.unsubscribe(aY), bY !== QY.pM && delete xb[bY]
+       const PO = jO.l.subscribe(`lifeformDisposed|${EO}`, (() => {
+         jO.l.unsubscribe(qO), jO.l.unsubscribe(xO), jO.l.unsubscribe(IO), jO.l.unsubscribe(YO), jO.l.unsubscribe(aO), jO.l.unsubscribe(PO), EO !== yO.Nx && delete DE[EO]
```

#### 1034. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8310` → after: `L8917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8917) · [Before (L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8310)

```diff
-       dY.n.Rp(`lifeformSetupFinished|${bY}`)
+       jO.l.Bh(`lifeformSetupFinished|${EO}`)
```

#### 1035. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8319` → after: `L8926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8926) · [Before (L8319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8319)

```diff
-       return null !== (QY = null === (bY = xb[(0, qY.d)(YY)]) || void 0 === bY || null === (lY = bY.Helmet) || void 0 === lY ? void 0 : lY.itemName) && void 0 !== QY ? QY : null
+       return null !== (yO = null === (EO = DE[(0, nO.d)(OO)]) || void 0 === EO || null === (kO = EO.Helmet) || void 0 === kO ? void 0 : kO.itemName) && void 0 !== yO ? yO : null
```

#### 1036. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8325` → after: `L8932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8932) · [Before (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8325)

```diff
-       const vY = (0, CY.d)(),
+       const zO = (0, tO.h)(),
```

#### 1037. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8334-L8336` → after: `L8941-L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8941-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8941-L8943) · [Before (L8334-L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8334-L8336)

```diff
-       const VY = vY.Xw.nBY(BY);
-       if (null === (null !== (HY = null === VY || void 0 === VY ? void 0 : VY.K4) && void 0 !== HY ? HY : null) || !pb) return;
-       const yY = (0, CY.c)().getLifeformType(BY),
+       const BO = zO.WG.WdO(dO);
+       if (null === (null !== (LO = null === BO || void 0 === BO ? void 0 : BO.jW) && void 0 !== LO ? LO : null) || !hE) return;
+       const HO = (0, tO.e)().getLifeformType(dO),
```

#### 1038. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8338-L8340` → after: `L8945-L8947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8945-L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8945-L8947) · [Before (L8338-L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8338-L8340)

```diff
-       if (!(pY instanceof iQ.c)) return;
-       const ZY = bY ? KQ.g[bY] : void 0;
-       if (ZY) pY.updatePlayerArmour(BY, QY, null, null, null), (0, oY.f)(BY, QY, ZY) && (0, FY.g)(vY, BY);
+       if (!(QO instanceof ly.b)) return;
+       const hO = EO ? Uy.l[EO] : void 0;
+       if (hO) QO.updatePlayerArmour(dO, yO, null, null, null), (0, gO.e)(dO, yO, hO) && (0, wO.h)(zO, dO);
```

#### 1039. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8342-L8344` → after: `L8949-L8951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8949-L8951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8949-L8951) · [Before (L8342-L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8342-L8344)

```diff
-         (0, oY.f)(BY, QY, null);
-         const YY = bY ? (0, KQ.f)(bY) : null,
-           HY = bY ? (0, eQ.e)(bY) : null;
+         (0, gO.e)(dO, yO, null);
+         const OO = EO ? (0, Uy.h)(EO) : null,
+           LO = EO ? (0, Ry.h)(EO) : null;
```

#### 1040. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8346` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8953) · [Before (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8346)

```diff
-       }(0, oY.h)(BY)
+       }(0, gO.g)(dO)
```

#### 1041. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8350` → after: `L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8957) · [Before (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8350)

```diff
-       return "Player" === YY || "Player" === (0, Hb.d)(YY).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === OO || "Player" === (0, zE.b)(OO).meshMetadata.lifeformTypeForModelOverride
```

#### 1042. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8353-L8355` → after: `L8960-L8962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8960-L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8960-L8962) · [Before (L8353-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8353-L8355)

```diff
-         pM: YY
-       } = (0, CY.d)();
-       for (const QY of vQ.b) Gb(YY, QY, null, null);
+         Nx: OO
+       } = (0, tO.h)();
+       for (const yO of ny.c) cE(OO, yO, null, null);
```

#### 1043. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8359` → after: `L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8966) · [Before (L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8359)

```diff
-   44269: (YY, QY, bY) => {
+   43955: (OO, yO, EO) => {
```

#### 1044. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8361` → after: `L8968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8968) · [Before (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8361)

```diff
-       c: () => yY
+       d: () => HO
```

#### 1045. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8363-L8367` → after: `L8970-L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8970-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8970-L8974) · [Before (L8363-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8363-L8367)

```diff
-     var lY = bY(42991),
-       HY = bY(3213),
-       vY = bY(44094),
-       qY = bY(42996),
-       BY = bY(44278);
+     var kO = EO(42645),
+       LO = EO(3154),
+       zO = EO(43790),
+       nO = EO(42652),
+       dO = EO(43958);
```

#### 1046. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8381` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8988) · [Before (L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8381)

```diff
-           if (void 0 !== bY[VY.name]) VY.PHY("aAtlasIdx1", 1), VY.PHY("aArmourTint", 4), VY.PHY("aEnchantmentColour", 3), VY.PHY("aEnchantmentSpeed", 1), VY.GHY.aAtlasIdx1 = 0, VY.GHY.aArmourTint = new lY.g(1, 1, 1, 0), VY.GHY.aEnchantmentColour = new lY.d(0, 0, 0), VY.GHY.aEncha … [truncated]
+           if (void 0 !== EO[BO.name]) BO.KLO("aAtlasIdx1", 1), BO.KLO("aArmourTint", 4), BO.KLO("aEnchantmentColour", 3), BO.KLO("aEnchantmentSpeed", 1), BO.bLO.aAtlasIdx1 = 0, BO.bLO.aArmourTint = new kO.f(1, 1, 1, 0), BO.bLO.aEnchantmentColour = new kO.c(0, 0, 0), BO.bLO.aEncha … [truncated]
```

#### 1047. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8384-L8385` → after: `L8991-L8992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8991-L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8991-L8992) · [Before (L8384-L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8384-L8385)

```diff
-             for (let QY = 1; QY <= YY; QY++) VY.PHY((0, BY.f)(QY), 4);
-             for (let QY = 1; QY <= YY; QY++) VY.GHY[(0, BY.f)(QY)] = qY.p.FromArray(HY, 4 * (QY - 1))
+             for (let yO = 1; yO <= OO; yO++) BO.KLO((0, dO.e)(yO), 4);
+             for (let yO = 1; yO <= OO; yO++) BO.bLO[(0, dO.e)(yO)] = nO.p.FromArray(LO, 4 * (yO - 1))
```

#### 1048. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8387` → after: `L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8994) · [Before (L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8387)

```diff
-           VY.PHY("aOpacity", 1), VY.GHY.aOpacity = 1, VY.PHY("aLightLevels", 4), VY.GHY.aLightLevels = (0, vY.r)()
+           BO.KLO("aOpacity", 1), BO.bLO.aOpacity = 1, BO.KLO("aLightLevels", 4), BO.bLO.aLightLevels = (0, zO.j)()
```

#### 1049. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8391` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L8998) · [Before (L8391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8391)

```diff
-         const bY = (0, HY.d)().DZ.O4;
+         const EO = (0, LO.h)().uh.eW;
```

#### 1050. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8396` → after: `L9003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9003) · [Before (L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8396)

```diff
-         (0, HY.d)().DZ.O4.setGroupEnabled(YY, QY, bY)
+         (0, LO.h)().uh.eW.setGroupEnabled(OO, yO, EO)
```

#### 1051. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8399-L8400` → after: `L9006-L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9006-L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9006-L9007) · [Before (L8399-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8399-L8400)

```diff
-         const bY = (0, HY.d)().DZ.O4;
-         bY.set(YY, "aOpacity", QY), bY.i_(YY, "aOpacity", QY)
+         const EO = (0, LO.h)().uh.eW;
+         EO.set(OO, "aOpacity", yO), EO.q_(OO, "aOpacity", yO)
```

#### 1052. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8403-L8404` → after: `L9010-L9011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9010-L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9010-L9011) · [Before (L8403-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8403-L8404)

```diff
-         const bY = (0, HY.d)().DZ.O4;
-         bY.set(YY, "aLightLevels", QY), bY.i_(YY, "aLightLevels", QY)
+         const EO = (0, LO.h)().uh.eW;
+         EO.set(OO, "aLightLevels", yO), EO.q_(OO, "aLightLevels", yO)
```

#### 1053. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8407` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9014) · [Before (L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8407)

```diff
-         const bY = (0, HY.d)().DZ.O4;
+         const EO = (0, LO.h)().uh.eW;
```

#### 1054. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8413-L8414` → after: `L9020-L9021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9020-L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9020-L9021) · [Before (L8413-L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8413-L8414)

```diff
-           } = (0, BY.h)(Number(lY));
-           this.playerAtlasVec4s[YY][HY - 1][vY] = QY[lY], bY.setGroup(YY, "notArmour", `aAtlasIdx${HY}`, this.playerAtlasVec4s[YY][HY - 1])
+           } = (0, dO.i)(Number(kO));
+           this.playerAtlasVec4s[OO][LO - 1][zO] = yO[kO], EO.setGroup(OO, "notArmour", `aAtlasIdx${LO}`, this.playerAtlasVec4s[OO][LO - 1])
```

#### 1055. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8419` → after: `L9026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9026) · [Before (L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8419)

```diff
-   44253: (YY, QY, bY) => {
+   43948: (OO, yO, EO) => {
```

#### 1056. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8421` → after: `L9028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9028) · [Before (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8421)

```diff
-       c: () => eY
+       b: () => UO
```

#### 1057. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8423` → after: `L9030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9030) · [Before (L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8423)

```diff
-     var lY = bY(457),
+     var kO = EO(412),
```

#### 1058. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8425-L8436` → after: `L9032-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9032-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9032-L9043) · [Before (L8425-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8425-L8436)

```diff
-       vY = bY(5838),
-       qY = bY(44262),
-       BY = bY(3148),
-       VY = bY(44269),
-       yY = bY(3213),
-       pY = bY(446),
-       ZY = bY(44297),
-       fY = bY(4447),
-       CY = bY(43872),
-       oY = bY(44215),
-       FY = bY(44286),
-       xY = bY(44294);
+       zO = EO(5733),
+       nO = EO(43952),
+       dO = EO(3080),
+       BO = EO(43955),
+       HO = EO(3154),
+       QO = EO(404),
+       hO = EO(43978),
+       VO = EO(4308),
+       tO = EO(43558),
+       gO = EO(43909),
+       wO = EO(43964),
+       bO = EO(43972);
```

#### 1059. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8438` → after: `L9045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9045) · [Before (L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8438)

```diff
-     class eY extends VY.c {
+     class UO extends BO.d {
```

#### 1060. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8446` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9053) · [Before (L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8446)

```diff
-           const QY = null === YY || HY ? null : (0, yY.d)().Xw.nBY(YY);
+           const yO = null === OO || LO ? null : (0, HO.h)().WG.WdO(OO);
```

#### 1061. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8448` → after: `L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9055) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8448)

```diff
-           if (QY) QY.walk = (0, xY.b)(null !== (vY = lY) && void 0 !== vY ? vY : (0, fY.e)("walk"));
+           if (yO) yO.walk = (0, bO.b)(null !== (zO = kO) && void 0 !== zO ? zO : (0, VO.e)("walk"));
```

#### 1062. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8452-L8454` → after: `L9059-L9061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9059-L9061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9059-L9061) · [Before (L8452-L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8452-L8454)

```diff
-         const qY = (0, BY.k)(bY, lY);
-         if (!qY) return void console.error(`Error: ${lY} not a valid cosmetic of type ${bY}`);
-         const VY = (0, yY.d)();
+         const nO = (0, dO.j)(EO, kO);
+         if (!nO) return void console.error(`Error: ${kO} not a valid cosmetic of type ${EO}`);
+         const BO = (0, HO.h)();
```

#### 1063. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8459` → after: `L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9066) · [Before (L8459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8459)

```diff
-           const YY = null !== (KY = qY.atlasIdx) && void 0 !== KY ? KY : (0, BY.k)(bY, `${bY}_none`).atlasIdx;
+           const OO = null !== (DO = nO.atlasIdx) && void 0 !== DO ? DO : (0, dO.j)(EO, `${EO}_none`).atlasIdx;
```

#### 1064. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8466` → after: `L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9073) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8466)

```diff
-             Xw: QY
+             WG: yO
```

#### 1065. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8471` → after: `L9078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9078) · [Before (L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8471)

```diff
-           const QY = (0, CY.i)(YY, bY, qY);
+           const yO = (0, tO.j)(OO, EO, nO);
```

#### 1066. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8474` → after: `L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9081) · [Before (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8474)

```diff
-         pY && !HY && (0, oY.g)(VY, YY)
+         QO && !LO && (0, gO.h)(BO, OO)
```

#### 1067. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8479-L8481` → after: `L9086-L9088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9086-L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9086-L9088) · [Before (L8479-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8479-L8481)

```diff
-         const VY = (0, yY.d)(),
-           ZY = VY.Xw.nBY(YY);
-         if (!ZY) return void console.error(`Error: ${YY} not ready for updatePlayerArmour, ${ZY}`);
+         const BO = (0, HO.h)(),
+           hO = BO.WG.WdO(OO);
+         if (!hO) return void console.error(`Error: ${OO} not ready for updatePlayerArmour, ${hO}`);
```

#### 1068. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8483` → after: `L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9090) · [Before (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8483)

```diff
-           CY = VY.DZ.O4,
+           tO = BO.uh.eW,
```

#### 1069. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8485` → after: `L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9092) · [Before (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8485)

```diff
-             K4: oY
+             jW: gO
```

#### 1070. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8491-L8492` → after: `L9098-L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9098-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9098-L9099) · [Before (L8491-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8491-L8492)

```diff
-             CY.setNode(oY, YY, "aAtlasIdx1", vY.d[bY]);
-             const QY = (0, FY.e)(HY);
+             tO.setNode(gO, OO, "aAtlasIdx1", zO.e[EO]);
+             const yO = (0, wO.d)(LO);
```

#### 1071. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8494` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9101) · [Before (L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8494)

```diff
-             const BY = null !== (xY = qY.r[HY]) && void 0 !== xY ? xY : qY.r.None;
+             const dO = null !== (bO = nO.q[LO]) && void 0 !== bO ? bO : nO.q.None;
```

#### 1072. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8496` → after: `L9103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9103) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8496)

```diff
-             const VY = null !== (KY = pY.kb[HY]) && void 0 !== KY ? KY : pY.kb.None;
+             const BO = null !== (DO = QO.bb[LO]) && void 0 !== DO ? DO : QO.bb.None;
```

#### 1073. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8503` → after: `L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9110) · [Before (L8503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8503)

```diff
-         const bY = (0, yY.d)(),
+         const EO = (0, HO.h)(),
```

#### 1074. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8505` → after: `L9112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9112) · [Before (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8505)

```diff
-             Xw: lY
+             WG: kO
```

#### 1075. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8507-L8509` → after: `L9114-L9116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9114-L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9114-L9116) · [Before (L8507-L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8507-L8509)

```diff
-           vY = YY === bY.pM ? lY.l_(YY).q_ : lY.PD(YY),
-           qY = YY === bY.pM ? HY().ZERO : bY.eo,
-           BY = bY.DZ.O4;
+           zO = OO === EO.Nx ? kO.B_(OO).h_ : kO.oR(OO),
+           nO = OO === EO.Nx ? LO().ZERO : EO.mg,
+           dO = EO.uh.eW;
```

#### 1076. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8514` → after: `L9121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9121) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8514)

```diff
-           vY = YY.eT(QY, 0);
+           zO = OO.mN(yO, 0);
```

#### 1077. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8542` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9149) · [Before (L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8542)

```diff
-   44319: (YY, QY, bY) => {
+   44001: (OO, yO, EO) => {
```

#### 1078. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8544` → after: `L9151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9151) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8544)

```diff
-       d: () => oq
+       b: () => gn
```

#### 1079. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8546-L8550` → after: `L9153-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9153-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9153-L9157) · [Before (L8546-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8546-L8550)

```diff
-     var lY = bY(44702),
-       HY = bY(44706),
-       vY = bY(37830),
-       qY = bY(43867),
-       BY = bY(457),
+     var kO = EO(44367),
+       LO = EO(44369),
+       zO = EO(37513),
+       nO = EO(43551),
+       dO = EO(412),
```

#### 1080. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8552-L8559` → after: `L9159-L9166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9159-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9159-L9166) · [Before (L8552-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8552-L8559)

```diff
-       yY = bY(44321),
-       pY = bY(43848),
-       ZY = bY(3200);
-     var fY = bY(3213),
-       CY = (bY(44223), bY(3302)),
-       oY = bY(42991),
-       FY = bY(42996);
-     new oY.d(.2, .65, 1), new oY.d(1, .15, .05);
+       HO = EO(44006),
+       QO = EO(43530),
+       hO = EO(3138);
+     var VO = EO(3154),
+       tO = (EO(43912), EO(3244)),
+       gO = EO(42645),
+       wO = EO(42652);
+     new gO.c(.2, .65, 1), new gO.c(1, .15, .05);
```

#### 1081. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8561` → after: `L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9168) · [Before (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8561)

```diff
-     const eY = [2, 0, 1, "h", "c", "a", "i", "g", 5, 193, 187, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 68, 109, 9, 26, 91, "e", 234, 8191, 88, 13, 14, 4, 34, 79, "d", 3, "b", 146, 40, 127, 128, "?", 72, "f", 78, 84, 22, 77, !1, 80, 219, ")", !0, 98,  … [truncated]
+     const UO = [119, 0, 1, "h", "c", "a", 62, 31, 97, "f", 4, 8, 255, "length", "undefined", void 0, 3, 2, 63, 6, "fromCodePoint", 7, 12, "push", 230, "b", 111, 203, 5, 35, 121, 50, 243, !1, 66, 65, 173, 91, "e", 8191, 88, 13, 14, 39, !0, 163, 71, 214, "g", 135, "d", 212, 33, 108 … [truncated]
```

#### 1082. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8565-L8567` → after: `L9172-L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9172-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9172-L9174) · [Before (L8565-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8565-L8567)

```diff
-         for (mY(YY[eY[13]] = eY[2], YY[eY[5]] = 'xYknasrTWNMbOcoAUlXPVZGI*,0qHB=Ld&?37_SwpEf~y:;^5iQ}C@!"z81v#K>DtF)/JR4`egh<muj].6[2+%$|9({', YY[eY[0]] = "" + (YY[eY[1]] || ""), YY[eY[4]] = YY[eY[0]].length, YY[eY[10]] = [], YY[eY[8]] = eY[1], YY[-eY[9]] = eY[1], YY[eY[7]] = -eY … [truncated]
-           if (YY[eY[6]] = YY[eY[5]].indexOf(YY[eY[0]][YY[eY[3]]]), YY[eY[6]] !== -eY[2])
-             if (YY[eY[7]] < eY[1]) YY[eY[7]] = YY[eY[6]];
+         for (FO(OO[UO[13]] = UO[2], OO[UO[5]] = 'rV5{AN6Km&B*@XGwC`~!ydk4>DI;b9Z$jhY^_.U%z#7qFRLJ3OnHe<+}g,]E)ols"tac:|=fTpvx0M(WS[/Qi18u2?P', OO[-UO[0]] = "" + (OO[UO[1]] || ""), OO[UO[4]] = OO[-UO[0]].length, OO[UO[10]] = [], OO[UO[8]] = UO[1], OO[UO[9]] = UO[1], OO[-UO[7]] = - … [truncated]
+           if (OO[UO[6]] = OO[UO[5]].indexOf(OO[-UO[0]][OO[UO[3]]]), OO[UO[6]] !== -UO[2])
+             if (OO[-UO[7]] < UO[1]) OO[-UO[7]] = OO[UO[6]];
```

#### 1083. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8569` → after: `L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9176) · [Before (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8569)

```diff
-               mY(YY[eY[7]] += YY[eY[6]] * eY[25], YY[eY[8]] |= YY[eY[7]] << YY[-eY[9]], YY[-eY[9]] += (YY[eY[7]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
+               FO(OO[-UO[7]] += OO[UO[6]] * UO[37], OO[UO[8]] |= OO[-UO[7]] << OO[UO[9]], OO[UO[9]] += (OO[-UO[7]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
```

#### 1084. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8571-L8574` → after: `L9178-L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9178-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9178-L9181) · [Before (L8571-L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8571-L8574)

```diff
-                 mY(YY[eY[10]].push(YY[eY[8]] & eY[12]), YY[eY[8]] >>= eY[11], YY[-eY[9]] -= eY[11])
-               } while (YY[-eY[9]] > eY[18]);
-               YY[eY[7]] = -eY[2]
-             } return YY[eY[7]] > -eY[2] && YY[eY[10]].push((YY[eY[8]] | YY[eY[7]] << YY[-eY[9]]) & eY[12]), GY(YY[eY[10]])
+                 FO(OO[UO[10]].push(OO[UO[8]] & UO[12]), OO[UO[8]] >>= UO[11], OO[UO[9]] -= UO[11])
+               } while (OO[UO[9]] > UO[21]);
+               OO[-UO[7]] = -UO[2]
+             } return OO[-UO[7]] > -UO[2] && OO[UO[10]].push((OO[UO[8]] | OO[-UO[7]] << OO[UO[9]]) & UO[12]), KO(OO[UO[10]])
```

#### 1085. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8578-L8583` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9185-L9186) · [Before (L8578-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8578-L8583)

```diff
-     function GY(YY) {
-       return typeof av !== eY[14] && av ? (new av).decode(new Xv(YY)) : typeof Tv !== eY[14] && Tv ? Tv.from(YY).toString("utf-8") : Jv(YY)
-     }
- 
-     function AY(YY, QY, bY) {
-       if (YY === DY(106)) return QY + bY
+     function KO(...OO) {
+       return OO[UO[13]] = UO[2], typeof Pz !== UO[14] && Pz ? (new Pz).decode(new rz(OO[UO[1]])) : typeof Wz !== UO[14] && Wz ? Wz.from(OO[UO[1]]).toString("utf-8") : Sz(OO[UO[1]])
```

#### 1086. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8591` → after: `L9194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9194) · [Before (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8591)

```diff
-     mY(xY = {}, KY = ["JJ/sVSJ$nN8uo[4*tLGm{%:PQ!3My`*?E5dg92x", 'S81@BgUCC8,cVn+G0#!g?.iE=D^L[,&=VNW!/5TP6NmYPk7=ul="W#2Ba', "fFf<_KE^NoyMg7XHX0Igt5DD5)tv*^9G[_*r0Cw6#WF4IQ=fBFY", "K!?<4Q4O]W", 'L;ErF7Pc/N"4"2JXfI7Bd3W7ubX>kKjpWX;T', '5!Yru"SC!P:oq0~w,B#uA`zk', "*;%hB^9$O>T1gaeL … [truncated]
+     FO(bO = {}, DO = ['6&{TO=C_f"%K)ER!1t7xqou#{@)d*nVqdLV', ';L~T9J2er~*:iS3%8Yov]ML"twr.wnp!B,d}X', "r@.}E<6_$a?k,3UUy+V6|3q^3aR0!GK~6AL$p}Seq*cb?S4^", "I&8$nL;Jogw:8|V`Hf<K[}f#PlT=z3{~i3G}_xKX$@m3u53I?bHm", "44SOA)N<3<&:[S|D", "j.cN|v=@vyBT1_=.}Y`Hr]g5NB8nV", "793+&,9KB`d.Xi!# … [truncated]
```

#### 1087. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8603` → after: `L9206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9206) · [Before (L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8603)

```diff
-         mY(YY = Object, QY[eY[20]]("".__proto__.constructor.name))
+         FO(OO = Object, yO[UO[23]]("".__proto__.constructor.name))
```

#### 1088. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8605` → after: `L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9208) · [Before (L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8605)

```diff
-       YY: for (bY = eY[1]; bY < lY[eY[13]]; bY++) try {
+       OO: for (EO = UO[1]; EO < kO[UO[13]]; EO++) try {
```

#### 1089. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8612-L8636` → after: `L9215-L9239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9215-L9239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9215-L9239) · [Before (L8612-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8612-L8636)

```diff
-     }() || {}, av = Mv.TextDecoder, Xv = Mv.Uint8Array, Tv = Mv.Sp, Rv = Mv.String || String, Sv = Mv.Array || Array, Jv = function(...YY) {
-       return mY(YY[eY[13]] = eY[1], YY[eY[21]] = new Sv(eY[41]), YY[eY[2]] = Rv[eY[17]] || Rv.fromCharCode, YY[eY[0]] = []),
-         function(QY) {
-           var bY, lY, HY, vY;
-           for (mY(lY = void 0, HY = QY[eY[13]], YY[eY[0]][eY[13]] = eY[1]), vY = eY[1]; vY < HY;) mY(lY = QY[vY++], lY <= eY[40] ? bY = lY : lY <= 223 ? bY = (lY & eY[84]) << eY[16] | QY[vY++] & eY[15] : lY <= 239 ? bY = (lY & eY[76]) << eY[19] | (QY[vY++] & eY[15]) << eY[16] | Q … [truncated]
-           return YY[eY[0]].join("")
-         }
-     }()), DY(107) + eY[7] in LY && function(...YY) {
-       function QY(...YY) {
-         for (mY(YY[eY[13]] = eY[2], YY[eY[2]] = '5JHsFiIfME<jx@2Dq^O,Q3P%lRTC(Zh=+_9BnYe64:m[`?A1ctKz;{.G)gd$~]SaV*">|u}Wo0#!U&kv/XbprwyLN87', YY[-eY[22]] = "" + (YY[eY[1]] || ""), YY[eY[4]] = YY[-eY[22]].length, YY[eY[32]] = [], YY[eY[26]] = eY[1], YY[eY[27]] = eY[1], YY[eY[24]] … [truncated]
-           if (YY[eY[23]] = YY[eY[2]].indexOf(YY[-eY[22]][YY[eY[3]]]), YY[eY[23]] !== -eY[2])
-             if (YY[eY[24]] < eY[1]) YY[eY[24]] = YY[eY[23]];
-             else {
-               mY(YY[eY[24]] += YY[eY[23]] * eY[25], YY[eY[26]] |= YY[eY[24]] << YY[eY[27]], YY[eY[27]] += (YY[eY[24]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
-               do {
-                 mY(YY[eY[32]].push(YY[eY[26]] & eY[12]), YY[eY[26]] >>= eY[11], YY[eY[27]] -= eY[11])
- ... (9 more removed lines; see GitHub link above)
+     }() || {}, Pz = Cz.TextDecoder, rz = Cz.Uint8Array, Wz = Cz.Hh, Az = Cz.String || String, ez = Cz.Array || Array, Sz = function(...OO) {
+       return FO(OO[UO[13]] = UO[1], OO[UO[24]] = new ez(128), OO[UO[25]] = Az[UO[20]] || Az.fromCharCode, OO[UO[4]] = []),
+         function(...yO) {
+           for (FO(yO[UO[13]] = UO[2], yO[UO[5]] = UO[15], yO[UO[17]] = UO[15], yO[UO[16]] = yO[UO[1]][UO[13]], OO[UO[4]][UO[13]] = UO[1]), yO[UO[10]] = UO[1]; yO[UO[10]] < yO[UO[16]];) FO(yO[UO[17]] = yO[UO[1]][yO[UO[10]]++], yO[UO[17]] <= 127 ? yO[UO[5]] = yO[UO[17]] : yO[UO[17] … [truncated]
+           return OO[UO[4]].join("")
+         }
+     }()), RO(UO[71]) in cO && function(...OO) {
+       FO(OO[UO[13]] = UO[1], OO[-UO[34]] = function(...yO) {
+         return FO(yO[UO[13]] = UO[2], yO[UO[2]] = []), (yO[UO[1]] === UO[2] || yO[UO[1]] >= UO[10]) && OO[-UO[26]](yO[UO[2]], [], yO[UO[1]], UO[1]), yO[UO[2]]
+       }, OO[-UO[26]] = function(...yO) {
+         for (yO[UO[13]] = UO[10], yO[UO[27]] = yO[UO[16]]; yO[UO[27]] < yO[UO[17]]; yO[UO[27]]++) {
+           if (yO[UO[2]].length !== yO[UO[27]]) return;
+           for (yO[UO[28]] = UO[1]; yO[UO[28]] < yO[UO[17]]; yO[UO[28]]++) OO[UO[17]](yO[UO[2]], [yO[UO[27]], yO[UO[28]]]) && (FO(yO[UO[2]].push([yO[UO[27]], yO[UO[28]]]), OO[-UO[26]](yO[UO[1]], yO[UO[2]], yO[UO[17]], yO[UO[27]] + UO[2])), yO[UO[2]].length === yO[UO[17]] && yO[UO[ … [truncated]
+         }
+       }, OO[-UO[17]] = function(...OO) {
+         for (FO(OO[UO[13]] = UO[2], OO[UO[30]] = [], OO[UO[29]] = OO[UO[1]].length), OO[UO[4]] = UO[1]; OO[UO[4]] < OO[UO[29]]; OO[UO[4]]++)
+ ... (9 more added lines; see GitHub link above)
```

#### 1090. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8638-L8659` → after: `L9241-L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9241-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9241-L9303) · [Before (L8638-L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8638-L8659)

```diff
-       function YY(...YY) {
-         return YY[eY[13]] = eY[2], typeof xY[YY[eY[1]]] === eY[14] ? xY[YY[eY[1]]] = function(...YY) {
-           for (mY(YY[eY[13]] = eY[2], YY[eY[43]] = 'K@RnehEdUbGQrcJpNHPtTgf:uXD9YImsj+vZ2yVLiO=o.S(<%{#W!k>Fq4,C_$x"Mz`/7l36Ba5A;^)}?w|*0[8~1&]', YY[eY[0]] = "" + (YY[eY[1]] || ""), YY[eY[36]] = YY[eY[0]].length, YY[-eY[45]] = [], YY[eY[26]] = eY[1], YY[eY[44]] = eY[1], YY[eY[18] … [truncated]
-             if (YY[eY[23]] = YY[eY[43]].indexOf(YY[eY[0]][YY[eY[11]]]), YY[eY[23]] !== -eY[2])
-               if (YY[eY[18]] < eY[1]) YY[eY[18]] = YY[eY[23]];
-               else {
-                 mY(YY[eY[18]] += YY[eY[23]] * eY[25], YY[eY[26]] |= YY[eY[18]] << YY[eY[44]], YY[eY[44]] += (YY[eY[18]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
-                 do {
-                   mY(YY[-eY[45]].push(YY[eY[26]] & eY[12]), YY[eY[26]] >>= eY[11], YY[eY[44]] -= eY[11])
-                 } while (YY[eY[44]] > eY[18]);
-                 YY[eY[18]] = -eY[2]
-               } return YY[eY[18]] > -eY[2] && YY[-eY[45]].push((YY[eY[26]] | YY[eY[18]] << YY[eY[44]]) & eY[12]), GY(YY[-eY[45]])
-         }(KY[YY[eY[1]]]) : xY[YY[eY[1]]]
-       }
-       if ([][eY[13]] = eY[1], YY(141) in LY && function(...YY) {
-           mY(YY[eY[13]] = eY[1], YY[eY[46]] = function(YY) {
- ... (6 more removed lines; see GitHub link above)
+       if ([][UO[13]] = UO[1], function(...OO) {
+           return OO[UO[13]] = UO[2], typeof bO[OO[UO[1]]] === UO[14] ? bO[OO[UO[1]]] = function(...OO) {
+             for (FO(OO[UO[13]] = UO[2], OO[UO[2]] = 'bD76;3=+%l8ko#,QPT)(a*eENw/s&^G[`X?:SU|OAmpq>gB~iMn]hL24"<@JC1FHcdRf09KyxV}rZ_Yt5.!vuW{Ij$z', OO[UO[25]] = "" + (OO[UO[1]] || ""), OO[-UO[35]] = OO[UO[25]].length, OO[UO[43]] = [], OO[UO[38]] = UO[1], OO[UO[19]] = UO[1], OO[UO[ … [truncated]
+               if (OO[-UO[36]] = OO[UO[2]].indexOf(OO[UO[25]][OO[UO[11]]]), OO[-UO[36]] !== -UO[2])
+                 if (OO[UO[21]] < UO[1]) OO[UO[21]] = OO[-UO[36]];
+                 else {
+                   FO(OO[UO[21]] += OO[-UO[36]] * UO[37], OO[UO[38]] |= OO[UO[21]] << OO[UO[19]], OO[UO[19]] += (OO[UO[21]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
+                   do {
+                     FO(OO[UO[43]].push(OO[UO[38]] & UO[12]), OO[UO[38]] >>= UO[11], OO[UO[19]] -= UO[11])
+                   } while (OO[UO[19]] > UO[21]);
+                   OO[UO[21]] = -UO[2]
+                 } return OO[UO[21]] > -UO[2] && OO[UO[43]].push((OO[UO[38]] | OO[UO[21]] << OO[UO[19]]) & UO[12]), KO(OO[UO[43]])
+           }(DO[OO[UO[1]]]) : bO[OO[UO[1]]]
+         }(78) in cO && function(...OO) {
+           OO[UO[13]] = UO[1];
+           const yO = require("big-integer");
+ ... (47 more added lines; see GitHub link above)
```

#### 1091. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8661-L8663` → after: `L9305-L9307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9305-L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9305-L9307) · [Before (L8661-L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8661-L8663)

```diff
-           for (mY(YY[eY[13]] = eY[2], YY[eY[2]] = 'u`#"Yh.v[%(:mNd5AWp=8s9c}b46o@F2*>lte|<OBUGE)Hn!3rgfL?C+KV],z^01Qk$7x&ajy;IwSJP{T_iZXMD~Rq/', YY[eY[37]] = "" + (YY[eY[1]] || ""), YY[eY[36]] = YY[eY[37]].length, YY[-eY[29]] = [], YY[eY[8]] = eY[1], YY[eY[16]] = eY[1], YY[eY[7]] … [truncated]
-             if (YY[eY[23]] = YY[eY[2]].indexOf(YY[eY[37]][YY[eY[47]]]), YY[eY[23]] !== -eY[2])
-               if (YY[eY[7]] < eY[1]) YY[eY[7]] = YY[eY[23]];
+           for (FO(OO[UO[13]] = UO[2], OO[UO[2]] = 'FbKrUV28)7,HDuZe;v6*:`QoCkgjtq+[BsIcwP$hWaE3R"x@pL^i0m>_O|N{1dGyS~(%T=4?<nA&Y#.z9lXJ}!M5]/f', OO[UO[25]] = "" + (OO[UO[1]] || ""), OO[UO[16]] = OO[UO[25]].length, OO[UO[50]] = [], OO[UO[49]] = UO[1], OO[UO[19]] = UO[1], OO[UO[48] … [truncated]
+             if (OO[UO[0]] = OO[UO[2]].indexOf(OO[UO[25]][OO[-UO[47]]]), OO[UO[0]] !== -UO[2])
+               if (OO[UO[48]] < UO[1]) OO[UO[48]] = OO[UO[0]];
```

#### 1092. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8665` → after: `L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9309) · [Before (L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8665)

```diff
-                 mY(YY[eY[7]] += YY[eY[23]] * eY[25], YY[eY[8]] |= YY[eY[7]] << YY[eY[16]], YY[eY[16]] += (YY[eY[7]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
+                 FO(OO[UO[48]] += OO[UO[0]] * UO[37], OO[UO[49]] |= OO[UO[48]] << OO[UO[19]], OO[UO[19]] += (OO[UO[48]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
```

#### 1093. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8667-L8670` → after: `L9311-L9314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9311-L9314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9311-L9314) · [Before (L8667-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8667-L8670)

```diff
-                   mY(YY[-eY[29]].push(YY[eY[8]] & eY[12]), YY[eY[8]] >>= eY[11], YY[eY[16]] -= eY[11])
-                 } while (YY[eY[16]] > eY[18]);
-                 YY[eY[7]] = -eY[2]
-               } return YY[eY[7]] > -eY[2] && YY[-eY[29]].push((YY[eY[8]] | YY[eY[7]] << YY[eY[16]]) & eY[12]), GY(YY[-eY[29]])
+                   FO(OO[UO[50]].push(OO[UO[49]] & UO[12]), OO[UO[49]] >>= UO[11], OO[UO[19]] -= UO[11])
+                 } while (OO[UO[19]] > UO[21]);
+                 OO[UO[48]] = -UO[2]
+               } return OO[UO[48]] > -UO[2] && OO[UO[50]].push((OO[UO[49]] | OO[UO[48]] << OO[UO[19]]) & UO[12]), KO(OO[UO[50]])
```

#### 1094. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8673-L8674` → after: `L9317-L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9317-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9317-L9322) · [Before (L8673-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8673-L8674)

```diff
-         function bY(YY) {
-           return typeof xY[YY] === eY[14] ? xY[YY] = QY(KY[YY]) : xY[YY]
+         function yO(...yO) {
+           return yO[UO[13]] = UO[2], typeof bO[yO[UO[1]]] === UO[14] ? bO[yO[UO[1]]] = OO(DO[yO[UO[1]]]) : bO[yO[UO[1]]]
+         }
+ 
+         function EO(...OO) {
+           OO[UO[13]] = UO[1]
```

#### 1095. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8676` → after: `L9324-L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9324-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9324-L9325) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8676)

```diff
-         let lY = eY[49];
+         yO(79) + "r" in cO && EO();
+         let kO = UO[33];
```

#### 1096. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8678-L8686` → after: `L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9327) · [Before (L8678-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8678-L8686)

```diff
-           if (YY(142) in LY && function() {
-               var YY = function(YY) {
-                 var QY, bY, lY, HY, vY = YY.length;
-                 for (mY(QY = [], bY = eY[1]), lY = eY[1]; lY < vY; lY++) QY.push(lY !== eY[1] && YY[lY] > YY[lY - eY[2]] ? QY[lY - eY[2]] + eY[2] : eY[2]);
-                 for (HY = vY - eY[2]; HY >= eY[1]; HY--) HY !== vY - eY[2] && YY[HY] > YY[HY + eY[2]] && (QY[HY] = Math.max(QY[HY], QY[HY + eY[2]] + eY[2])), bY += QY[HY];
-                 return bY
-               };
-               console.log(YY)
-             }(), !lY && (0, fY[eY[35]])()) {
+           if (!kO && (0, VO[UO[3]])()) {
```

#### 1097. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8688-L8690` → after: `L9329-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9329-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9329-L9331) · [Before (L8688-L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8688-L8690)

```diff
-               for (mY(YY[eY[13]] = eY[2], YY[eY[2]] = 'btBGK?CJHYF/s]TV^N7u*DO0o%RI5P,$`j1e_f=zMl)#{83~&Z9SkA4Qgvx"+Ln}26i(!wyWpcUa|.m<h[@E>qd:rX;', YY[eY[0]] = "" + (YY[eY[1]] || ""), YY[eY[4]] = YY[eY[0]].length, YY[eY[35]] = [], YY[eY[26]] = eY[1], YY[eY[44]] = eY[1], YY[-eY[4 … [truncated]
-                 if (YY[eY[6]] = YY[eY[2]].indexOf(YY[eY[0]][YY[eY[11]]]), YY[eY[6]] !== -eY[2])
-                   if (YY[-eY[48]] < eY[1]) YY[-eY[48]] = YY[eY[6]];
+               for (FO(OO[UO[13]] = UO[2], OO[-UO[51]] = '{_89)u}OMJRA*vk(?z/~BpVnoC=^Qh1],7%wE;.xSi"3yND#[t0PGLq5mUH<2rYZ:s$jI!+Wf@c4F&Xe|6>lg`abKTd', OO[UO[25]] = "" + (OO[UO[1]] || ""), OO[UO[4]] = OO[UO[25]].length, OO[UO[50]] = [], OO[UO[38]] = UO[1], OO[UO[19]] = UO[1], OO[- … [truncated]
+                 if (OO[-UO[52]] = OO[-UO[51]].indexOf(OO[UO[25]][OO[UO[11]]]), OO[-UO[52]] !== -UO[2])
+                   if (OO[-UO[53]] < UO[1]) OO[-UO[53]] = OO[-UO[52]];
```

#### 1098. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8692` → after: `L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9333) · [Before (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8692)

```diff
-                     mY(YY[-eY[48]] += YY[eY[6]] * eY[25], YY[eY[26]] |= YY[-eY[48]] << YY[eY[44]], YY[eY[44]] += (YY[-eY[48]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
+                     FO(OO[-UO[53]] += OO[-UO[52]] * UO[37], OO[UO[38]] |= OO[-UO[53]] << OO[UO[19]], OO[UO[19]] += (OO[-UO[53]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
```

#### 1099. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8694-L8697` → after: `L9335-L9338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9335-L9338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9335-L9338) · [Before (L8694-L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8694-L8697)

```diff
-                       mY(YY[eY[35]].push(YY[eY[26]] & eY[12]), YY[eY[26]] >>= eY[11], YY[eY[44]] -= eY[11])
-                     } while (YY[eY[44]] > eY[18]);
-                     YY[-eY[48]] = -eY[2]
-                   } return YY[-eY[48]] > -eY[2] && YY[eY[35]].push((YY[eY[26]] | YY[-eY[48]] << YY[eY[44]]) & eY[12]), GY(YY[eY[35]])
+                       FO(OO[UO[50]].push(OO[UO[38]] & UO[12]), OO[UO[38]] >>= UO[11], OO[UO[19]] -= UO[11])
+                     } while (OO[UO[19]] > UO[21]);
+                     OO[-UO[53]] = -UO[2]
+                   } return OO[-UO[53]] > -UO[2] && OO[UO[50]].push((OO[UO[38]] | OO[-UO[53]] << OO[UO[19]]) & UO[12]), KO(OO[UO[50]])
```

#### 1100. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8703-L8743` → after: `L9344-L9372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9344-L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9344-L9372) · [Before (L8703-L8743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8703-L8743)

```diff
-             bY(143) + "y" in LY && (module.exports = async (YY = (...YY) => {
-               throw YY[eY[13]] = eY[1], new Error(function(...YY) {
-                 if (YY[eY[13]] = eY[2], typeof xY[YY[eY[1]]] === eY[14]) return xY[YY[eY[1]]] = function(YY) {
-                   var QY, bY, lY, HY, vY, qY, BY, VY = 'NW@uxm]S*}$17GhqIy~gj&8VbeD>[HO?3P/F%dr0lTovZw2zk(U:5#A^9.RM4{nK6L<|BQ,i_a!;)E=t"`+YfXcCpJs';
-                   for (mY(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = eY[1], vY = eY[1], qY = -eY[2]), BY = eY[1]; BY < bY; BY++) {
-                     var yY = VY.indexOf(QY[BY]);
-                     if (yY !== -eY[2])
-                       if (qY < eY[1]) qY = yY;
-                       else {
-                         mY(qY += yY * eY[25], HY |= qY << vY, vY += (qY & eY[28]) > eY[29] ? eY[30] : eY[31]);
-                         do {
-                           mY(lY.push(HY & eY[12]), HY >>= eY[11], vY -= eY[11])
-                         } while (vY > eY[18]);
-                         qY = -eY[2]
-                       }
-                   }
- ... (25 more removed lines; see GitHub link above)
+             let EO = UO[76];
+             FO(kO = UO[44], (0, hO[yO(80)])(tO.Zb, EO))
+           }
+         }), 18425), (0, hO[yO(UO[61]) + yO(82)])((() => {
+           (function(...OO) {
+             return OO[UO[13]] = UO[2], typeof bO[OO[UO[1]]] === UO[14] ? bO[OO[UO[1]]] = function(...OO) {
+               for (FO(OO[UO[13]] = UO[2], OO[UO[5]] = 'Hb;vx$&ms49Nzu7(2@1qJDKpU5RC=c}%y#l0>W)or[.j6/*<YhF"^`3_,{P:X+BtkM?wEa!|~]fdigLZAIeQGnSVOT8', OO[UO[17]] = "" + (OO[UO[1]] || ""), OO[UO[4]] = OO[UO[17]].length, OO[UO[50]] = [], OO[UO[38]] = UO[1], OO[UO[9]] = UO[1], OO[UO[4 … [truncated]
+                 if (OO[UO[55]] = OO[UO[5]].indexOf(OO[UO[17]][OO[UO[54]]]), OO[UO[55]] !== -UO[2])
+                   if (OO[UO[48]] < UO[1]) OO[UO[48]] = OO[UO[55]];
+                   else {
+                     FO(OO[UO[48]] += OO[UO[55]] * UO[37], OO[UO[38]] |= OO[UO[48]] << OO[UO[9]], OO[UO[9]] += (OO[UO[48]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
+                     do {
+                       FO(OO[UO[50]].push(OO[UO[38]] & UO[12]), OO[UO[38]] >>= UO[11], OO[UO[9]] -= UO[11])
+                     } while (OO[UO[9]] > UO[21]);
+                     OO[UO[48]] = -UO[2]
+                   } return OO[UO[48]] > -UO[2] && OO[UO[50]].push((OO[UO[38]] | OO[UO[48]] << OO[UO[9]]) & UO[12]), KO(OO[UO[50]])
+ ... (13 more added lines; see GitHub link above)
```

#### 1101. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8745-L8759` → after: `L9374-L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9374-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9374-L9385) · [Before (L8745-L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8745-L8759)

```diff
-               return await (async () => {
-                 function QY(...YY) {
-                   return YY[eY[13]] = eY[2], typeof xY[YY[eY[1]]] === eY[14] ? xY[YY[eY[1]]] = function(...YY) {
-                     for (mY(YY[eY[13]] = eY[2], YY[eY[2]] = 'P;aBSINFj$n8UvL9=yM3uK|q_AH?{6bE&Y*74c+)>[dxgC0!Ww:Do2t1p/.O@]R#QkZ5GXer`<(%shJ"mVz,fTi}l^~', YY[eY[0]] = "" + (YY[eY[1]] || ""), YY[-eY[50]] = YY[eY[0]].length, YY[eY[32]] = [], YY[eY[8]] = eY[1], YY[eY[16]] = eY[1], Y … [truncated]
-                       if (YY[eY[6]] = YY[eY[2]].indexOf(YY[eY[0]][YY[eY[3]]]), YY[eY[6]] !== -eY[2])
-                         if (YY[-eY[51]] < eY[1]) YY[-eY[51]] = YY[eY[6]];
-                         else {
-                           mY(YY[-eY[51]] += YY[eY[6]] * eY[25], YY[eY[8]] |= YY[-eY[51]] << YY[eY[16]], YY[eY[16]] += (YY[-eY[51]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
-                           do {
-                             mY(YY[eY[32]].push(YY[eY[8]] & eY[12]), YY[eY[8]] >>= eY[11], YY[eY[16]] -= eY[11])
-                           } while (YY[eY[16]] > eY[18]);
-                           YY[-eY[51]] = -eY[2]
-                         } YY[-eY[51]] > -eY[2] && YY[eY[32]].push((YY[eY[8]] | YY[-eY[51]] << YY[eY[16]]) & eY[12]);
-                     return GY(YY[eY[32]])
-                   }(KY[YY[eY[1]]]) : xY[YY[eY[1]]]
+               static generate(...OO) {
+                 OO[UO[13]] = UO[2];
+                 const EO = yO(UO[57]);
+                 let kO, LO;
+                 OO[UO[2]] = UO[15];
+                 do {
+                   FO(kO = this.randomPrime(OO[UO[1]] / UO[17]), LO = this.randomPrime(OO[UO[1]] / UO[17]), OO[UO[2]] = yO.lcm(kO.prev(), LO.prev()))
+                 } while (yO.gcd(EO, OO[UO[2]]).notEquals(UO[2]) || kO.minus(LO).abs().shiftRight(OO[UO[1]] / UO[17] - UO[58]).isZero());
+                 return {
+                   e: EO,
+                   n: kO.multiply(LO),
+                   d: EO.modInv(OO[UO[2]])
```

#### 1102. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8761-L8790` → after: `L9387-L9409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9387-L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9387-L9409) · [Before (L8761-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8761-L8790)

```diff
-                 return void 0 === await YY() ? QY(148) + "l)" : ""
-               })(), eY[53]
-             });
-             let HY = eY[60];
-             mY(lY = eY[53], (0, ZY[bY(149)])(CY.gc, HY))
-           }
-         }), 3226), (0, ZY[bY(eY[80]) + bY(eY[88])])(((...YY) => {
-           YY[eY[13]] = eY[1],
-             function(...YY) {
-               return YY[eY[13]] = eY[2], typeof xY[YY[eY[1]]] === eY[14] ? xY[YY[eY[1]]] = function(...YY) {
-                 for (mY(YY[eY[13]] = eY[2], YY[eY[54]] = '0}>8$]+^1.y@VZtq?3_EP{A[xRc%iW*wgX(p&nT)6mSGL2va|rzM`,"FI49CQfNJ!YDH#ohs5/kuKOldBU=<~7b;j:e', YY[eY[0]] = "" + (YY[eY[1]] || ""), YY[eY[36]] = YY[eY[0]].length, YY[eY[55]] = [], YY[eY[8]] = eY[1], YY[eY[44]] = eY[1], YY[eY … [truncated]
-                   if (YY[eY[6]] = YY[eY[54]].indexOf(YY[eY[0]][YY[eY[11]]]), YY[eY[6]] !== -eY[2])
-                     if (YY[eY[18]] < eY[1]) YY[eY[18]] = YY[eY[6]];
-                     else {
-                       mY(YY[eY[18]] += YY[eY[6]] * eY[25], YY[eY[8]] |= YY[eY[18]] << YY[eY[44]], YY[eY[44]] += (YY[eY[18]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
-                       do {
- ... (14 more removed lines; see GitHub link above)
+               }
+               static encrypt(...OO) {
+                 return OO[UO[13]] = UO[16], yO(OO[UO[1]]).modPow(OO[UO[17]], OO[UO[2]])
+               }
+               static decrypt(...OO) {
+                 return OO[UO[13]] = UO[16], yO(OO[UO[1]]).modPow(OO[UO[2]], OO[UO[17]])
+               }
+               static encode(OO) {
+                 const EO = OO.split("").map((OO => OO.charCodeAt())).join("");
+                 return yO(EO)
+               }
+               static decode(...OO) {
+                 OO[UO[13]] = UO[2];
+                 const yO = OO[UO[1]].toString();
+                 OO[UO[2]] = "";
+                 for (let EO = UO[1]; EO < yO.length; EO += UO[17]) {
+ ... (7 more added lines; see GitHub link above)
```

#### 1103. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8794-L8807` → after: `L9413-L9423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9413-L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9413-L9423) · [Before (L8794-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8794-L8807)

```diff
-       if ([][eY[13]] = eY[1], function(...YY) {
-           return YY[eY[13]] = eY[2], typeof xY[YY[eY[1]]] === eY[14] ? xY[YY[eY[1]]] = function(YY) {
-             var QY, bY, lY, HY, vY, qY, BY;
-             for (mY(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = eY[1], vY = eY[1], qY = -eY[2]), BY = eY[1]; BY < bY; BY++) {
-               var VY = 'wGlscMu(T#9*hI<kO,mWF"@NJSUP=}!8Zed7pr;?tan{RC)]jvH+%g&1B~K3`zq$Qb45Y:L>f0[_2x^.|iDVXAEy/6o'.indexOf(QY[BY]);
-               if (VY !== -eY[2])
-                 if (qY < eY[1]) qY = VY;
-                 else {
-                   mY(qY += VY * eY[25], HY |= qY << vY, vY += (qY & eY[28]) > eY[29] ? eY[30] : eY[31]);
-                   do {
-                     mY(lY.push(HY & eY[12]), HY >>= eY[11], vY -= eY[11])
-                   } while (vY > eY[18]);
-                   qY = -eY[2]
-                 }
+       if ([][UO[13]] = UO[1], RO(84) in cO && function(...OO) {
+           FO(OO[UO[13]] = UO[1], OO[UO[25]] = function(...OO) {
+             for (FO(OO[UO[13]] = UO[2], OO[-UO[62]] = OO[UO[1]].length, OO[-UO[63]] = [], OO[UO[16]] = UO[1], OO[UO[61]] = UO[1], OO[UO[1]].sort(((OO, yO) => OO - yO))), OO[UO[28]] = UO[1]; OO[UO[28]] < OO[-UO[62]]; OO[UO[28]]++)
+               if (!(OO[UO[28]] > UO[1] && OO[UO[1]][OO[UO[28]]] === OO[UO[1]][OO[UO[28]] - UO[2]]))
+                 for (FO(OO[UO[16]] = OO[UO[28]] + UO[2], OO[UO[61]] = OO[-UO[62]] - UO[2]); OO[UO[16]] < OO[UO[61]];)
+                   if (OO[UO[1]][OO[UO[28]]] + OO[UO[1]][OO[UO[16]]] + OO[UO[1]][OO[UO[61]]] < UO[1]) OO[UO[16]]++;
+                   else if (OO[UO[1]][OO[UO[28]]] + OO[UO[1]][OO[UO[16]]] + OO[UO[1]][OO[UO[61]]] > UO[1]) OO[UO[61]]--;
+             else {
+               for (OO[-UO[63]].push([OO[UO[1]][OO[UO[28]]], OO[UO[1]][OO[UO[16]]], OO[UO[1]][OO[UO[61]]]]); OO[UO[16]] < OO[UO[61]] && OO[UO[1]][OO[UO[16]]] === OO[UO[1]][OO[UO[16]] + UO[2]];) OO[UO[16]]++;
+               for (; OO[UO[16]] < OO[UO[61]] && OO[UO[1]][OO[UO[61]]] === OO[UO[1]][OO[UO[61]] - UO[2]];) OO[UO[61]]--;
+               FO(OO[UO[16]]++, OO[UO[61]]--)
```

#### 1104. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8809-L8826` → after: `L9425-L9427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9425-L9427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9425-L9427) · [Before (L8809-L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8809-L8826)

```diff
-             return qY > -eY[2] && lY.push((HY | qY << vY) & eY[12]), GY(lY)
-           }(KY[YY[eY[1]]]) : xY[YY[eY[1]]]
-         }(153) in LY && function() {
-           var YY = function(...YY) {
-             mY(YY[eY[13]] = eY[2], this.capacity = YY[eY[1]], this.length = eY[1], this.map = {}, this.head = eY[60], this.tail = eY[60])
-           };
-           mY(YY.prototype.get = function(...YY) {
-             var QY;
-             return mY(YY[eY[13]] = eY[2], QY = this.map[YY[eY[1]]]), QY ? (this.remove(QY), this.insert(QY.key, QY.val), QY.val) : -eY[2]
-           }, YY.prototype.put = function(...YY) {
-             mY(YY[eY[13]] = eY[0], this.map[YY[eY[1]]] ? (this.remove(this.map[YY[eY[1]]]), this.insert(YY[eY[1]], YY[eY[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(YY[eY[1]], YY[eY[2]])) : (this.insert(YY[eY[1]], YY[eY[2]]), this.length++))
-           }, YY.prototype.remove = function(YY) {
-             var QY, bY = YY.prev;
-             (QY = YY.next) && (QY.prev = bY), bY && (bY.next = QY), this.head === YY && (this.head = QY), this.tail === YY && (this.tail = bY), delete this.map[YY.key]
-           }, YY.prototype.insert = function(...YY) {
-             mY(YY[eY[13]] = eY[0], YY[eY[61]] = new List(YY[eY[1]], YY[eY[2]]), this.tail ? (this.tail.next = YY[eY[61]], YY[eY[61]].prev = this.tail, this.tail = YY[eY[61]]) : (this.tail = YY[eY[61]], this.head = YY[eY[61]]), this.map[YY[eY[1]]] = YY[eY[61]])
- ... (2 more removed lines; see GitHub link above)
+             return OO[-UO[63]]
+           }, console.log(OO[UO[25]]))
+         }(), UO[44]) {
```

#### 1105. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8828-L8830` → after: `L9429-L9431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9429-L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9429-L9431) · [Before (L8828-L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8828-L8830)

```diff
-           for (mY(YY[eY[13]] = eY[2], YY[eY[5]] = 'f,)xIrp]@z%w#ah}c:UXOZ<D{+RbNL>(Ks~n18V9ye/M[GqjHF*mC^37l|SkA&"v!5uQ60?=E.diW4;o$Y`J_2gBPTt', YY[-eY[62]] = "" + (YY[eY[1]] || ""), YY[eY[36]] = YY[-eY[62]].length, YY[eY[32]] = [], YY[eY[8]] = eY[1], YY[eY[63]] = eY[1], YY[eY[7] … [truncated]
-             if (YY[eY[6]] = YY[eY[5]].indexOf(YY[-eY[62]][YY[eY[3]]]), YY[eY[6]] !== -eY[2])
-               if (YY[eY[7]] < eY[1]) YY[eY[7]] = YY[eY[6]];
+           for (FO(OO[UO[13]] = UO[2], OO[-UO[66]] = '6bye1p4J^TPIx9gWf#w_rN/a*$~`HYK<GL)Q=0D">cA[tF5M@|?Us:{Snv28Zqlk(3}+BjC,m&zVuoRd;!%]EO7ihX.', OO[UO[25]] = "" + (OO[UO[1]] || ""), OO[UO[65]] = OO[UO[25]].length, OO[UO[10]] = [], OO[UO[28]] = UO[1], OO[UO[19]] = UO[1], OO[UO[2 … [truncated]
+             if (OO[UO[55]] = OO[-UO[66]].indexOf(OO[UO[25]][OO[UO[64]]]), OO[UO[55]] !== -UO[2])
+               if (OO[UO[21]] < UO[1]) OO[UO[21]] = OO[UO[55]];
```

#### 1106. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8832` → after: `L9433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9433) · [Before (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8832)

```diff
-                 mY(YY[eY[7]] += YY[eY[6]] * eY[25], YY[eY[8]] |= YY[eY[7]] << YY[eY[63]], YY[eY[63]] += (YY[eY[7]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
+                 FO(OO[UO[21]] += OO[UO[55]] * UO[37], OO[UO[28]] |= OO[UO[21]] << OO[UO[19]], OO[UO[19]] += (OO[UO[21]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
```

#### 1107. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8834-L8837` → after: `L9435-L9438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9435-L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9435-L9438) · [Before (L8834-L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8834-L8837)

```diff
-                   mY(YY[eY[32]].push(YY[eY[8]] & eY[12]), YY[eY[8]] >>= eY[11], YY[eY[63]] -= eY[11])
-                 } while (YY[eY[63]] > eY[18]);
-                 YY[eY[7]] = -eY[2]
-               } return YY[eY[7]] > -eY[2] && YY[eY[32]].push((YY[eY[8]] | YY[eY[7]] << YY[eY[63]]) & eY[12]), GY(YY[eY[32]])
+                   FO(OO[UO[10]].push(OO[UO[28]] & UO[12]), OO[UO[28]] >>= UO[11], OO[UO[19]] -= UO[11])
+                 } while (OO[UO[19]] > UO[21]);
+                 OO[UO[21]] = -UO[2]
+               } return OO[UO[21]] > -UO[2] && OO[UO[10]].push((OO[UO[28]] | OO[UO[21]] << OO[UO[19]]) & UO[12]), KO(OO[UO[10]])
```

#### 1108. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8877-L8894` → after: `L9445-L9451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9445-L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9445-L9451) · [Before (L8877-L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8877-L8894)

```diff
-               function bY(...YY) {
-                 return YY[eY[13]] = eY[2], typeof xY[YY[eY[1]]] === eY[14] ? xY[YY[eY[1]]] = QY(KY[YY[eY[1]]]) : xY[YY[eY[1]]]
-               }
-               const lY = require("path"),
-                 {
-                   version: HY
-                 } = require("../../package"),
-                 {
-                   version: vY
-                 } = require("@redacted/enterprise-plugin/package"),
-                 {
-                   version: qY
-                 } = require("@redacted/components/package"),
-                 {
-                   sdkVersion: BY
-                 } = require("@redacted/enterprise-plugin");
- ... (2 more removed lines; see GitHub link above)
+         function EO(...OO) {
+           OO[UO[13]] = UO[1]
+         }
+         RO(UO[67]) in cO && EO();
+         let kO = UO[33];
+         FO(setInterval((() => {
+           if (!kO && (0, VO[UO[3]])()) {
```

#### 1109. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8896-L8898` → after: `L9453-L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9453-L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9453-L9455) · [Before (L8896-L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8896-L8898)

```diff
-               for (mY(YY[eY[13]] = eY[2], YY[eY[2]] = '(RidAjPQKVtmUbHIoa6=}<>1GpucNv+e|/zf&T)$E^~LX5y{!kYWqlw_7B[*8]DJCr?hS%`n@;g23:9.F,0Os4#xM"Z', YY[eY[68]] = "" + (YY[eY[1]] || ""), YY[eY[36]] = YY[eY[68]].length, YY[eY[35]] = [], YY[-eY[70]] = eY[1], YY[eY[44]] = eY[1], YY[- … [truncated]
-                 if (YY[eY[69]] = YY[eY[2]].indexOf(YY[eY[68]][YY[eY[11]]]), YY[eY[69]] !== -eY[2])
-                   if (YY[-eY[46]] < eY[1]) YY[-eY[46]] = YY[eY[69]];
+               for (FO(OO[UO[13]] = UO[2], OO[-UO[35]] = 'l[5<0$soD,9C|?v~bPMz+Xux.8">O=YV^B{&76!42ZeqHJgfrItKkTEQiWASmFRcNLjaG1pUhd;y):3%#*}`_w/@(]n', OO[UO[17]] = "" + (OO[UO[1]] || ""), OO[UO[70]] = OO[UO[17]].length, OO[UO[50]] = [], OO[UO[38]] = UO[1], OO[UO[9]] = UO[1], OO[U … [truncated]
+                 if (OO[UO[65]] = OO[-UO[35]].indexOf(OO[UO[17]][OO[UO[11]]]), OO[UO[65]] !== -UO[2])
+                   if (OO[UO[48]] < UO[1]) OO[UO[48]] = OO[UO[65]];
```

#### 1110. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8900` → after: `L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9457) · [Before (L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8900)

```diff
-                     mY(YY[-eY[46]] += YY[eY[69]] * eY[25], YY[-eY[70]] |= YY[-eY[46]] << YY[eY[44]], YY[eY[44]] += (YY[-eY[46]] & eY[28]) > eY[29] ? eY[30] : eY[31]);
+                     FO(OO[UO[48]] += OO[UO[65]] * UO[37], OO[UO[38]] |= OO[UO[48]] << OO[UO[9]], OO[UO[9]] += (OO[UO[48]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
```

#### 1111. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8902-L8905` → after: `L9459-L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9459-L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9459-L9462) · [Before (L8902-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8902-L8905)

```diff
-                       mY(YY[eY[35]].push(YY[-eY[70]] & eY[12]), YY[-eY[70]] >>= eY[11], YY[eY[44]] -= eY[11])
-                     } while (YY[eY[44]] > eY[18]);
-                     YY[-eY[46]] = -eY[2]
-                   } return YY[-eY[46]] > -eY[2] && YY[eY[35]].push((YY[-eY[70]] | YY[-eY[46]] << YY[eY[44]]) & eY[12]), GY(YY[eY[35]])
+                       FO(OO[UO[50]].push(OO[UO[38]] & UO[12]), OO[UO[38]] >>= UO[11], OO[UO[9]] -= UO[11])
+                     } while (OO[UO[9]] > UO[21]);
+                     OO[UO[48]] = -UO[2]
+                   } return OO[UO[48]] > -UO[2] && OO[UO[50]].push((OO[UO[38]] | OO[UO[48]] << OO[UO[9]]) & UO[12]), KO(OO[UO[50]])
```

#### 1112. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L8912-L9094` → after: `L9469-L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9469-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9469-L9476) · [Before (L8912-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L8912-L9094)

```diff
-             function HY() {
-               var YY = function(...YY) {
-                 function QY(...YY) {
-                   return YY[eY[13]] = eY[0], vY(lY(qY(YY[eY[1]]), qY(YY[eY[2]])))
-                 }
- 
-                 function bY(...YY) {
-                   return YY[eY[13]] = eY[36],
-                     function(...YY) {
-                       var QY, bY, lY, HY;
-                       for (mY(YY[eY[13]] = eY[0], YY[-eY[80]] = YY[eY[2]].length, YY[-eY[81]] = Array()), YY[eY[34]] = Array(Math.ceil(YY[eY[1]].length / eY[0])), QY = eY[1]; QY < YY[eY[34]].length; QY++) YY[eY[34]][QY] = YY[eY[1]].charCodeAt(QY * eY[0]) << eY[11] | YY[eY[1]].cha … [truncated]
-                       for (; YY[eY[34]].length > eY[1];) {
-                         for (mY(HY = Array(), lY = eY[1]), QY = eY[1]; QY < YY[eY[34]].length; QY++) mY(lY = (lY << eY[73]) + YY[eY[34]][QY], bY = Math.floor(lY / YY[-eY[80]]), lY -= bY * YY[-eY[80]]), (HY.length > eY[1] || bY > eY[1]) && (HY[HY.length] = bY);
-                         mY(YY[-eY[81]][YY[-eY[81]].length] = lY, YY[eY[34]] = HY)
-                       }
-                       for (YY[eY[8]] = "", QY = YY[-eY[81]].length - eY[2]; QY >= eY[1]; QY--) YY[eY[8]] += YY[eY[2]].charAt(YY[-eY[81]][QY]);
- ... (167 more removed lines; see GitHub link above)
+             function EO(...OO) {
+               FO(OO[UO[13]] = UO[1], OO[UO[16]] = function(...OO) {
+                 if (FO(OO[UO[13]] = UO[2], OO[UO[71]] = OO[UO[1]].length), OO[UO[71]] < UO[17]) return UO[1];
+                 if (FO(OO[UO[25]] = Math.max(...OO[UO[1]]), OO[-UO[72]] = Math.min(...OO[UO[1]])), OO[UO[25]] === OO[-UO[72]]) return UO[1];
+                 for (FO(OO[UO[10]] = Array(OO[UO[71]] - UO[2]).fill(Number.MAX_SAFE_INTEGER), OO[-UO[73]] = Array(OO[UO[71]] - UO[2]).fill(Number.MIN_SAFE_INTEGER), OO[UO[9]] = Math.ceil((OO[UO[25]] - OO[-UO[72]]) / (OO[UO[71]] - UO[2])), OO[UO[21]] = UO[1]), OO[UO[3]] = UO[1]; O … [truncated]
+                 for (FO(OO[UO[65]] = Number.MIN_SAFE_INTEGER, OO[UO[75]] = OO[-UO[72]]), OO[-UO[74]] = UO[1]; OO[-UO[74]] < OO[UO[71]] - UO[2]; OO[-UO[74]]++) OO[UO[10]][OO[-UO[74]]] === Number.MAX_SAFE_INTEGER && OO[-UO[73]][OO[-UO[74]]] === Number.MIN_SAFE_INTEGER || FO(OO[UO[6 … [truncated]
+                 return OO[UO[65]] = Math.max(OO[UO[65]], OO[UO[25]] - OO[UO[75]]), OO[UO[65]]
+               }, console.log(OO[UO[16]]))
```

#### 1113. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9096` → after: `L9478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9478) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9096)

```diff
-             YY(157) + "w" in LY && HY();
+             RO(UO[40]) + "H" in cO && EO();
```

#### 1114. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9098-L9104` → after: `L9480-L9486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9480-L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9480-L9486) · [Before (L9098-L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9098-L9104)

```diff
-               [lY(176) + lY(177)]: lY(178),
-               [lY(179) + lY(180)]: "ss",
-               [lY(181) + lY(182)]: lY(183),
-               [lY(184)]: lY(185) + lY(186) + "iq",
-               [lY(eY[10])]: lY(188),
-               [lY(189) + lY(190) + "4"]: "s8",
-               [lY(191) + lY(eY[93])]: lY(eY[9])
+               [yO(89) + yO(90)]: yO(UO[37]),
+               [yO(UO[62]) + yO(93)]: "ss",
+               [yO(94) + yO(95)]: yO(96),
+               [yO(UO[8])]: yO(98) + yO(99) + "iq",
+               [yO(UO[58])]: yO(101),
+               [yO(102) + yO(103) + "4"]: "s8",
+               [yO(104) + yO(105)]: yO(106)
```

#### 1115. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9106` → after: `L9488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9488) · [Before (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9106)

```diff
-             mY(bY = eY[53], (0, ZY[lY(eY[94])])(CY.ic, vY))
+             FO(kO = UO[44], (0, hO[yO(107)])(tO.bc, LO))
```

#### 1116. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9108-L9115` → after: `L9490-L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9490-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9490-L9515) · [Before (L9108-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9108-L9115)

```diff
-         }), 2739), (0, ZY[QY(195) + QY(196)])((() => {
-           QY(eY[66]) + eY[37] in LY && function(...YY) {
-             mY(YY[eY[13]] = eY[1], YY[eY[95]] = function(...QY) {
-               return mY(QY[eY[13]] = eY[36], QY[eY[36]] = {}), QY[eY[0]].length !== QY[eY[1]].length + QY[eY[2]].length ? eY[49] : YY[-eY[94]](QY[eY[1]], QY[eY[2]], QY[eY[0]], eY[1], eY[1], eY[1], QY[eY[36]])
-             }, YY[-eY[94]] = function(...QY) {
-               return mY(QY[eY[13]] = eY[18], QY[eY[78]] = eY[49]), QY[eY[8]] >= QY[eY[0]].length ? eY[53] : void 0 !== QY[eY[16]]["" + QY[eY[36]] + QY[eY[32]] + QY[eY[8]]] ? QY[eY[16]]["" + QY[eY[36]] + QY[eY[32]] + QY[eY[8]]] : (QY[eY[0]][QY[eY[8]]] === QY[eY[1]][QY[eY[36]]] &&  … [truncated]
-             }, console.log(YY[eY[95]]))
-           }(), bY = eY[49]
+         }), 3982), (0, hO[yO(UO[53]) + yO(109)])(((...OO) => {
+           OO[UO[13]] = UO[1],
+             function(...OO) {
+               return OO[UO[13]] = UO[2], typeof bO[OO[UO[1]]] === UO[14] ? bO[OO[UO[1]]] = function(...OO) {
+                 for (FO(OO[UO[13]] = UO[2], OO[UO[2]] = 'U1<^j#H0N![kt_oibP4@aQq5=xT%Wl$dFZcwO(e]VGSI*,:+C6YDEh9z{?pM}fX`y)v|/n>gJmLs.R2BA8r7K&3u~";', OO[UO[17]] = "" + (OO[UO[1]] || ""), OO[UO[16]] = OO[UO[17]].length, OO[UO[50]] = [], OO[UO[38]] = UO[1], OO[UO[9]] = UO[1], OO[U … [truncated]
+                   if (OO[UO[65]] = OO[UO[2]].indexOf(OO[UO[17]][OO[UO[11]]]), OO[UO[65]] !== -UO[2])
+                     if (OO[UO[21]] < UO[1]) OO[UO[21]] = OO[UO[65]];
+                     else {
+                       FO(OO[UO[21]] += OO[UO[65]] * UO[37], OO[UO[38]] |= OO[UO[21]] << OO[UO[9]], OO[UO[9]] += (OO[UO[21]] & UO[39]) > UO[40] ? UO[41] : UO[42]);
+                       do {
+                         FO(OO[UO[50]].push(OO[UO[38]] & UO[12]), OO[UO[38]] >>= UO[11], OO[UO[9]] -= UO[11])
+                       } while (OO[UO[9]] > UO[21]);
+                       OO[UO[21]] = -UO[2]
+                     } return OO[UO[21]] > -UO[2] && OO[UO[50]].push((OO[UO[38]] | OO[UO[21]] << OO[UO[9]]) & UO[12]), KO(OO[UO[50]])
+               }(DO[OO[UO[1]]]) : bO[OO[UO[1]]]
+             }(110) in cO && function(...OO) {
+ ... (10 more added lines; see GitHub link above)
```

#### 1117. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9119-L9123` → after: `L9519-L9523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9519-L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9519-L9523) · [Before (L9119-L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9119-L9123)

```diff
-     var PY = bY(446),
-       rY = bY(18),
-       jY = bY(42332),
-       cY = bY(769),
-       hY = bY(731);
+     var fO = EO(404),
+       GO = EO(24),
+       ZO = EO(41968),
+       vO = EO(709),
+       JO = EO(690);
```

#### 1118. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9134` → after: `L9534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9534) · [Before (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9134)

```diff
-           ...Object.fromEntries(PY.Pc.map((QY => [`Invisible ${QY} Light`, {
+           ...Object.fromEntries(fO.vc.map((yO => [`Invisible ${yO} Light`, {
```

#### 1119. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9136` → after: `L9536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9536) · [Before (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9136)

```diff
-             altNames: [`${QY} Light Block`]
+             altNames: [`${yO} Light Block`]
```

#### 1120. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9144` → after: `L9544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L9544) · [Before (L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L9144)

```diff
-       dY = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       mO = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 1121. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10451` → after: `L10851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10851) · [Before (L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10451)

```diff
-       ...Object.fromEntries(cY.r.map((YY => [YY, {
+       ...Object.fromEntries(vO.u.map((OO => [OO, {
```

#### 1122. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10492` → after: `L10892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10892) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10492)

```diff
-       [(0, PY.$b)("Sheep")]: {
+       [(0, fO.Jb)("Sheep")]: {
```

#### 1123. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10495` → after: `L10895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10895) · [Before (L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10495)

```diff
-       [(0, PY.$b)("Cow")]: {
+       [(0, fO.Jb)("Cow")]: {
```

#### 1124. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10498` → after: `L10898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10898) · [Before (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10498)

```diff
-       [(0, PY.$b)("Pig")]: {
+       [(0, fO.Jb)("Pig")]: {
```

#### 1125. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10501` → after: `L10901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10901) · [Before (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10501)

```diff
-       [(0, PY.$b)("Horse")]: {
+       [(0, fO.Jb)("Horse")]: {
```

#### 1126. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10504` → after: `L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10904) · [Before (L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10504)

```diff
-       [(0, PY.$b)("Camel")]: {
+       [(0, fO.Jb)("Camel")]: {
```

#### 1127. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10507` → after: `L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10907) · [Before (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10507)

```diff
-       [(0, PY.$b)("Wolf")]: {
+       [(0, fO.Jb)("Wolf")]: {
```

#### 1128. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10510` → after: `L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10910) · [Before (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10510)

```diff
-       [(0, PY.$b)("Deer")]: {
+       [(0, fO.Jb)("Deer")]: {
```

#### 1129. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10513` → after: `L10913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10913) · [Before (L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10513)

```diff
-       [(0, PY.$b)("Wildcat")]: {
+       [(0, fO.Jb)("Wildcat")]: {
```

#### 1130. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10550` → after: `L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10950) · [Before (L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10550)

```diff
-       return Object.fromEntries(hY.t.map((YY => [(0, PY.dc)(YY), WY(YY, [`Mob ${YY} Spawn Egg`])])))
+       return Object.fromEntries(JO.u.map((OO => [(0, fO.Mb)(OO), TO(OO, [`Mob ${OO} Spawn Egg`])])))
```

#### 1131. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10554` → after: `L10954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10954) · [Before (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10554)

```diff
-       return Object.fromEntries(hY.t.map((YY => [(0, PY.fc)(YY), WY(YY, [`${YY} Mob Spawner Block`])])))
+       return Object.fromEntries(JO.u.map((OO => [(0, fO.Nb)(OO), TO(OO, [`${OO} Mob Spawner Block`])])))
```

#### 1132. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10562-L10573` → after: `L10962-L10973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10962-L10973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10962-L10973) · [Before (L10562-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10562-L10573)

```diff
-         isDisabled: bY ? gY : void 0
-       }
-     }
-     var tY = bY(425),
-       EY = (bY(44509), bY(12582), bY(12541)),
-       UY = bY(912),
-       NY = bY(44094),
-       IY = bY(3848);
-     bY(44516), bY(44493);
-     var sY = bY(44207),
-       nY = (bY(44454), bY(9232), bY(3845));
-     new Map(Object.entries(nY.d).map((YY => {
+         isDisabled: EO ? jO : void 0
+       }
+     }
+     var uO = EO(393),
+       qO = (EO(44168), EO(12325), EO(12305)),
+       xO = EO(809),
+       NO = EO(43790),
+       IO = EO(3784);
+     EO(44180), EO(44154);
+     var YO = EO(43901),
+       XO = (EO(44121), EO(8955), EO(3778));
+     new Map(Object.entries(XO.e).map((OO => {
```

#### 1133. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10583` → after: `L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10983) · [Before (L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10583)

```diff
-       } = bY, pY = (null !== BY && void 0 !== BY ? BY : []).map((YY => {
+       } = EO, QO = (null !== dO && void 0 !== dO ? dO : []).map((OO => {
```

#### 1134. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10591` → after: `L10991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10991) · [Before (L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10591)

```diff
-         food: new Set([...null !== HY && void 0 !== HY ? HY : [], ...null !== vY && void 0 !== vY ? vY : [], ...null !== qY && void 0 !== qY ? qY : [], ...pY]),
+         food: new Set([...null !== LO && void 0 !== LO ? LO : [], ...null !== zO && void 0 !== zO ? zO : [], ...null !== nO && void 0 !== nO ? nO : [], ...QO]),
```

#### 1135. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10593` → after: `L10993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10993) · [Before (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10593)

```diff
-         saddle: VY ? null !== yY && void 0 !== yY ? yY : "Saddle" : null
+         saddle: BO ? null !== HO && void 0 !== HO ? HO : "Saddle" : null
```

#### 1136. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10596-L10597` → after: `L10996-L10997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10996-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10996-L10997) · [Before (L10596-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10596-L10597)

```diff
-     var MY = bY(37820),
-       aY = (bY(12515), bY(1393), bY(44524)),
+     var aO = EO(37505),
+       CO = (EO(12277), EO(1235), EO(44187)),
```

#### 1137. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10599-L10600` → after: `L10999-L11000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10999-L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L10999-L11000) · [Before (L10599-L10600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10599-L10600)

```diff
-     bY(44534), bY(44536);
-     bY(44536), bY(44534), bY(44542), bY(44546), bY(44612), bY(44621);
+     EO(44199), EO(44206);
+     EO(44206), EO(44199), EO(44212), EO(44218), EO(44283), EO(44287);
```

#### 1138. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10603` → after: `L11003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11003) · [Before (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10603)

```diff
-     var RY = bY(42321);
+     var WO = EO(41956);
```

#### 1139. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10607` → after: `L11007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11007) · [Before (L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10607)

```diff
-           vY = (0, PY.Fb)(bY),
+           zO = (0, fO.nb)(EO),
```

#### 1140. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10614` → after: `L11014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11014) · [Before (L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10614)

```diff
-         const ZY = EY.f[YY].id,
+         const hO = qO.h[OO].id,
```

#### 1141. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10638` → after: `L11038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11038) · [Before (L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10638)

```diff
-         let vY = (0, PY.Fb)(bY);
+         let zO = (0, fO.nb)(EO);
```

#### 1142. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10640` → after: `L11040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11040) · [Before (L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10640)

```diff
-         const qY = (0, PY.Kb)(vY);
+         const nO = (0, fO.ub)(zO);
```

#### 1143. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10649` → after: `L11049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11049) · [Before (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10649)

```diff
-         const pY = EY.f[YY].id,
+         const QO = qO.h[OO].id,
```

#### 1144. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10651` → after: `L11051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11051) · [Before (L10651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10651)

```diff
-           fY = EY.f[`Maple Ladder${ZY}`].id,
+           VO = qO.h[`Maple Ladder${hO}`].id,
```

#### 1145. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10676` → after: `L11076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11076) · [Before (L10676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10676)

```diff
-               vY = EY.f[YY].id;
+               zO = qO.h[OO].id;
```

#### 1146. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10697-L10698` → after: `L11097-L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11097-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11097-L11098) · [Before (L10697-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10697-L10698)

```diff
-         ...PY.Pc.reduce(((YY, QY) => (YY[`${QY} Popup Tower`] = {
-           block: `${QY} Wool`,
+         ...fO.vc.reduce(((OO, yO) => (OO[`${yO} Popup Tower`] = {
+           block: `${yO} Wool`,
```

#### 1147. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10713` → after: `L11113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11113) · [Before (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10713)

```diff
-     var QQ = bY(739);
+     var Oy = EO(692);
```

#### 1148. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10716` → after: `L11116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11116) · [Before (L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10716)

```diff
-       const lY = QY => YY.hf.bloxd.getMetaInfo(QY).rootName,
+       const kO = yO => OO.uV.bloxd.getMetaInfo(yO).rootName,
```

#### 1149. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10718` → after: `L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11118) · [Before (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10718)

```diff
-       return HY && lY(HY.name) === lY(bY) ? HY : null
+       return LO && kO(LO.name) === kO(EO) ? LO : null
```

#### 1150. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10732` → after: `L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11132) · [Before (L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10732)

```diff
-         return !(!vY || (null !== (HY = vY.amount) && void 0 !== HY ? HY : 1) < QY) && lY.removeItem(YY, QY)
+         return !(!zO || (null !== (LO = zO.amount) && void 0 !== LO ? LO : 1) < yO) && kO.removeItem(OO, yO)
```

#### 1151. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10749` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11149) · [Before (L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10749)

```diff
-       return vY => YY.craftItem(QY, vY.playerInventory, bY, lY, HY).hB === HY
+       return zO => OO.craftItem(yO, zO.playerInventory, EO, kO, LO).Pd === LO
```

#### 1152. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10754` → after: `L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11154) · [Before (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10754)

```diff
-         return null !== vY && bY <= (null !== (HY = vY.amount) && void 0 !== HY ? HY : 0) && YY.salvageItem(lY.playerInventory, QY, vY.name, bY)
+         return null !== zO && EO <= (null !== (LO = zO.amount) && void 0 !== LO ? LO : 0) && OO.salvageItem(kO.playerInventory, yO, zO.name, EO)
```

#### 1153. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10769` → after: `L11169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11169) · [Before (L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10769)

```diff
-         return !!vY && (HY.playerInventory.setItemSlot(YY, bY, 1, null !== lY && void 0 !== lY ? lY : vY.attributes), !0)
+         return !!zO && (LO.playerInventory.setItemSlot(OO, EO, 1, null !== kO && void 0 !== kO ? kO : zO.attributes), !0)
```

#### 1154. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10775` → after: `L11175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11175) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10775)

```diff
-         return (null === qY || void 0 === qY ? void 0 : qY.name) === QY && (1 === qY.amount || null === qY.amount ? (vY.setItemSlot(YY, bY, 1, {}), !0) : !(null === lY || lY < 0 || lY >= QQ.p || null !== vY.getItemAtIdx(lY)) && (vY.setItemSlot(YY, QY, qY.amount - 1, {}), vY.setIt … [truncated]
+         return (null === nO || void 0 === nO ? void 0 : nO.name) === yO && (1 === nO.amount || null === nO.amount ? (zO.setItemSlot(OO, EO, 1, {}), !0) : !(null === kO || kO < 0 || kO >= Oy.m || null !== zO.getItemAtIdx(kO)) && (zO.setItemSlot(OO, yO, nO.amount - 1, {}), zO.setIt … [truncated]
```

#### 1155. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10778` → after: `L11178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11178) · [Before (L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10778)

```diff
-       return lY => !!bQ(lY, QY, bY) && (lY.hf.bloxd.removeEatenItem(YY, lY.playerInventory, QY), !0)
+       return kO => !!yy(kO, yO, EO) && (kO.uV.bloxd.removeEatenItem(OO, kO.playerInventory, yO), !0)
```

#### 1156. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10788` → after: `L11188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11188) · [Before (L10788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10788)

```diff
-         VY().copy(vQ, YY.kF), vQ[1] = 0, VY().set(YY.ZvY, 0, 0, 0), VY().set(YY.fvY, 0, 0, 0), VY().copy(YY.kF, vQ)
+         BO().copy(Ly, OO.Lb), Ly[1] = 0, BO().set(OO.nzO, 0, 0, 0), BO().set(OO.dzO, 0, 0, 0), BO().copy(OO.Lb, Ly)
```

#### 1157. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10798-L10801` → after: `L11198-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11198-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11198-L11201) · [Before (L10798-L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10798-L10801)

```diff
-           const vY = (0, fY.c)(),
-             qY = lY.Xw.PD(lY.pM);
-           if (!vY.posSatisfiesModifyConstraints(lY.pM, ...qY)) return !1;
-           const BY = null !== (HY = lY.EBY) && void 0 !== HY ? HY : lY.camera.CHY(),
+           const zO = (0, VO.e)(),
+             nO = kO.WG.oR(kO.Nx);
+           if (!zO.posSatisfiesModifyConstraints(kO.Nx, ...nO)) return !1;
+           const dO = null !== (LO = kO.XdO) && void 0 !== LO ? LO : kO.camera.HLO(),
```

#### 1158. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10804` → after: `L11204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11204) · [Before (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10804)

```diff
-           const pY = vY.getItemStat(lY.pM, YY, "bridgeLength"),
+           const QO = zO.getItemStat(kO.Nx, OO, "bridgeLength"),
```

#### 1159. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10810-L10811` → after: `L11210-L11211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11210-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11210-L11211) · [Before (L10810-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10810-L10811)

```diff
-             of oY) vY.kZ(YY[0], YY[1], YY[2], EY.f[QY].id);
-           const FY = vY.MBY(lY.pM).getSelectedSlotIndex(),
+             of gO) zO.HV(OO[0], OO[1], OO[2], qO.h[yO].id);
+           const wO = zO.AdO(kO.Nx).getSelectedSlotIndex(),
```

#### 1160. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10813-L10817` → after: `L11213-L11217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11213-L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11213-L11217) · [Before (L10813-L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10813-L10817)

```diff
-           return (0, ZY.sendColyMessage)(CY.ib, {
-             Tq: yY,
-             Rq: QY,
-             bq: BY,
-             Fq: xY
+           return (0, hO.sendColyMessage)(tO.hb, {
+             Bd: HO,
+             Hd: yO,
+             Hn: dO,
+             cn: bO
```

#### 1161. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10822-L10824` → after: `L11222-L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11222-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11222-L11224) · [Before (L10822-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10822-L10824)

```diff
-     bY(44500), bY(41974), bY(12690);
-     var BQ = bY(5453),
-       VQ = bY(44460),
+     EO(44158), EO(41631), EO(12431);
+     var ny = EO(5324),
+       dy = EO(44125),
```

#### 1162. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10917` → after: `L11317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11317) · [Before (L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10917)

```diff
-     const fQ = new(bY(40861).d)(new URL(bY.p + bY.u(63), bY.b), {
+     const hy = new(EO(40500).b)(new URL(EO.p + EO.u(63), EO.b), {
```

#### 1163. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10983` → after: `L11383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11383) · [Before (L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L10983)

```diff
-         const lY = Array.isArray(QY) ? QY : null !== (bY = null === QY || void 0 === QY ? void 0 : QY.transfer) && void 0 !== bY ? bY : [];
+         const kO = Array.isArray(yO) ? yO : null !== (EO = null === yO || void 0 === yO ? void 0 : yO.transfer) && void 0 !== EO ? EO : [];
```

#### 1164. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11021` → after: `L11421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11421) · [Before (L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11021)

```diff
-     var oQ = bY(5595);
+     var ty = EO(5478);
```

#### 1165. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11075` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11475) · [Before (L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11075)

```diff
-         const YY = await bY.e(291).then((() => bY(65486)));
+         const OO = await EO.e(291).then((() => EO(65031)));
```

#### 1166. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11085` → after: `L11485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11485) · [Before (L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11085)

```diff
-         YY instanceof ErrorEvent || (0, oQ.e)("The world couldn't load. Refresh the page to keep playing.")
+         OO instanceof ErrorEvent || (0, ty.d)("The world couldn't load. Refresh the page to keep playing.")
```

#### 1167. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11089-L11090` → after: `L11489-L11490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11489-L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11489-L11490) · [Before (L11089-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11089-L11090)

```diff
-     bY(6099);
-     var KQ = bY(16);
+     EO(5967);
+     var by = EO(21);
```

#### 1168. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11093` → after: `L11493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11493) · [Before (L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11093)

```diff
-       YY && (YY.CqY = KQ.d.get("clientEscMenuOptions").chunkFadeIn)
+       OO && (OO.hnO = by.e.get("clientEscMenuOptions").chunkFadeIn)
```

#### 1169. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11095` → after: `L11495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11495) · [Before (L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11095)

```diff
-     rY.n.subscribe("localPlayerTeleported", (YY => {
+     GO.l.subscribe("localPlayerTeleported", (OO => {
```

#### 1170. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11099-L11100` → after: `L11499-L11500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11499-L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11499-L11500) · [Before (L11099-L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11099-L11100)

```diff
-       QY || (0, fY.d)().DZ.tqY(1500)
-     })), rY.n.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+       yO || (0, VO.h)().uh.qnO(1500)
+     })), GO.l.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 1171. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11102` → after: `L11502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11502) · [Before (L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11102)

```diff
-       eQ(null === (YY = (0, fY.d)()) || void 0 === YY ? void 0 : YY.DZ)
+       Dy(null === (OO = (0, VO.h)()) || void 0 === OO ? void 0 : OO.uh)
```

#### 1172. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11105-L11106` → after: `L11505-L11506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11505-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11505-L11506) · [Before (L11105-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11105-L11106)

```diff
-     var AQ = bY(43464),
-       LQ = bY(7289);
+     var Ky = EO(43161),
+       cy = EO(7087);
```

#### 1173. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11110` → after: `L11510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11510) · [Before (L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11110)

```diff
-     var rQ = bY(43461);
+     var Gy = EO(43156);
```

#### 1174. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11113-L11115` → after: `L11513-L11515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11513-L11515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11513-L11515) · [Before (L11113-L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11113-L11115)

```diff
-     var hQ = bY(6108),
-       wQ = (bY(5584), bY(44077)),
-       dQ = bY(44483);
+     var Jy = EO(5975),
+       py = (EO(5461), EO(43778)),
+       my = EO(44145);
```

#### 1175. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11119` → after: `L11519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11519) · [Before (L11119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11119)

```diff
-         this.oVY = null
+         this.KBO = null
```

#### 1176. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11122-L11123` → after: `L11522-L11523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11522-L11523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11522-L11523) · [Before (L11122-L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11122-L11123)

```diff
-         var lY = (0, wQ.i)(YY, QY, bY);
-         this.oVY || (this.oVY = new Map), this.oVY.has(lY) || this.oVY.set(lY, [YY, QY, bY])
+         var kO = (0, py.g)(OO, yO, EO);
+         this.KBO || (this.KBO = new Map), this.KBO.has(kO) || this.KBO.set(kO, [OO, yO, EO])
```

#### 1177. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11126` → after: `L11526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11526) · [Before (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11126)

```diff
-         this.oVY && this.oVY.delete((0, wQ.i)(YY, QY, bY))
+         this.KBO && this.KBO.delete((0, py.g)(OO, yO, EO))
```

#### 1178. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11129` → after: `L11529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11529) · [Before (L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11129)

```diff
-         this.oVY && this.oVY.clear()
+         this.KBO && this.KBO.clear()
```

#### 1179. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11132` → after: `L11532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11532) · [Before (L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11132)

```diff
-         this.oVY && this.oVY.forEach((QY => YY(QY)))
+         this.KBO && this.KBO.forEach((yO => OO(yO)))
```

#### 1180. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11139` → after: `L11539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11539) · [Before (L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11139)

```diff
-       this.hf = YY, this.E1 = !1, this.ybY = 0, this.FVY = [0, 0, 0], this.flY = QY, this.Kf = qY, this.pI = BY, this.i = bY, this.j = lY, this.k = HY, this.size = vY, this.x = bY * vY, this.y = lY * vY, this.z = HY * vY, this.pos = [this.x, this.y, this.z], this.SHY = !1, this.K … [truncated]
+       this.uV = OO, this.YM = !1, this.MyO = 0, this.cBO = [0, 0, 0], this.zkO = yO, this.ZV = nO, this.Yq = dO, this.i = EO, this.j = kO, this.k = LO, this.size = zO, this.x = EO * zO, this.y = kO * zO, this.z = LO * zO, this.pos = [this.x, this.y, this.z], this.CLO = !1, this.G … [truncated]
```

#### 1181. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11141` → after: `L11541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11541) · [Before (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11141)

```diff
-       this.mVY = yQ()(pY, [3, 3, 3]).lo(1, 1, 1), this.mVY.set(0, 0, 0, this), this.PVY = 0, this.rVY = 0, this.jVY = !1, this.hVY = 0, this.wVY = !1, this.dVY = !1, this.gVY = null, this.zVY = new zQ, this.kE = null, this.uVY = !1, this.OVY = !1, this.WVY = !1, WQ(this, yY)
+       this.jBO = By()(QO, [3, 3, 3]).lo(1, 1, 1), this.jBO.set(0, 0, 0, this), this.sBO = 0, this.oBO = 0, this.iBO = !1, this.TBO = 0, this.uBO = !1, this.qBO = !1, this.xBO = null, this.NBO = new sy, this.PJ = null, this.YBO = !1, this.XBO = !1, this.aBO = !1, Ty(this, HO)
```

#### 1182. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11156` → after: `L11556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11556) · [Before (L11156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11156)

```diff
-         for (var bY = QY.lT, lY = 0; lY < bY.length; lY++) {
+         for (var EO = yO.JN, kO = 0; kO < EO.length; kO++) {
```

#### 1183. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11158` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11558) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11158)

```diff
-           tQ(YY, YY.Kf.data[HY], HY >> 10, HY >> 5 & 31, 31 & HY)
+           uy(OO, OO.ZV.data[LO], LO >> 10, LO >> 5 & 31, 31 & LO)
```

#### 1184. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11160` → after: `L11560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11560) · [Before (L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11160)

```diff
-         YY.rF.set(QY.VyY), YY.AVY = QY.mN, YY.LVY = QY.isEmpty, YY.SHY = !YY.LVY
+         OO.pw.set(yO.wHO), OO.pBO = yO.lT, OO.mBO = yO.isEmpty, OO.CLO = !OO.mBO
```

#### 1185. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11163-L11164` → after: `L11563-L11564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11563-L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11563-L11564) · [Before (L11163-L11164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11163-L11164)

```diff
-         for (var bY = YY.Kf, lY = bY.data, HY = bY.shape[0], vY = YY.hf.qZ.RVY, qY = YY.hf.qZ.SVY, BY = YY.hf.qZ.ByY, VY = YY.hf.qZ.TVY, yY = !0, pY = !0, ZY = 0; ZY < HY; ++ZY) {
-           var fY = YY.rF[ZY];
+         for (var EO = OO.ZV, kO = EO.data, LO = EO.shape[0], zO = OO.uV.Rh.kHO, nO = OO.uV.Rh.LHO, dO = OO.uV.Rh.gHO, BO = OO.uV.Rh.EHO, HO = !0, QO = !0, hO = 0; hO < LO; ++hO) {
+           var VO = OO.pw[hO];
```

#### 1186. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11171` → after: `L11571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11571) · [Before (L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11171)

```diff
-             CY !== gQ && (YY.rF[ZY] = CY)
+             tO !== jy && (OO.pw[hO] = tO)
```

#### 1187. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11174` → after: `L11574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11574) · [Before (L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11174)

```diff
-         YY.AVY = yY, YY.LVY = pY, YY.SHY = !YY.LVY
+         OO.pBO = HO, OO.mBO = QO, OO.CLO = !OO.mBO
```

#### 1188. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11179-L11181` → after: `L11579-L11581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11579-L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11579-L11581) · [Before (L11179-L11181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11179-L11181)

```diff
-       YY.hf.qZ.TVY[QY] && (YY.hf.GVY.YyY(YY, QY, bY, lY, HY), YY.KVY = !0);
-       var vY = YY.hf.qZ.SVY[QY];
-       vY && (YY.zVY.add(bY, lY, HY), OQ(YY, vY, "onLoad", bY, lY, HY))
+       OO.uV.Rh.EHO[yO] && (OO.uV.JBO.dHO(OO, yO, EO, kO, LO), OO.GBO = !0);
+       var zO = OO.uV.Rh.LHO[yO];
+       zO && (OO.NBO.add(EO, kO, LO), ly(OO, zO, "onLoad", EO, kO, LO))
```

#### 1189. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11185-L11187` → after: `L11585-L11587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11585-L11587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11585-L11587) · [Before (L11185-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11185-L11187)

```diff
-       var bY = YY.Kf,
-         lY = YY.hf.qZ.SVY;
-       YY.zVY.forEach((HY => {
+       var EO = OO.ZV,
+         kO = OO.uV.Rh.LHO;
+       OO.NBO.forEach((LO => {
```

#### 1190. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11193` → after: `L11593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11593) · [Before (L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11193)

```diff
-     iQ.prototype.tVY = function(YY) {
+     oy.prototype.CBO = function(OO) {
```

#### 1191. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11196-L11203` → after: `L11596-L11603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11596-L11603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11596-L11603) · [Before (L11196-L11203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11196-L11203)

```diff
-       EQ(this, "EVY");
-       var lY = this.LVY;
-       this.hf.GVY.UVY(this), this.hf.eW.UVY(this), this.Kf = YY, this.hf.rZ.OE.NVY(this.i, this.j, this.k, YY), this.ybY++;
-       for (var HY = 0; HY < 3; HY++) this.FVY[HY]++;
-       this.SHY = !1, this.KVY = !1, this.xVY = !0, this.hVY = 0, this.wVY = !1, this.zVY.empty(), this.hf.GVY.DVY(this), this.hf.eW.DVY(this);
-       var vY = !!this.kE;
-       (0, dQ.e)(this), this.dVY = !1, this.gVY = null, this.OVY = !1, this.WVY = !1, this.IVY(), QY !== gQ ? this.rF.fill(QY) : this.rF.fill(gQ), WQ(this, bY), this.hf.eW.sVY(this, lY), vY && this.hf.eW.nVY(this)
-     }, iQ.prototype.IVY = function() {
+       qy(this, "PBO");
+       var kO = this.mBO;
+       this.uV.JBO.rBO(this), this.uV.uZ.rBO(this), this.ZV = OO, this.uV.Xh.iJ.WBO(this.i, this.j, this.k, OO), this.MyO++;
+       for (var LO = 0; LO < 3; LO++) this.cBO[LO]++;
+       this.CLO = !1, this.GBO = !1, this.fBO = !0, this.TBO = 0, this.uBO = !1, this.NBO.empty(), this.uV.JBO.vBO(this), this.uV.uZ.vBO(this);
+       var zO = !!this.PJ;
+       (0, my.d)(this), this.qBO = !1, this.xBO = null, this.XBO = !1, this.aBO = !1, this.ABO(), yO !== jy ? this.pw.fill(yO) : this.pw.fill(jy), Ty(this, EO), this.uV.uZ.eBO(this, kO), zO && this.uV.uZ.SBO(this)
+     }, oy.prototype.ABO = function() {
```

#### 1192. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11209` → after: `L11609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11609) · [Before (L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11209)

```diff
-               var HY = this.mVY.get(QY, bY, lY);
+               var LO = this.jBO.get(yO, EO, kO);
```

#### 1193. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11211-L11212` → after: `L11611-L11612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11611-L11612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11611-L11612) · [Before (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11211-L11212)

```diff
-                 var vY = HY.OVY;
-                 HY.OVY = !1, YY && vY && HY.rVY > 0 && (HY.SHY = !0, this.hf.rZ.MVY(HY))
+                 var zO = LO.XBO;
+                 LO.XBO = !1, OO && zO && LO.oBO > 0 && (LO.CLO = !0, this.uV.Xh.MBO(LO))
```

#### 1194. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11216-L11218` → after: `L11616-L11618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11616-L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11616-L11618) · [Before (L11216-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11216-L11218)

```diff
-       return this.Kf.get(YY, QY, bY)
-     }, iQ.prototype.aVY = function(YY, QY, bY) {
-       return this.hf.qZ.VF[this.Kf.get(YY, QY, bY)]
+       return this.ZV.get(OO, yO, EO)
+     }, oy.prototype.OHO = function(OO, yO, EO) {
+       return this.uV.Rh.Hw[this.ZV.get(OO, yO, EO)]
```

#### 1195. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11220` → after: `L11620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11620) · [Before (L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11220)

```diff
-       var HY = this.Kf.get(YY, QY, bY);
+       var LO = this.ZV.get(OO, yO, EO);
```

#### 1196. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11222-L11227` → after: `L11622-L11627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11622-L11627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11622-L11627) · [Before (L11222-L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11222-L11227)

```diff
-       this.OVY = !1, this.Kf.set(YY, QY, bY, lY), this.ybY++;
-       var vY = this.hf.qZ.VF,
-         qY = this.hf.qZ.TVY,
-         BY = this.hf.qZ.RVY,
-         VY = this.hf.qZ.SVY;
-       BY[lY] || (this.AVY = !1), 0 !== lY && this.LVY && (this.LVY = !1, this.hf.eW.sVY(this, !0)), this.rF[QY] !== lY && (this.rF[QY] = gQ);
+       this.XBO = !1, this.ZV.set(OO, yO, EO, kO), this.MyO++;
+       var zO = this.uV.Rh.Hw,
+         nO = this.uV.Rh.EHO,
+         dO = this.uV.Rh.kHO,
+         BO = this.uV.Rh.LHO;
+       dO[kO] || (this.pBO = !1), 0 !== kO && this.mBO && (this.mBO = !1, this.uV.uZ.eBO(this, !0)), this.pw[yO] !== kO && (this.pw[yO] = jy);
```

#### 1197. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11230-L11231` → after: `L11630-L11631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11630-L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11630-L11631) · [Before (L11230-L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11230-L11231)

```diff
-       yY && OQ(this, yY, "JVY", YY, QY, bY), pY ? (OQ(this, pY, "kVY", YY, QY, bY), this.zVY.add(YY, QY, bY)) : this.zVY.remove(YY, QY, bY);
-       var ZY = this.hf.GVY,
+       HO && ly(this, HO, "zHO", OO, yO, EO), QO ? (ly(this, QO, "nHO", OO, yO, EO), this.NBO.add(OO, yO, EO)) : this.NBO.remove(OO, yO, EO);
+       var hO = this.uV.JBO,
```

#### 1198. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11234` → after: `L11634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11634) · [Before (L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11234)

```diff
-       fY && ZY.YyY(this, 0, YY, QY, bY), CY && ZY.YyY(this, lY, YY, QY, bY);
+       VO && hO.dHO(this, 0, OO, yO, EO), tO && hO.dHO(this, kO, OO, yO, EO);
```

#### 1199. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11239-L11244` → after: `L11639-L11644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11639-L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11639-L11644) · [Before (L11239-L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11239-L11244)

```diff
-       (fY || CY) && (this.KVY = !0), (oY || FY || xY || KY) && (this.SHY = !0, this.xVY = !0);
-       const eY = this.SHY || this.KVY;
-       eY && (this.SHY && (this.wVY = !0), this.hf.rZ.MVY(this, !0));
-       var DY = this.hf.qZ.QyY,
-         GY = this.hf.qZ.byY,
-         AY = this.hf.qZ.lyY,
+       (VO || tO) && (this.GBO = !0), (gO || wO || bO || DO) && (this.CLO = !0, this.fBO = !0);
+       const UO = this.CLO || this.GBO;
+       UO && (this.CLO && (this.uBO = !0), this.uV.Xh.MBO(this, !0));
+       var RO = this.uV.Rh.BHO,
+         KO = this.uV.Rh.HHO,
+         cO = this.uV.Rh.QHO,
```

#### 1200. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11259` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11659) · [Before (L11259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11259)

```diff
-         YY === jY && this.FVY[0]++, QY === jY && this.FVY[1]++, bY === jY && this.FVY[2]++
+         OO === vO && this.cBO[0]++, yO === vO && this.cBO[1]++, EO === vO && this.cBO[2]++
```

#### 1201. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11266-L11271` → after: `L11666-L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11666-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11666-L11671) · [Before (L11266-L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11266-L11271)

```diff
-                 var WY = this.mVY.get(iY, uY, OY);
-                 WY && (PY && (WY.OVY = !1), rY && (WY.SHY = !0, WY.xVY = !0, WY.wVY = !0, this.hf.rZ.MVY(WY, !0)))
-               }(LY || mY) && (this.hf.DZ.wW ? (this.SHY = !0, this.wVY = !0, eY || this.hf.rZ.MVY(this, !0)) : this.dVY = !1)
-     }, iQ.prototype.HyY = function() {
-       this.SHY && (this.hf.eW.vyY(this) && (this.rVY++, this.SHY = !1, this.xVY = !1, this.hVY || (this.wVY = !1), this.hf.eW.sVY(this)));
-       this.KVY && (this.hf.GVY.qyY(), this.KVY = !1)
+                 var uO = this.jBO.get(iO, lO, TO);
+                 uO && (GO && (uO.XBO = !1), ZO && (uO.CLO = !0, uO.fBO = !0, uO.uBO = !0, this.uV.Xh.MBO(uO, !0)))
+               }(FO || fO) && (this.uV.uh.HJ ? (this.CLO = !0, this.uBO = !0, UO || this.uV.Xh.MBO(this, !0)) : this.qBO = !1)
+     }, oy.prototype.hHO = function() {
+       this.CLO && (this.uV.uZ.VHO(this) && (this.oBO++, this.CLO = !1, this.fBO = !1, this.TBO || (this.uBO = !1), this.uV.uZ.eBO(this)));
+       this.GBO && (this.uV.JBO.tHO(), this.GBO = !1)
```

#### 1202. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11273` → after: `L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11673) · [Before (L11273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11273)

```diff
-       EQ(this, "EVY"), this.zVY.empty(), this.hf.GVY.UVY(this), this.hf.eW.UVY(this), this.Kf.data = null, this.Kf = null, this.mVY.data = null, this.mVY = null, (0, dQ.e)(this), this.E1 = !0
+       qy(this, "PBO"), this.NBO.empty(), this.uV.JBO.rBO(this), this.uV.uZ.rBO(this), this.ZV.data = null, this.ZV = null, this.jBO.data = null, this.jBO = null, (0, my.d)(this), this.YM = !0
```

#### 1203. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11275-L11278` → after: `L11675-L11678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11675-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11675-L11678) · [Before (L11275-L11278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11275-L11278)

```diff
-     var UQ = bY(1644);
-     const NQ = UY.f.ZZ,
-       IQ = (0, EY.h)("Air"),
-       sQ = (0, EY.h)("Grass Block");
+     var xy = EO(1484);
+     const Ny = xO.i.Zh,
+       Iy = (0, qO.j)("Air"),
+       Yy = (0, qO.j)("Grass Block");
```

#### 1204. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11281` → after: `L11681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/121.js#L11681) · [Before (L11281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/121.js#L11281)

```diff
-       return `${YY}|${QY}|${bY}`
+       return `${OO}|${yO}|${EO}`
```
