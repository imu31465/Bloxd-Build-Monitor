# Changed — Bundle Modifications Report (Part 076 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `76 / 93` (**428** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 075](part-075.md) · [Part 077 →](part-077.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1458 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10596` → after: `L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10653) · [Before (L10596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10596)

```diff
-                       return "string" !== typeof ZZ ? null : null !== (fZ = null === (QZ = IC.exec(ZZ)) || void 0 === QZ || null === (aZ = QZ.groups) || void 0 === aZ ? void 0 : aZ.base64) && void 0 !== fZ ? fZ : null
+                       return "string" !== typeof hh ? null : null !== (bh = null === (Bh = tW.exec(hh)) || void 0 === Bh || null === (xh = Bh.groups) || void 0 === xh ? void 0 : xh.base64) && void 0 !== bh ? bh : null
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10600` → after: `L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10657) · [Before (L10600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10600)

```diff
-                 }(aZ) || (QZ(`Ignoring texture pack skybox ${fZ}, whose faces are not all data URLs`, null), !1)
+                 }(xh) || (Bh(`Ignoring texture pack skybox ${bh}, whose faces are not all data URLs`, null), !1)
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10613` → after: `L10670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10670) · [Before (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10613)

```diff
-         this.host = ZZ, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Jv = !1, this.wait = null !== (fZ = ZZ.wait) && void 0 !== fZ ? fZ : (ZZ, fZ) => {
+         this.host = hh, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UH = !1, this.wait = null !== (bh = hh.wait) && void 0 !== bh ? bh : (hh, bh) => {
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10616-L10617` → after: `L10673-L10674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10673-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10673-L10674) · [Before (L10616-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10616-L10617)

```diff
-           loadImage: null !== (QZ = ZZ.loadImage) && void 0 !== QZ ? QZ : TI,
-           jT: null !== (aZ = ZZ.jT) && void 0 !== aZ ? aZ : LI.G,
+           loadImage: null !== (Bh = hh.loadImage) && void 0 !== Bh ? Bh : Ao,
+           f6: null !== (xh = hh.f6) && void 0 !== xh ? xh : So.D,
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10625` → after: `L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10682) · [Before (L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10625)

```diff
-             ZZ.warn(`sky image set ${fZ} (${QZ}) didn't load: the last sky stays`, aZ)
+             hh.warn(`sky image set ${bh} (${Bh}) didn't load: the last sky stays`, xh)
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10631` → after: `L10688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10688) · [Before (L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10631)

```diff
-         this.wait(eI.d, (() => {
+         this.wait(ao.b, (() => {
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10634` → after: `L10691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10691) · [Before (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10634)

```diff
-           this.write(null !== ZZ && void 0 !== ZZ ? ZZ : {})
+           this.write(null !== hh && void 0 !== hh ? hh : {})
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10647` → after: `L10704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10704) · [Before (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10647)

```diff
-         this.Jv = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.UH = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10650` → after: `L10707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10707) · [Before (L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10650)

```diff
-         if (this.Jv) return;
+         if (this.UH) return;
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10666` → after: `L10723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10723) · [Before (L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10666)

```diff
-     var CC = QZ(3959);
+     var fW = Bh(4584);
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10677` → after: `L10734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10734) · [Before (L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10677)

```diff
-       return 1e3 / (vC(ZZ) ? ZZ : 60)
+       return 1e3 / (KW(hh) ? hh : 60)
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10717` → after: `L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10774) · [Before (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10717)

```diff
-       if (GZ && QZ > 60 && KC(fZ, 60)) return null === sZ ? qC.unclear : qC[null !== (yZ = zC(sZ, pZ)) && void 0 !== yZ ? yZ : hC(sZ, pZ)];
+       if (kh && Bh > 60 && XW(bh, 60)) return null === Vh ? wW.unclear : wW[null !== (vh = lW(Vh, Oh)) && void 0 !== vh ? vh : CW(Vh, Oh)];
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10721` → after: `L10778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10778) · [Before (L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10721)

```diff
-       const NZ = GZ ? null : null !== QZ && void 0 !== QZ ? QZ : aZ;
+       const Rh = kh ? null : null !== Bh && void 0 !== Bh ? Bh : xh;
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10724-L10725` → after: `L10781-L10782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10781-L10782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10781-L10782) · [Before (L10724-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10724-L10725)

```diff
-     var nC = QZ(1621),
-       JC = QZ(1678);
+     var YW = Bh(1600),
+       QW = Bh(1668);
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10747` → after: `L10804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10804) · [Before (L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10747)

```diff
-           (0, nC.logClientMeasurement)(JC.d, fZ, QZ)
+           (0, YW.logClientMeasurement)(QW.c, bh, Bh)
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10776` → after: `L10833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10833) · [Before (L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10776)

```diff
-           return sZ < 5e3 ? cC : {
+           return Vh < 5e3 ? LW : {
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10791` → after: `L10848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10848) · [Before (L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10791)

```diff
-         const ZZ = "inGame" === Oa.e.get("gameState");
+         const hh = "inGame" === Gx.d.get("gameState");
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10805` → after: `L10862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10862) · [Before (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10805)

```diff
-     var AC = QZ(2437);
+     var dW = Bh(2477);
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10819-L10820` → after: `L10876-L10877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10876-L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10876-L10877) · [Before (L10819-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10819-L10820)

```diff
-             return AC.b.indexOf(ZZ[ZZ.length - 1]) % 4 === 0
-           }(ZZ) && !(0, er.g)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+             return dW.d.indexOf(hh[hh.length - 1]) % 4 === 0
+           }(hh) && !(0, pZ.e)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10915` → after: `L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10972) · [Before (L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10915)

```diff
-         aZ = QZ.length >= 20 ? QZ : ZZ;
+         xh = Bh.length >= 20 ? Bh : hh;
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10992` → after: `L11049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11049) · [Before (L10992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10992)

```diff
-     var EC = QZ(1230);
+     var sW = Bh(1189);
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11016` → after: `L11073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11073) · [Before (L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11016)

```diff
-         this.gpuSource = ZZ, this.longAnimationFrameTracker.start(fZ), this.followVisit((0, EC.peekVisitSessionId)()), this.stopFollowingVisits = (0, EC.onVisitStarted)((ZZ => {
+         this.gpuSource = hh, this.longAnimationFrameTracker.start(bh), this.followVisit((0, sW.B)()), this.stopFollowingVisits = (0, sW.y)((hh => {
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11071-L11072` → after: `L11128-L11129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11128-L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11128-L11129) · [Before (L11071-L11072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11071-L11072)

```diff
-             gpuPassMs: null !== (aZ = null === gZ || void 0 === gZ ? void 0 : gZ.passMs) && void 0 !== aZ ? aZ : null,
-             gpuSubmitToDoneMs: null !== (sZ = null === gZ || void 0 === gZ ? void 0 : gZ.submitToDoneMs) && void 0 !== sZ ? sZ : null
+             gpuPassMs: null !== (xh = null === nh || void 0 === nh ? void 0 : nh.passMs) && void 0 !== xh ? xh : null,
+             gpuSubmitToDoneMs: null !== (Vh = null === nh || void 0 === nh ? void 0 : nh.submitToDoneMs) && void 0 !== Vh ? Vh : null
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11092` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11149) · [Before (L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11092)

```diff
-         } = this, pZ = null === QZ ? null : QZ + .5 * (null !== aZ && void 0 !== aZ ? aZ : 0);
+         } = this, Oh = null === Bh ? null : Bh + .5 * (null !== xh && void 0 !== xh ? xh : 0);
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11104` → after: `L11161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11161) · [Before (L11104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11104)

```diff
-       rZ.l.jI("refreshRateChange", ZZ)
+       Zh.i.OW("refreshRateChange", hh)
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11128` → after: `L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11185) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11128)

```diff
-         if (this.limiterTelemetry.onFrameStart(ZZ, -1 !== this.prevRenderTickBeginMs && fZ <= 400 ? fZ : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(hh, -1 !== this.prevRenderTickBeginMs && bh <= 400 ? bh : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11144` → after: `L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11201) · [Before (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11144)

```diff
-         this.isSampling() && this.limiterTelemetry.zW(ZZ)
+         this.isSampling() && this.limiterTelemetry.ZC(hh)
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11175` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11232) · [Before (L11175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11175)

```diff
-           }(ZZ, GZ ? 1e3 / sZ : aZ) >= .9 ? sZ : QZ
+           }(hh, kh ? 1e3 / Vh : xh) >= .9 ? Vh : Bh
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11185` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11242) · [Before (L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11185)

```diff
-         null !== QZ && this.refreshRateVoteCounts.set(QZ, (null !== (GZ = this.refreshRateVoteCounts.get(QZ)) && void 0 !== GZ ? GZ : 0) + 1);
+         null !== Bh && this.refreshRateVoteCounts.set(Bh, (null !== (kh = this.refreshRateVoteCounts.get(Bh)) && void 0 !== kh ? kh : 0) + 1);
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11193` → after: `L11250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11250) · [Before (L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11193)

```diff
-         const rZ = this.limiterTelemetry.snapshotAndReset(null !== (ZZ = this.latchedRefreshHz) && void 0 !== ZZ ? ZZ : this.provisionalRefreshHz(), QZ);
+         const Zh = this.limiterTelemetry.snapshotAndReset(null !== (hh = this.latchedRefreshHz) && void 0 !== hh ? hh : this.provisionalRefreshHz(), Bh);
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11241-L11242` → after: `L11298-L11299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11298-L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11298-L11299) · [Before (L11241-L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11241-L11242)

```diff
-     var VC = QZ(6195),
-       DC = QZ(6211);
+     var GW = Bh(6239),
+       yW = Bh(6260);
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11245-L11246` → after: `L11302-L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11302-L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11302-L11303) · [Before (L11245-L11246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11245-L11246)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, hr.n)(kp.J, (ZZ => {
-           this.onReply((0, zr.g)(kp.J, ZZ), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, XZ.f)(qO.L, (hh => {
+           this.onReply((0, fZ.c)(qO.L, hh), performance.now())
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11250` → after: `L11307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11307) · [Before (L11250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11250)

```diff
-         null === this.id ? this.id = ZZ : ZZ !== this.id && (this.id = ZZ, this.sentMs = document.hidden ? null : fZ, document.hidden || (this.inFlight.push({
+         null === this.id ? this.id = hh : hh !== this.id && (this.id = hh, this.sentMs = document.hidden ? null : bh, document.hidden || (this.inFlight.push({
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11260` → after: `L11317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11317) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11260)

```diff
-         if ("number" === typeof ZZ && ZZ > (null !== (QZ = null === (aZ = this.answered) || void 0 === aZ ? void 0 : aZ.id) && void 0 !== QZ ? QZ : 0)) {
+         if ("number" === typeof hh && hh > (null !== (Bh = null === (xh = this.answered) || void 0 === xh ? void 0 : xh.id) && void 0 !== Bh ? Bh : 0)) {
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11277` → after: `L11334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11334) · [Before (L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11277)

```diff
-         ZZ === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(fZ - this.sentMs), (0, Cp.l)(this.roundTripMs, fZ), this.sentMs = null)
+         hh === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(bh - this.sentMs), (0, WO.o)(this.roundTripMs, bh), this.sentMs = null)
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11290` → after: `L11347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11347) · [Before (L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11290)

```diff
-     var OC = QZ(39722);
+     var rW = Bh(39651);
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11300` → after: `L11357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11357) · [Before (L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11300)

```diff
-         return this.sampled = ZZ, this.timed = fZ, this.frameUs = QZ, this.primed = !0, !(!yZ || sZ > OC.g || GZ > OC.g) && (aZ && pZ <= GZ * OC.e && (this.windowTimed += GZ, this.windowUs += pZ), aZ && sZ > 0)
+         return this.sampled = hh, this.timed = bh, this.frameUs = Bh, this.primed = !0, !(!vh || Vh > rW.j || kh > rW.j) && (xh && Oh <= kh * rW.h && (this.windowTimed += kh, this.windowUs += Oh), xh && Vh > 0)
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11353` → after: `L11410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11410) · [Before (L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11353)

```diff
-           fZ = ZZ >= 60 ? this.held / ZZ : null;
+           bh = hh >= 60 ? this.held / hh : null;
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11362-L11364` → after: `L11419-L11421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11419-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11419-L11421) · [Before (L11362-L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11362-L11364)

```diff
-         const aZ = ZZ.headerWord(Np.fb.Pacing),
-           sZ = ZZ.headerWord(Np.fb.PacingLagUs),
-           GZ = (aZ >>> Np.wb.LagsShift) - (this.word >>> Np.wb.LagsShift) & Np.wb.CountMask,
+         const xh = hh.headerWord(RO.Z.Pacing),
+           Vh = hh.headerWord(RO.Z.PacingLagUs),
+           kh = (xh >>> RO.tb.LagsShift) - (this.word >>> RO.tb.LagsShift) & RO.tb.CountMask,
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11373` → after: `L11430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11430) · [Before (L11373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11373)

```diff
-         return 0 !== (this.word & Np.wb.Defaulted)
+         return 0 !== (this.word & RO.tb.Defaulted)
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11385` → after: `L11442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11442) · [Before (L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11385)

```diff
-     var xC = QZ(54694);
+     var hT = Bh(54815);
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11397` → after: `L11454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11454) · [Before (L11397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11397)

```diff
-           ZC: 0,
+           ZW: 0,
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11402` → after: `L11459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11459) · [Before (L11402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11402)

```diff
-           ZC: 0,
+           ZW: 0,
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11414-L11415` → after: `L11471-L11472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11471-L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11471-L11472) · [Before (L11414-L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11414-L11415)

```diff
-           yZ = (0, xC.b)(QZ.ZC, aZ.ZC),
-           rZ = (0, xC.b)(QZ.replaced, aZ.replaced),
+           vh = (0, hT.c)(Bh.ZW, xh.ZW),
+           Zh = (0, hT.c)(Bh.replaced, xh.replaced),
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11418-L11419` → after: `L11475-L11476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11475-L11476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11475-L11476) · [Before (L11418-L11419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11418-L11419)

```diff
-           busyness: Math.min(1, (0, xC.b)(QZ.workerMs, aZ.workerMs) / sZ),
-           tasksPerMin: pZ((0, xC.b)(QZ.results, aZ.results)),
+           busyness: Math.min(1, (0, hT.c)(Bh.workerMs, xh.workerMs) / Vh),
+           tasksPerMin: Oh((0, hT.c)(Bh.results, xh.results)),
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11425` → after: `L11482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11482) · [Before (L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11425)

```diff
-     var BC = QZ(44679);
+     var xT = Bh(44616);
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11429` → after: `L11486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11486) · [Before (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11429)

```diff
-         this.tracker = ZZ, this.stalled = fZ, this.lastBlockingLinkRead = QZ, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new BC.d
+         this.tracker = hh, this.stalled = bh, this.lastBlockingLinkRead = Bh, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new xT.c
```

#### 1174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11469-L11473` → after: `L11526-L11530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11526-L11530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11526-L11530) · [Before (L11469-L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11469-L11473)

```diff
-     var fK = QZ(54703),
-       QK = QZ(904),
-       aK = QZ(1940),
-       sK = QZ(44873),
-       GK = QZ(44621);
+     var kT = Bh(54817),
+       OT = Bh(886),
+       vT = Bh(1952),
+       ZT = Bh(44810),
+       RT = Bh(44557);
```

#### 1175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11477` → after: `L11534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11534) · [Before (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11477)

```diff
-         this.ms = 0, this.long = 0, this.stalls = 0
+         this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
```

#### 1176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11480` → after: `L11537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11537) · [Before (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11480)

```diff
-         this.ms += ZZ, ZZ > QK.eb && this.long++, ZZ >= QK.gb && this.stalls++
+         this.ms += hh, this.frames++, hh > OT.gb && this.long++, hh >= OT.kb && this.stalls++
```

#### 1177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11486` → after: `L11543-L11548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11543-L11548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11543-L11548) · [Before (L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11486)

```diff
-         this.isLongEnough && fZ((0, QK.Fc)(ZZ, this.long, this.stalls), this.ms)
+         this.isLongEnough && bh((0, OT.Mc)(hh, {
+           ms: this.ms,
+           frames: this.frames,
+           longFrames: this.long,
+           stalls: this.stalls
+         }), this.ms)
```

#### 1178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11489` → after: `L11551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11551) · [Before (L11489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11489)

```diff
-         this.ms += ZZ.ms, this.long += ZZ.long, this.stalls += ZZ.stalls, ZZ.reset()
+         this.ms += hh.ms, this.frames += hh.frames, this.long += hh.long, this.stalls += hh.stalls, hh.reset()
```

#### 1179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11492` → after: `L11554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11554) · [Before (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11492)

```diff
-         this.ms = 0, this.long = 0, this.stalls = 0
+         this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
```

#### 1180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11556` → after: `L11618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11618) · [Before (L11556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11556)

```diff
-         fZ && this.firstStartMs < 0 && (this.firstStartMs = ZZ), fZ && this.lastStartMs >= 0 && this.count(this.lastStartMs, ZZ), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = fZ ? ZZ : -1
+         bh && this.firstStartMs < 0 && (this.firstStartMs = hh), bh && this.lastStartMs >= 0 && this.count(this.lastStartMs, hh), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = bh ? hh : -1
```

#### 1181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11606` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11668) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11606)

```diff
-             aZ ??= (0, aK.b)(), QZ[fZ](ZZ.frameNowMs())
+             xh ??= (0, vT.c)(), Bh[bh](hh.frameNowMs())
```

#### 1182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11608` → after: `L11670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11670) · [Before (L11608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11608)

```diff
-           pZ = (0, PZ.u)((() => {
+           Oh = (0, sh.o)((() => {
```

#### 1183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11611-L11613` → after: `L11673-L11675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11673-L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11673-L11675) · [Before (L11611-L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11611-L11613)

```diff
-           yZ = (0, hr.n)(Np.Nc.PlayerKilled, (ZZ => {
-             const fZ = (0, zr.i)(ZZ);
-             (0, zr.d)(fZ) && (0, sK.c)(fZ.killerEId) && GZ("killed")
+           vh = (0, XZ.f)(RO.Mc.PlayerKilled, (hh => {
+             const bh = (0, fZ.f)(hh);
+             (0, fZ.b)(bh) && (0, ZT.c)(bh.killerEId) && kh("killed")
```

#### 1184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11615-L11617` → after: `L11677-L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11677-L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11677-L11679) · [Before (L11615-L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11615-L11617)

```diff
-           rZ = (0, hr.n)(Np.Nc.CustomKillfeed, (ZZ => {
-             const fZ = (0, zr.i)(ZZ);
-             if ((0, zr.d)(fZ) && (0, zr.d)(fZ.victim) && (0, zr.d)(fZ.killer)) {
+           Zh = (0, XZ.f)(RO.Mc.CustomKillfeed, (hh => {
+             const bh = (0, fZ.f)(hh);
+             if ((0, fZ.b)(bh) && (0, fZ.b)(bh.victim) && (0, fZ.b)(bh.killer)) {
```

#### 1185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11625` → after: `L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11687) · [Before (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11625)

```diff
-           NZ = GK.d.events.localPlayerAliveSet.watch((fZ => {
+           Rh = RT.e.events.localPlayerAliveSet.watch((bh => {
```

#### 1186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11630` → after: `L11692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11692) · [Before (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11630)

```diff
-               null !== sZ && (0, my.R)({
+               null !== Vh && (0, Pv.cb)({
```

#### 1187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11643` → after: `L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11705) · [Before (L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11643)

```diff
-             QZ.drawn(GZ, ZZ.inGame() && !(0, PZ.e)()), QZ.hasFight && null !== aZ && null === sZ && fZ.begun < 8 && (sZ = aZ, fZ.begun++, (0, my.R)({
+             Bh.drawn(kh, hh.inGame() && !(0, sh.e)()), Bh.hasFight && null !== xh && null === Vh && bh.begun < 8 && (Vh = xh, bh.begun++, (0, Pv.cb)({
```

#### 1188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11646` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11708) · [Before (L11646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11646)

```diff
-               value: QK.bb,
+               value: OT.eb,
```

#### 1189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11670` → after: `L11732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11732) · [Before (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11670)

```diff
-           for (; this.steps.length > 0 && (ZZ.timeRemaining() >= 4 || !QZ && fZ) && (this.runStep(), QZ = !0, (0, as.e)()););
+           for (; this.steps.length > 0 && (hh.timeRemaining() >= 4 || !Bh && bh) && (this.runStep(), Bh = !0, (0, VV.e)()););
```

#### 1190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11700` → after: `L11762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11762) · [Before (L11700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11700)

```diff
-             QZ = (0, as.i)((fZ => {
+             Bh = (0, VV.h)((bh => {
```

#### 1191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11713-L11717` → after: `L11775-L11779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11775-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11775-L11779) · [Before (L11713-L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11713-L11717)

```diff
-     var uK = QZ(61),
-       qK = QZ(2237),
-       zK = QZ(42852),
-       hK = QZ(1381),
-       oK = QZ(44646);
+     var mT = Bh(47),
+       wT = Bh(2226),
+       lT = Bh(42804),
+       CT = Bh(1342),
+       iT = Bh(44587);
```

#### 1192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11720` → after: `L11782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11782) · [Before (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11720)

```diff
-       let fZ = (0, oK.A)(),
+       let bh = (0, iT.s)(),
```

#### 1193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11722-L11723` → after: `L11784-L11785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11784-L11785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11784-L11785) · [Before (L11722-L11723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11722-L11723)

```diff
-       const aZ = (0, oK.L)(((aZ, sZ) => {
-         fZ = aZ, fZ ? ZZ.opened("open_lock") : ((0, oK.l)() && document.hasFocus() && ZZ.pressed(sZ), null !== QZ && (ZZ.opened(QZ), QZ = null))
+       const xh = (0, iT.C)(((xh, Vh) => {
+         bh = xh, bh ? hh.opened("open_lock") : ((0, iT.f)() && document.hasFocus() && hh.pressed(Vh), null !== Bh && (hh.opened(Bh), Bh = null))
```

#### 1194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11725-L11726` → after: `L11787-L11788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11787-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11787-L11788) · [Before (L11725-L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11725-L11726)

```diff
-       let sZ = Oa.e.get("menuStack");
-       const GZ = rZ.l.subscribe("appManagerUpdated|menuStack", (aZ => {
+       let Vh = Gx.d.get("menuStack");
+       const kh = Zh.i.subscribe("appManagerUpdated|menuStack", (xh => {
```

#### 1195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11728-L11729` → after: `L11790-L11791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11790-L11791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11790-L11791) · [Before (L11728-L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11728-L11729)

```diff
-           const QZ = (0, hK.L)(fZ);
-           return null === QZ || ZZ.includes(QZ) ? null : "dialog" === QZ.kind ? "open_dialog" : "page" === QZ.kind && QZ.page === MQ.s.SHOP ? "open_shop" : "open_menu"
+           const Bh = (0, CT.I)(bh);
+           return null === Bh || hh.includes(Bh) ? null : "dialog" === Bh.kind ? "open_dialog" : "page" === Bh.kind && Bh.page === pB.o.SHOP ? "open_shop" : "open_menu"
```

#### 1196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11731` → after: `L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11793) · [Before (L11731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11731)

```diff
-         sZ = aZ, null !== GZ && (!fZ || (0, oK.A)() ? ZZ.opened(GZ) : QZ = GZ)
+         Vh = xh, null !== kh && (!bh || (0, iT.s)() ? hh.opened(kh) : Bh = kh)
```

#### 1197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11734` → after: `L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11796) · [Before (L11734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11734)

```diff
-         aZ(), rZ.l.unsubscribe(GZ)
+         xh(), Zh.i.unsubscribe(kh)
```

#### 1198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11737-L11738` → after: `L11799-L11800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11799-L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11799-L11800) · [Before (L11737-L11738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11737-L11738)

```diff
-     var JK = QZ(13464),
-       cK = QZ(1241);
+     var QT = Bh(13577),
+       LT = Bh(1197);
```

#### 1199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11748` → after: `L11810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11810) · [Before (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11748)

```diff
-           if ((0, qK.n)(ZZ)) return;
+           if ((0, wT.o)(hh)) return;
```

#### 1200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11805` → after: `L11867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11867) · [Before (L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11805)

```diff
-           GZ = (0, zK.i)((() => {
+           kh = (0, lT.j)((() => {
```

#### 1201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11819` → after: `L11881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11881) · [Before (L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11819)

```diff
-             yZ = (0, cK.c)("pointermove", (ZZ => {
+             vh = (0, LT.d)("pointermove", (hh => {
```

#### 1202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11832` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11894) · [Before (L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11832)

```diff
-           const NZ = rZ.l.subscribe("cameraZoomSet", (QZ => {
+           const Rh = Zh.i.subscribe("cameraZoomSet", (Bh => {
```

#### 1203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11837` → after: `L11899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11899) · [Before (L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11837)

```diff
-           return (0, JK.z)((fZ => {
+           return (0, QT.C)((bh => {
```

#### 1204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11852` → after: `L11914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11914) · [Before (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11852)

```diff
-               }), rZ.l.unsubscribe(NZ), (0, JK.z)(null)
+               }), Zh.i.unsubscribe(Rh), (0, QT.C)(null)
```

#### 1205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11893` → after: `L11955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11955) · [Before (L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11893)

```diff
-           value: `${ZZ.value}:${ZZ.worstVerdict}`
+           value: `${hh.value}:${hh.worstVerdict}`
```

#### 1206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11930` → after: `L11992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11992) · [Before (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11930)

```diff
-         } = this, pZ = Math.max(null !== (aZ = null === (sZ = this.press) || void 0 === sZ ? void 0 : sZ.atMs) && void 0 !== aZ ? aZ : -1 / 0, fZ);
+         } = this, Oh = Math.max(null !== (xh = null === (Vh = this.press) || void 0 === Vh ? void 0 : Vh.atMs) && void 0 !== xh ? xh : -1 / 0, bh);
```

#### 1207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11946` → after: `L12008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12008) · [Before (L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11946)

```diff
-         const QZ = null !== (fZ = this.page.get(ZZ)) && void 0 !== fZ ? fZ : {
+         const Bh = null !== (bh = this.page.get(hh)) && void 0 !== bh ? bh : {
```

#### 1208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11965` → after: `L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12027) · [Before (L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11965)

```diff
-           value: `${ZZ}:${sZ}`,
+           value: `${hh}:${Vh}`,
```

#### 1209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11974-L11977` → after: `L12036-L12039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12036-L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12036-L12039) · [Before (L11974-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11974-L11977)

```diff
-     var MK = QZ(2126),
-       XK = QZ(1018),
-       dK = QZ(8376),
-       EK = QZ(44882);
+     var NT = Bh(2129),
+       gT = Bh(979),
+       FT = Bh(8387),
+       sT = Bh(44824);
```

#### 1210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12029` → after: `L12091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12091) · [Before (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12029)

```diff
-         null !== QZ && ("skipped" === fZ ? QZ.frameSkipped = !0 : (0, dK.b)(fZ) && QZ.coreRenderUs < 0 && (QZ.coreRenderUs = ZZ.headerWord(Np.fb.RenderUs)))
+         null !== Bh && ("skipped" === bh ? Bh.frameSkipped = !0 : (0, FT.d)(bh) && Bh.coreRenderUs < 0 && (Bh.coreRenderUs = hh.headerWord(RO.Z.RenderUs)))
```

#### 1211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12086-L12103` → after: `L12148-L12165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12148-L12165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12148-L12165) · [Before (L12086-L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12086-L12103)

```diff
-     var PK = QZ(39726),
-       UK = QZ(44667);
-     var kK = QZ(6424),
-       VK = QZ(3957),
-       DK = QZ(817),
-       YK = QZ(896),
-       OK = QZ(957),
-       FK = QZ(965),
-       TK = QZ(7288),
-       RK = QZ(7266),
-       mK = QZ(774),
-       lK = QZ(6276),
-       xK = QZ(7751),
-       wK = QZ(42725),
-       jK = QZ(6205),
-       BK = QZ(42544),
- ... (2 more removed lines; see GitHub link above)
+     var DT = Bh(39660),
+       jT = Bh(44604);
+     var eT = Bh(6499),
+       GT = Bh(4579),
+       yT = Bh(805),
+       PT = Bh(879),
+       rT = Bh(925),
+       UT = Bh(933),
+       AT = Bh(7331),
+       MT = Bh(7308),
+       ET = Bh(757),
+       uT = Bh(6311),
+       hH = Bh(7773),
+       bH = Bh(42699),
+       BH = Bh(6256),
+       xH = Bh(42500),
+ ... (2 more added lines; see GitHub link above)
```

#### 1212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12134` → after: `L12196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12196) · [Before (L12134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12134)

```diff
-         this.update = ZZ, this.data = {}, this.fields = (sv ??= (0, VK.g)(), sv), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, TK.c)({
+         this.update = hh, this.data = {}, this.fields = (ZH ??= (0, GT.e)(), ZH), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, AT.c)({
```

#### 1213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12169-L12170` → after: `L12231-L12232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12231-L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12231-L12232) · [Before (L12169-L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12169-L12170)

```diff
-       if ((0, DK.Ob)(ZZ)) nZ = (0, VC.d)(ZZ);
-       else if ((0, VC.h)(ZZ)) nZ = uZ[ZZ];
+       if ((0, yT.Sb)(hh)) wh = (0, GW.b)(hh);
+       else if ((0, GW.j)(hh)) wh = th[hh];
```

#### 1214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12176` → after: `L12238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12238) · [Before (L12176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12176)

```diff
-         case "ky":
+         case "dR":
```

#### 1215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12179-L12180` → after: `L12241-L12242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12241-L12242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12241-L12242) · [Before (L12179-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12179-L12180)

```diff
-         case "Fy":
-           nZ = (0, wI.z)((0, UK.f)().n);
+         case "gR":
+           wh = (0, bW.A)((0, jT.f)().n);
```

#### 1216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12182` → after: `L12244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12244) · [Before (L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12182)

```diff
-         case "Ty":
+         case "FR":
```

#### 1217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12185` → after: `L12247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12247) · [Before (L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12185)

```diff
-         case "Ry":
+         case "sR":
```

#### 1218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12188` → after: `L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12250) · [Before (L12188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12188)

```diff
-         case "my":
+         case "qR":
```

#### 1219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12191` → after: `L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12253) · [Before (L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12191)

```diff
-         case "ly":
+         case "zR":
```

#### 1220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12194` → after: `L12256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12256) · [Before (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12194)

```diff
-         case "xy":
+         case "cR":
```

#### 1221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12197` → after: `L12259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12259) · [Before (L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12197)

```diff
-         case "wy":
+         case "DR":
```

#### 1222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12200` → after: `L12262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12262) · [Before (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12200)

```diff
-         case "jy":
+         case "jR":
```

#### 1223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12203` → after: `L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12265) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12203)

```diff
-         case "By":
+         case "eR":
```

#### 1224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12206` → after: `L12268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12268) · [Before (L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12206)

```diff
-         case "Zr":
+         case "GR":
```

#### 1225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12209` → after: `L12271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12271) · [Before (L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12209)

```diff
-         case "Qr":
+         case "yR":
```

#### 1226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12212` → after: `L12274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12274) · [Before (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12212)

```diff
-         case "ar":
+         case "PR":
```

#### 1227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12215` → after: `L12277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12277) · [Before (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12215)

```diff
-         case "Ir":
+         case "bn":
```

#### 1228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12218` → after: `L12280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12280) · [Before (L12218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12218)

```diff
-         case "Cr":
+         case "Bn":
```

#### 1229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12221` → after: `L12283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12283) · [Before (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12221)

```diff
-         case "sr":
+         case "rR":
```

#### 1230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12224` → after: `L12286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12286) · [Before (L12224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12224)

```diff
-         case "Gr":
+         case "UR":
```

#### 1231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12227` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12289) · [Before (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12227)

```diff
-         case "pr":
+         case "AR":
```

#### 1232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12230` → after: `L12292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12292) · [Before (L12230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12230)

```diff
-         case "yr":
+         case "MR":
```

#### 1233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12233` → after: `L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12295) · [Before (L12233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12233)

```diff
-         case "rr":
+         case "ER":
```

#### 1234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12236` → after: `L12298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12298) · [Before (L12236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12236)

```diff
-         case "Nr":
+         case "uR":
```

#### 1235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12239` → after: `L12301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12301) · [Before (L12239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12239)

```diff
-         case "gr":
+         case "hn":
```

#### 1236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12242` → after: `L12304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12304) · [Before (L12242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12242)

```diff
-         case "Kr":
+         case "xn":
```

#### 1237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12245` → after: `L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12307) · [Before (L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12245)

```diff
-         case "vr":
+         case "Vn":
```

#### 1238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12248` → after: `L12310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12310) · [Before (L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12248)

```diff
-         case "ur":
+         case "kn":
```

#### 1239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12251` → after: `L12313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12313) · [Before (L12251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12251)

```diff
-         case "qr":
+         case "vn":
```

#### 1240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12254` → after: `L12316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12316) · [Before (L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12254)

```diff
-         case "zr":
+         case "Zn":
```

#### 1241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12257-L12258` → after: `L12319-L12320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12319-L12320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12319-L12320) · [Before (L12257-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12257-L12258)

```diff
-         case "Xr":
-           nZ = (0, CC.k)(KZ);
+         case "Yn":
+           wh = (0, fW.h)(Th);
```

#### 1242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12260` → after: `L12322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12322) · [Before (L12260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12260)

```diff
-         case "Oy":
+         case "NR":
```

#### 1243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12263-L12275` → after: `L12325-L12337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12325-L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12325-L12337) · [Before (L12263-L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12263-L12275)

```diff
-         case "hr":
-         case "nr":
-         case "Jr":
-         case "cr":
-         case "br":
-         case "Ar":
-         case "Wr":
-         case "Sr":
-         case "Lr":
-         case "er":
-         case "Mr":
-         case "Hr":
-         case "Pr":
+         case "Rn":
+         case "nn":
+         case "Wn":
+         case "Tn":
+         case "Hn":
+         case "tn":
+         case "Xn":
+         case "Kn":
+         case "mn":
+         case "wn":
+         case "Cn":
+         case "Jn":
+         case "Sn":
```

#### 1244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12278` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12340) · [Before (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12278)

```diff
-         case "dr":
+         case "Qn":
```

#### 1245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12281` → after: `L12343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12343) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12281)

```diff
-         case "Er":
+         case "Ln":
```

#### 1246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12284` → after: `L12346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12346) · [Before (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12284)

```diff
-         case "tr":
+         case "pn":
```

#### 1247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12287` → after: `L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12349) · [Before (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12287)

```diff
-         case "ir":
+         case "dn":
```

#### 1248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12290` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12352) · [Before (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12290)

```diff
-         case "Ur":
+         case "Nn":
```

#### 1249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12293` → after: `L12355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12355) · [Before (L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12293)

```diff
-         case "GN":
+         case "bo":
```

#### 1250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12296` → after: `L12358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12358) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12296)

```diff
-         case "pN":
+         case "Bo":
```

#### 1251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12299-L12300` → after: `L12361-L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12361-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12361-L12362) · [Before (L12299-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12299-L12300)

```diff
-         case "yN":
-           nZ = BK.d[rZ.backend];
+         case "xo":
+           wh = xH.e[Zh.backend];
```

#### 1252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12302-L12303` → after: `L12364-L12365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12364-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12364-L12365) · [Before (L12302-L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12302-L12303)

```diff
-         case "rN":
-           nZ = (0, mK.c)();
+         case "Vo":
+           wh = (0, ET.b)();
```

#### 1253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12305` → after: `L12367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12367) · [Before (L12305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12305)

```diff
-         case "NN":
+         case "ko":
```

#### 1254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12308` → after: `L12370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12370) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12308)

```diff
-         case "gN":
+         case "Oo":
```

#### 1255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12311-L12312` → after: `L12373-L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12373-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12373-L12374) · [Before (L12311-L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12311-L12312)

```diff
-         case "CN":
-           nZ = null !== (aZ = Oa.e.get("gameEntrySource")) && void 0 !== aZ ? aZ : YK.j;
+         case "vo":
+           wh = null !== (xh = Gx.d.get("gameEntrySource")) && void 0 !== xh ? xh : PT.h;
```

#### 1256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12314-L12315` → after: `L12376-L12377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12376-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12376-L12377) · [Before (L12314-L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12314-L12315)

```diff
-         case "KN":
-           nZ = null !== (sZ = NZ.frameLimiter) && void 0 !== sZ ? sZ : YK.j;
+         case "Zo":
+           wh = null !== (Vh = Rh.frameLimiter) && void 0 !== Vh ? Vh : PT.h;
```

#### 1257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12317-L12318` → after: `L12379-L12380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12379-L12380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12379-L12380) · [Before (L12317-L12318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12317-L12318)

```diff
-         case "vN":
-           nZ = (0, OK.e)();
+         case "Ro":
+           wh = (0, rT.g)();
```

#### 1258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12320-L12321` → after: `L12382-L12383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12382-L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12382-L12383) · [Before (L12320-L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12320-L12321)

```diff
-         case "uN":
-           nZ = null !== (GZ = (0, FK.g)()) && void 0 !== GZ ? GZ : YK.j;
+         case "oo":
+           wh = null !== (kh = (0, UT.i)()) && void 0 !== kh ? kh : PT.h;
```

#### 1259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12323` → after: `L12385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12385) · [Before (L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12323)

```diff
-         case "qN":
+         case "Wo":
```

#### 1260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12326-L12327` → after: `L12388-L12389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12388-L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12388-L12389) · [Before (L12326-L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12326-L12327)

```diff
-         case "zN":
-           nZ = (0, VK.i)(-(new Date).getTimezoneOffset());
+         case "Ho":
+           wh = (0, GT.g)(-(new Date).getTimezoneOffset());
```

#### 1261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12329-L12330` → after: `L12391-L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12391-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12391-L12392) · [Before (L12329-L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12329-L12330)

```diff
-         case "SN":
-           nZ = null !== (pZ = rZ.fallbackReason) && void 0 !== pZ ? pZ : YK.j;
+         case "Qo":
+           wh = null !== (Oh = Zh.fallbackReason) && void 0 !== Oh ? Oh : PT.h;
```

#### 1262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12332` → after: `L12394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12394) · [Before (L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12332)

```diff
-         case "MN":
+         case "Jo":
```

#### 1263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12335` → after: `L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12397) · [Before (L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12335)

```diff
-         case "XN":
+         case "ao":
```

#### 1264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12338` → after: `L12400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12400) · [Before (L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12338)

```diff
-         case "oN":
+         case "Xo":
```

#### 1265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12341-L12342` → after: `L12403-L12404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12403-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12403-L12404) · [Before (L12341-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12341-L12342)

```diff
-         case "nN":
-           nZ = (0, xK.c)().replayState;
+         case "Ko":
+           wh = (0, hH.g)().replayState;
```

#### 1266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12344-L12345` → after: `L12406-L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12406-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12406-L12407) · [Before (L12344-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12344-L12345)

```diff
-         case "JN":
-           nZ = (0, xK.c)().replaySelection;
+         case "mo":
+           wh = (0, hH.g)().replaySelection;
```

#### 1267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12347` → after: `L12409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12409) · [Before (L12347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12347)

```diff
-         case "cN":
+         case "wo":
```

#### 1268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12350` → after: `L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12412) · [Before (L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12350)

```diff
-         case "bN":
+         case "Co":
```

#### 1269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12353` → after: `L12415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12415) · [Before (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12353)

```diff
-         case "WN": {
+         case "Yo": {
```

#### 1270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12355` → after: `L12417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12417) · [Before (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12355)

```diff
-           nZ = null === ZZ ? "none" : (0, Zv.e)(ZZ, qZ);
+           wh = null === hh ? "none" : (0, VH.i)(hh, fh);
```

#### 1271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12358` → after: `L12420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12420) · [Before (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12358)

```diff
-         case "dN":
+         case "Fo":
```

#### 1272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12361-L12362` → after: `L12423-L12424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12423-L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12423-L12424) · [Before (L12361-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12361-L12362)

```diff
-         case "EN":
-           nZ = (0, Zv.h)(rZ.shaderPackReach());
+         case "qo":
+           wh = (0, VH.j)(Zh.shaderPackReach());
```

#### 1273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12364-L12365` → after: `L12426-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12426-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12426-L12427) · [Before (L12364-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12364-L12365)

```diff
-         case "tN":
-           nZ = (0, jK.b)();
+         case "zo":
+           wh = (0, BH.c)();
```

#### 1274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12367-L12368` → after: `L12429-L12430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12429-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12429-L12430) · [Before (L12367-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12367-L12368)

```diff
-         case "iN":
-           nZ = XK.G;
+         case "co":
+           wh = gT.H;
```

#### 1275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12370-L12371` → after: `L12432-L12433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12432-L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12432-L12433) · [Before (L12370-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12370-L12371)

```diff
-         case "YN":
-           nZ = (0, VC.j)();
+         case "Uo":
+           wh = (0, GW.m)();
```

#### 1276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12373` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12435) · [Before (L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12373)

```diff
-         case "ON":
+         case "Ao":
```

#### 1277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12376` → after: `L12438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12438) · [Before (L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12376)

```diff
-         case "FN":
+         case "Mo":
```

#### 1278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12379` → after: `L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12441) · [Before (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12379)

```diff
-         case "TN":
+         case "Eo":
```

#### 1279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12382-L12384` → after: `L12444-L12446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12444-L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12444-L12446) · [Before (L12382-L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12382-L12384)

```diff
-         case "hN": {
-           const ZZ = rZ.dF();
-           nZ = null === ZZ ? YK.j : String(ZZ);
+         case "fo": {
+           const hh = Zh.pM();
+           wh = null === hh ? PT.h : String(hh);
```

#### 1280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12387-L12389` → after: `L12449-L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12449-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12449-L12451) · [Before (L12387-L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12387-L12389)

```diff
-         case "LN":
-         case "eN":
-           nZ = YK.j;
+         case "po":
+         case "Io":
+           wh = PT.h;
```

#### 1281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12392` → after: `L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12454) · [Before (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12392)

```diff
-           throw new Error(`Unhandled field name: ${ZZ}`)
+           throw new Error(`Unhandled field name: ${hh}`)
```

#### 1282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12394` → after: `L12456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12456) · [Before (L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12394)

```diff
-       if (void 0 === nZ) throw new Error(`Metric ${ZZ} has no value`);
+       if (void 0 === wh) throw new Error(`Metric ${hh} has no value`);
```

#### 1283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12404` → after: `L12466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12466) · [Before (L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12404)

```diff
-         this.shell = ZZ, this.tracker = new UC, this.gpu = new FC, this.pacing = new lC, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new vK, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, th … [truncated]
+         this.shell = hh, this.tracker = new jW, this.gpu = new UW, this.pacing = new uW, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new KT, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, th … [truncated]
```

#### 1284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12406` → after: `L12468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12468) · [Before (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12406)

```diff
-         }), (ZZ => this.shell.kF(ZZ))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
+         }), (hh => this.shell.gM(hh))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
```

#### 1285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12423` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12485) · [Before (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12423)

```diff
-           const aZ = new EK.b,
+           const xh = new sT.d,
```

#### 1286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12427` → after: `L12489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12489) · [Before (L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12427)

```diff
-               menuOpen: MK.o,
+               menuOpen: NT.t,
```

#### 1287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12429` → after: `L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12491) · [Before (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12429)

```diff
-               renderLosses: () => QZ + XK.J.inPage(),
+               renderLosses: () => Bh + gT.I.inPage(),
```

#### 1288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12453` → after: `L12515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12515) · [Before (L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12453)

```diff
-             report: my.R
+             report: Pv.cb
```

#### 1289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12458` → after: `L12520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12520) · [Before (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12458)

```diff
-         }(ZZ, this.tracker.limiterTelemetry), this.fights = KK(ZZ), this.worldgen = new jC(ZZ.readWorldgenCounts), (0, PK.f)(ZZ.backend, ZZ.canvas, ZZ.adapterVendor), this.tracker.start((() => !ZZ.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.on … [truncated]
+         }(hh, this.tracker.limiterTelemetry), this.fights = XT(hh), this.worldgen = new BT(hh.readWorldgenCounts), (0, DT.d)(hh.backend, hh.canvas, hh.adapterVendor), this.tracker.start((() => !hh.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.on … [truncated]
```

#### 1290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12465` → after: `L12527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12527) · [Before (L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12465)

```diff
-           return `${ZZ.backend}, quality steps aim at up to ${kK.c.target.maxFps} fps, pixel n ${fZ}, msaa ${QZ}`
+           return `${hh.backend}, quality steps aim at up to ${eT.c.target.maxFps} fps, pixel n ${bh}, msaa ${Bh}`
```

#### 1291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12467-L12468` → after: `L12529-L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12529-L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12529-L12530) · [Before (L12467-L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12467-L12468)

```diff
-           fZ.setLoadCounts(ZZ.readLoadCounts), this.frameDebug = fZ
-         }, (0, os.l)("frame") && QZ.e(44).then((() => QZ(66031))).then((ZZ => {
+           bh.setLoadCounts(hh.readLoadCounts), this.frameDebug = bh, null !== this.game && bh.joined(!0, this.gameJoinedMs)
+         }, (0, wV.m)("frame") && Bh.e(44).then((() => Bh(66047))).then((hh => {
```

#### 1292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12487` → after: `L12549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12549) · [Before (L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12487)

```diff
-         this.ping.onFrame(ZZ.headerWord(Np.fb.PingSent), fZ), this.sendsStartMs = fZ, this.sendsEndMs = QZ
+         this.ping.onFrame(hh.headerWord(RO.Z.PingSent), bh), this.sendsStartMs = bh, this.sendsEndMs = Bh
```

#### 1293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12491` → after: `L12553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12553) · [Before (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12491)

```diff
-         this.ping.onFrame(ZZ.headerWord(Np.fb.PingSent), QZ);
+         this.ping.onFrame(hh.headerWord(RO.Z.PingSent), Bh);
```

#### 1294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12494` → after: `L12556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12556) · [Before (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12494)

```diff
-         const rZ = ZZ.headerWord(Np.fb.TickUs) / 1e3 + (0, Jp.P)();
+         const Zh = hh.headerWord(RO.Z.TickUs) / 1e3 + (0, wO.C)();
```

#### 1295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12496` → after: `L12558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12558) · [Before (L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12496)

```diff
-         (yZ.zW(rZ), this.showFrames.frameRan(ZZ, aZ), null === (sZ = this.frameDebug) || void 0 === sZ || sZ.wasmFrame(ZZ, fZ, QZ, aZ, yZ.isSampling(), rZ), null !== this.game) && (null === (NZ = this.frameDebug) || void 0 === NZ || NZ.inGame());
+         (vh.ZC(Zh), this.showFrames.frameRan(hh, xh), null !== this.game) && (null === (Rh = this.frameDebug) || void 0 === Rh || Rh.inGame());
```

#### 1296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12500-L12501` → after: `L12562-L12563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12562-L12563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12562-L12563) · [Before (L12500-L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12500-L12501)

```diff
-           var CZ;
-           if (yZ.limiterTelemetry.missedFrames.onUndrawnFrame(fZ, QZ), null === (CZ = this.opens) || void 0 === CZ || CZ.undrawn(), "paced" === aZ) this.pacedCpuMs += IZ, this.mainStall.paced();
+           var Wh, Th;
+           if (null === (Wh = this.frameDebug) || void 0 === Wh || Wh.wasmFrame(hh, bh, Bh, xh, vh.isSampling(), Zh), vh.limiterTelemetry.missedFrames.onUndrawnFrame(bh, Bh), null === (Th = this.opens) || void 0 === Th || Th.undrawn(), "paced" === xh) this.pacedCpuMs += oh, this.m … [truncated]
```

#### 1297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12508-L12509` → after: `L12570-L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12570-L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12570-L12571) · [Before (L12508-L12509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12508-L12509)

```diff
-         this.followGame(), this.mainStall.drawn(fZ), yZ.onFrameStart(fZ), null === (GZ = this.opens) || void 0 === GZ || GZ.drawn(fZ, yZ.limiterTelemetry.missedFrames.verdict), null === (pZ = this.fights) || void 0 === pZ || pZ.drawn(fZ);
-         this.gpu.onFrame(ZZ.headerWord(Np.fb.GpuSampled), ZZ.headerWord(Np.fb.GpuTimed), ZZ.headerWord(Np.fb.GpuFrameUs), yZ.isSampling()) && yZ.onGpuSampleStarted(), yZ.onFrameCpu(IZ + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(fZ)
+         this.followGame(), null === (Vh = this.frameDebug) || void 0 === Vh || Vh.wasmFrame(hh, bh, Bh, xh, vh.isSampling(), Zh), this.mainStall.drawn(bh), vh.onFrameStart(bh), null === (kh = this.opens) || void 0 === kh || kh.drawn(bh, vh.limiterTelemetry.missedFrames.verdict),  … [truncated]
+         this.gpu.onFrame(hh.headerWord(RO.Z.GpuSampled), hh.headerWord(RO.Z.GpuTimed), hh.headerWord(RO.Z.GpuFrameUs), vh.isSampling()) && vh.onGpuSampleStarted(), vh.onFrameCpu(oh + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(bh)
```

#### 1298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12516` → after: `L12578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12578) · [Before (L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12516)

```diff
-         this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
+         null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
```

#### 1299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12519-L12520` → after: `L12581-L12582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12581-L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12581-L12582) · [Before (L12519-L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12519-L12520)

```diff
-         var ZZ, fZ;
-         clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
+         var hh, bh, Bh;
+         clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (hh = this.frameDebug) || void 0 === hh || hh.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnl … [truncated]
```

#### 1300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12529-L12531` → after: `L12591-L12600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12591-L12600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12591-L12600) · [Before (L12529-L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12529-L12531)

```diff
-           var QZ, aZ;
-           if (this.game = ZZ, null !== ZZ) null === (QZ = this.frameDebug) || void 0 === QZ || QZ.joined();
-           if (this.tracker.snapshotAndReset(), null === (fZ = this.fights) || void 0 === fZ || fZ.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpu … [truncated]
+           if (this.game = hh, null !== hh) {
+             var Bh;
+             const hh = kh || this.joinedSinceNone;
+             hh && (this.gameJoinedMs = performance.now()), null === (Bh = this.frameDebug) || void 0 === Bh || Bh.joined(hh)
+           } else {
+             var xh;
+             null === (xh = this.frameDebug) || void 0 === xh || xh.left()
+           }
+           var Vh;
+           if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (bh = this.fights) || void 0 === bh || bh.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.f … [truncated]
```

#### 1301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12549` → after: `L12618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12618) · [Before (L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12549)

```diff
-         if (!(fZ < DC.b)) {
+         if (!(bh < yW.c)) {
```

#### 1302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12552` → after: `L12621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12621) · [Before (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12552)

```diff
-             this.firstSpanFps ??= QZ, this.initialFps = this.firstSpanFps, this.fpsOverTime = QZ, (0, Cp.i)({
+             this.firstSpanFps ??= Bh, this.initialFps = this.firstSpanFps, this.fpsOverTime = Bh, (0, WO.m)({
```

#### 1303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12573` → after: `L12642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12642) · [Before (L12573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12573)

```diff
-           rZ = yZ ? GZ : function(ZZ) {
+           Zh = vh ? kh : function(hh) {
```

#### 1304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12583` → after: `L12652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12652) · [Before (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12583)

```diff
-           gZ = (0, fK.p)();
+           nh = (0, kT.l)();
```

#### 1305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12595` → after: `L12664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12664) · [Before (L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12595)

```diff
-           oZ = (0, VC.r)((0, VC.p)(zZ), this.unsentPage),
+           mh = (0, GW.x)((0, GW.t)(Xh), this.unsentPage),
```

#### 1306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12619-L12622` → after: `L12688-L12691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12688-L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12688-L12691) · [Before (L12619-L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12619-L12622)

```diff
-           const fZ = (0, LQ.h)((0, NG.g)(ZZ)),
-             QZ = new Uint8Array(hZ.Wd.BYTES + fZ.length);
-           return new DataView(QZ.buffer).setUint16(0, NG.b.AnalyticsUpdate, !0), QZ.set(fZ, hZ.Wd.BYTES), QZ
-         }(nZ.data), !0), () => (bZ = null !== cZ && this.send(JZ, oZ, cZ), !0), () => (bZ && (0, VC.m)(nZ.data, "wasm", zZ), !0)]), (document.hidden || qZ) && this.sending.drain()
+           const bh = (0, QB.i)((0, Zk.g)(hh)),
+             Bh = new Uint8Array(Kh._d.BYTES + bh.length);
+           return new DataView(Bh.buffer).setUint16(0, Zk.c.AnalyticsUpdate, !0), Bh.set(bh, Kh._d.BYTES), Bh
+         }(wh.data), !0), () => (ih = null !== Ch && this.send(lh, mh, Ch), !0), () => (ih && (0, GW.q)(wh.data, "wasm", Xh), !0)]), (document.hidden || fh) && this.sending.drain()
```

#### 1307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12626-L12627` → after: `L12695-L12696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12695-L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12695-L12696) · [Before (L12626-L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12626-L12627)

```diff
-           return (0, yG.e)(), ZZ(hZ.n.Send, fZ, QZ)
-         }(this.shell.writeCmd, qZ.Ld, QZ) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, CC.g), !0) : (this.unsentPage = fZ, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
+           return (0, Ok.c)(), hh(Kh.l.Send, bh, Bh)
+         }(this.shell.writeCmd, fh.Ad, Bh) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, fW.g), !0) : (this.unsentPage = bh, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
```

#### 1308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12630-L12635` → after: `L12699-L12704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12699-L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12699-L12704) · [Before (L12630-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12630-L12635)

```diff
-     var rv = QZ(1845),
-       Nv = QZ(1866),
-       gv = QZ(1247),
-       Iv = QZ(826),
-       Cv = QZ(42878),
-       Kv = QZ(8169);
+     var WH = Bh(1851),
+       TH = Bh(1876),
+       HH = Bh(1204),
+       tH = Bh(810),
+       fH = Bh(42815),
+       XH = Bh(8185);
```

#### 1309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12650` → after: `L12719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12719) · [Before (L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12650)

```diff
-         !this.reported && null !== aZ && this.deps.inTouchLayout() && (this.held.add(aZ), this.keys.add(`${ZZ||"none"}/${fZ}`), this.since ??= QZ)
+         !this.reported && null !== xh && this.deps.inTouchLayout() && (this.held.add(xh), this.keys.add(`${hh||"none"}/${bh}`), this.since ??= Bh)
```

#### 1310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12679` → after: `L12748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12748) · [Before (L12679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12679)

```diff
-       if ("" !== ZZ) return vv.has(ZZ) ? ZZ : null;
+       if ("" !== hh) return KH.has(hh) ? hh : null;
```

#### 1311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12681` → after: `L12750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12750) · [Before (L12681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12681)

```diff
-       return uv.has(QZ) ? QZ : null
+       return mH.has(Bh) ? Bh : null
```

#### 1312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12697` → after: `L12766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12766) · [Before (L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12697)

```diff
-         active_device: Oa.e.get("activeInputDevice"),
+         active_device: Gx.d.get("activeInputDevice"),
```

#### 1313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12703` → after: `L12772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12772) · [Before (L12703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12703)

```diff
-         rN: (0, mK.c)(),
+         Vo: (0, ET.b)(),
```

#### 1314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12705` → after: `L12774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12774) · [Before (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12705)

```diff
-         android_webview: String((0, Nv.h)(navigator.userAgent))
+         android_webview: String((0, TH.g)(navigator.userAgent))
```

#### 1315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12714` → after: `L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12783) · [Before (L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12714)

```diff
-           return Math.hypot(hZ.t.localVel(fZ, 0, 0), hZ.t.localVel(fZ, 0, 2))
+           return Math.hypot(Kh.r.localVel(bh, 0, 0), Kh.r.localVel(bh, 0, 2))
```

#### 1316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12716-L12718` → after: `L12785-L12787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12785-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12785-L12787) · [Before (L12716-L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12716-L12718)

```diff
-         inTouchLayout: () => Oa.e.get("isTouchScreen") && "inGame" === Oa.e.get("gameState") && !(0, MK.o)(),
-         joystickPushed: Cv.i,
-         padActive: rv.k,
+         inTouchLayout: () => Gx.d.get("isTouchScreen") && "inGame" === Gx.d.get("gameState") && !(0, NT.t)(),
+         joystickPushed: fH.f,
+         padActive: WH.i,
```

#### 1317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12726` → after: `L12795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12795) · [Before (L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12726)

```diff
-           ZZ.repeat || (0, Kv.d)(ZZ.target) || (fZ.keyDown(ZZ.code, ZZ.key, performance.now()), fZ.timing && 0 === QZ && (QZ = window.setInterval((() => {
+           hh.repeat || (0, XH.c)(hh.target) || (bh.keyDown(hh.code, hh.key, performance.now()), bh.timing && 0 === Bh && (Bh = window.setInterval((() => {
```

#### 1318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12752-L12754` → after: `L12821-L12823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12821-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12821-L12823) · [Before (L12752-L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12752-L12754)

```diff
-     var Jv = QZ(10297);
-     const cv = (0, sa.k)("Noticeboard"),
-       bv = (0, sa.k)("Standing Noticeboard|meta|rot4|lrud");
+     var QH = Bh(10314);
+     const LH = (0, Bx.o)("Noticeboard"),
+       pH = (0, Bx.o)("Standing Noticeboard|meta|rot4|lrud");
```

#### 1319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12760` → after: `L12829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12829) · [Before (L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12760)

```diff
-     for (let au = cv; au <= bv; au++) Wv[au - cv] = (0, Jv.p)(sa.j[au].meta.metaStr);
+     for (let vt = LH; vt <= pH; vt++) IH[vt - LH] = (0, QH.r)(Bx.l[vt].meta.metaStr);
```

#### 1320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12772` → after: `L12841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12841) · [Before (L12772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12772)

```diff
-       const [sZ, , GZ] = Jv.t[ZZ][Mv];
+       const [Vh, , kh] = QH.y[hh][NH];
```

#### 1321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12784-L12785` → after: `L12853-L12854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12853-L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12853-L12854) · [Before (L12784-L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12784-L12785)

```diff
-       const [yZ, rZ, NZ] = Jv.t[sZ][QZ], gZ = [fZ[0] + yZ, fZ[1] + rZ, fZ[2] + NZ], IZ = ZZ(gZ[0], gZ[1], gZ[2]), CZ = null === (GZ = sa.j[IZ]) || void 0 === GZ ? void 0 : GZ.meta;
-       return (null === CZ || void 0 === CZ ? void 0 : CZ.rootId) === aZ && CZ.rot === sZ && Wv[IZ - cv] & 1 << (1 ^ QZ) ? gZ : null
+       const [vh, Zh, Rh] = QH.y[Vh][Bh], nh = [bh[0] + vh, bh[1] + Zh, bh[2] + Rh], oh = hh(nh[0], nh[1], nh[2]), Wh = null === (kh = Bx.l[oh]) || void 0 === kh ? void 0 : kh.meta;
+       return (null === Wh || void 0 === Wh ? void 0 : Wh.rootId) === xh && Wh.rot === Vh && IH[oh - LH] & 1 << (1 ^ Bh) ? nh : null
```

#### 1322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12794` → after: `L12863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12863) · [Before (L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12794)

```diff
-       } = sa.j[sZ].meta, yZ = (fZ, QZ) => {
+       } = Bx.l[Vh].meta, vh = (bh, Bh) => {
```

#### 1323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12802` → after: `L12871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12871) · [Before (L12802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12802)

```diff
-       }, rZ = yZ(yZ([fZ, QZ, aZ], ev).end, Xv).end, NZ = yZ(rZ, Mv).cells, [gZ, , IZ] = Jv.t[pZ][Mv];
+       }, Zh = vh(vh([bh, Bh, xh], aH).end, gH).end, Rh = vh(Zh, NH).cells, [nh, , oh] = QH.y[Oh][NH];
```

#### 1324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12804` → after: `L12873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12873) · [Before (L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12804)

```diff
-       ZZ: for (; CZ < Sv; CZ++)
+       hh: for (; Wh < JH; Wh++)
```

#### 1325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12824` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12893) · [Before (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12824)

```diff
-           const [GZ, , pZ] = Jv.t[QZ][Mv], yZ = [];
+           const [kh, , Oh] = QH.y[Bh][NH], vh = [];
```

#### 1326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12839` → after: `L12908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12908) · [Before (L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12839)

```diff
-       } = sa.j[GZ].meta, rZ = [
+       } = Bx.l[kh].meta, Zh = [
```

#### 1327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12868` → after: `L12937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12937) · [Before (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12868)

```diff
-           IZ = gZ ? null !== (aZ = gZ.textCell) && void 0 !== aZ ? aZ : gZ.rect.anchor : QZ,
+           oh = nh ? null !== (xh = nh.textCell) && void 0 !== xh ? xh : nh.rect.anchor : Bh,
```

#### 1328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12876-L12877` → after: `L12945-L12946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12945-L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12945-L12946) · [Before (L12876-L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12876-L12877)

```diff
-           text: null !== (sZ = null === CZ || void 0 === CZ || null === (GZ = CZ.persisted) || void 0 === GZ || null === (pZ = GZ.shared) || void 0 === pZ ? void 0 : pZ.text) && void 0 !== sZ ? sZ : "",
-           textSize: null !== (yZ = null === CZ || void 0 === CZ || null === (rZ = CZ.persisted) || void 0 === rZ || null === (NZ = rZ.shared) || void 0 === NZ ? void 0 : NZ.textSize) && void 0 !== yZ ? yZ : null
+           text: null !== (Vh = null === Wh || void 0 === Wh || null === (kh = Wh.persisted) || void 0 === kh || null === (Oh = kh.shared) || void 0 === Oh ? void 0 : Oh.text) && void 0 !== Vh ? Vh : "",
+           textSize: null !== (vh = null === Wh || void 0 === Wh || null === (Zh = Wh.persisted) || void 0 === Zh || null === (Rh = Zh.shared) || void 0 === Rh ? void 0 : Rh.textSize) && void 0 !== vh ? vh : null
```

#### 1329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12879-L12881` → after: `L12948-L12950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12948-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12948-L12950) · [Before (L12879-L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12879-L12881)

```diff
-       }(((ZZ, QZ, aZ) => fZ.ZI(ZZ, QZ, aZ)), ((fZ, QZ, sZ) => {
-         const GZ = `${fZ},${QZ},${sZ}`;
-         return aZ.has(GZ) || aZ.set(GZ, (0, ws.e)(ZZ, fZ, QZ, sZ)), aZ.get(GZ)
+       }(((hh, Bh, xh) => bh.iZ(hh, Bh, xh)), ((bh, Bh, Vh) => {
+         const kh = `${bh},${Bh},${Vh}`;
+         return xh.has(kh) || xh.set(kh, (0, MV.c)(hh, bh, Bh, Vh)), xh.get(kh)
```

#### 1330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12887` → after: `L12956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12956) · [Before (L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12887)

```diff
-       const fZ = (0, Hy.d)(ZZ);
+       const bh = (0, gv.b)(hh);
```

#### 1331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12889` → after: `L12958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12958) · [Before (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12889)

```diff
-       const QZ = (0, Hy.d)(ZZ.split("|")[0]);
+       const Bh = (0, gv.b)(hh.split("|")[0]);
```

#### 1332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12891` → after: `L12960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12960) · [Before (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12891)

```diff
-       throw new Error(`Invalid block name. You sent ${ZZ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
+       throw new Error(`Invalid block name. You sent ${hh}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
```

#### 1333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12895-L12896` → after: `L12964-L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12964-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12964-L12965) · [Before (L12895-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12895-L12896)

```diff
-       const fZ = null !== ZZ && 0 !== (hZ.t.playerFlags(ZZ.api.apiView, 0) & hZ.Bd.CursorAim);
-       fZ !== (0, oK.y)() && (0, oK.S)(fZ, null !== ZZ)
+       const bh = null !== hh && 0 !== (Kh.r.playerFlags(hh.api.apiView, 0) & Kh.Ld.CursorAim);
+       bh !== (0, iT.q)() && (0, iT.J)(bh, null !== hh)
```

#### 1334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12900` → after: `L12969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12969) · [Before (L12900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12900)

```diff
-       return (0, Up.b)(kp.A, ZZ)
+       return (0, sO.e)(qO.z, hh)
```

#### 1335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12902` → after: `L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12971) · [Before (L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12902)

```diff
-     var Fv = QZ(44893);
+     var UH = Bh(44836);
```

#### 1336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12908` → after: `L12977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12977) · [Before (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12908)

```diff
-         const fZ = (0, pZ.Lb)(ZZ);
+         const bh = (0, Oh.wb)(hh);
```

#### 1337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12913` → after: `L12982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12982) · [Before (L12913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12913)

```diff
-           if ("function" !== typeof QZ) throw new Error(`${fZ}'s client code has no default-exported factory`);
+           if ("function" !== typeof Bh) throw new Error(`${bh}'s client code has no default-exported factory`);
```

#### 1338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12920` → after: `L12989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12989) · [Before (L12920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12920)

```diff
-         const fZ = (0, pZ.Lb)(ZZ);
+         const bh = (0, Oh.wb)(hh);
```

#### 1339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12923` → after: `L12992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12992) · [Before (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12923)

```diff
-         if (!QZ) throw new Error(`${fZ}'s client code started before it loaded`);
+         if (!Bh) throw new Error(`${bh}'s client code started before it loaded`);
```

#### 1340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12926` → after: `L12995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12995) · [Before (L12926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12926)

```diff
-     }((ZZ => QZ(54708)(`./${ZZ}/${ZZ}Client`)));
+     }((hh => Bh(54825)(`./${hh}/${hh}Client`)));
```

#### 1341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12930` → after: `L12999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12999) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12930)

```diff
-       Rv ??= Promise.all([QZ.e(132), QZ.e(36)]).then((() => QZ(65971))).then((ZZ => {
+       MH ??= Promise.all([Bh.e(133), Bh.e(36)]).then((() => Bh(65981))).then((hh => {
```

#### 1342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12938` → after: `L13007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13007) · [Before (L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12938)

```diff
-       ZZ.load(new ms(oy, new cy, void 0, uy.g))
+       hh.load(new PV(Kv, new lv, void 0, Hv.f))
```

#### 1343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12963-L12964` → after: `L13032-L13033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13032-L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13032-L13033) · [Before (L12963-L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12963-L12964)

```diff
-         return ZZ.crash(Ry.x, KZ), null
-       }(0, gZ.f)(Ty(QZ, pZ));
+         return hh.crash(yv.z, Th), null
+       }(0, nh.d)(Gv(Bh, Oh));
```

#### 1344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12976` → after: `L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13045) · [Before (L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12976)

```diff
-       (0, Jp.F)();
+       (0, wO.v)();
```

#### 1345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12995` → after: `L13064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13064) · [Before (L12995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12995)

```diff
-           Bv(GZ.o), Bv(My), Bv((() => {
+           xt(kh.i), xt(dv), xt((() => {
```

#### 1346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13007` → after: `L13076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13076) · [Before (L13007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13007)

```diff
-         screenBandY: NZ.l,
+         screenBandY: Rh.m,
```

#### 1347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13021-L13023` → after: `L13090-L13092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13090-L13092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13090-L13092) · [Before (L13021-L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13021-L13023)

```diff
-           Qu.set(ZZ, (0, rZ.p)("userContextUpdated", fZ))
-         }(CZ), wv || (wv = !0, (0, rZ.p)("appManagerUpdated|menuStack", (ZZ => {
-           0 === ZZ.length && (0, IZ.p)().includes(IZ.e) && (0, IZ.r)(IZ.e)
+           Ot.set(hh, (0, Zh.m)("userContextUpdated", bh))
+         }(Wh), bt || (bt = !0, (0, Zh.m)("appManagerUpdated|menuStack", (hh => {
+           0 === hh.length && (0, oh.u)().includes(oh.f) && (0, oh.y)(oh.f)
```

#### 1348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13037` → after: `L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13106) · [Before (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13037)

```diff
-   39726: (ZZ, fZ, QZ) => {
+   39660: (hh, bh, Bh) => {
```

#### 1349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13041` → after: `L13110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13110) · [Before (L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13041)

```diff
-       f: () => GZ
+       d: () => Oh
```

#### 1350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13043-L13044` → after: `L13112-L13114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13112-L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13112-L13114) · [Before (L13043-L13044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13043-L13044)

```diff
-     var aZ = QZ(116),
-       sZ = QZ(796);
+     var xh = Bh(87),
+       Vh = Bh(777),
+       kh = Bh(6528);
```

#### 1351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13058` → after: `L13128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13128) · [Before (L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13058)

```diff
-           return (0, aZ.seedGpuVendor)(ZZ), (0, sZ.N)(ZZ, fZ), {
+           return (0, xh.seedGpuVendor)(hh), (0, Vh.L)(hh, bh), (0, kh.o)(bh), {
```

#### 1352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13063` → after: `L13133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13133) · [Before (L13063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13063)

```diff
-         QZ && (0, sZ.N)(String(QZ.getParameter(QZ.VENDOR)), String(QZ.getParameter(QZ.RENDERER)))
+         Bh && (0, Vh.L)(String(Bh.getParameter(Bh.VENDOR)), String(Bh.getParameter(Bh.RENDERER)))
```

#### 1353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13065` → after: `L13135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13135) · [Before (L13065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13065)

```diff
-       return null
+       return (0, kh.x)(), null
```

#### 1354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13092` → after: `L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13162) · [Before (L13092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13092)

```diff
-   54679: (ZZ, fZ, QZ) => {
+   54787: (hh, bh, Bh) => {
```

#### 1355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13094-L13095` → after: `L13164-L13165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13164-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13164-L13165) · [Before (L13094-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13094-L13095)

```diff
-       c: () => CZ,
-       f: () => yZ
+       d: () => Wh,
+       e: () => vh
```

#### 1356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13097-L13100` → after: `L13167-L13170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13167-L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13167-L13170) · [Before (L13097-L13100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13097-L13100)

```diff
-     var aZ = QZ(10285),
-       sZ = QZ(10264),
-       GZ = QZ(167),
-       pZ = QZ(6640);
+     var xh = Bh(10302),
+       Vh = Bh(10287),
+       kh = Bh(133),
+       Oh = Bh(6719);
```

#### 1357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16229` → after: `L16299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16299) · [Before (L16229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16229)

```diff
-           [`${ZZ}|meta|rot2`]: {
+           [`${hh}|meta|rot2`]: {
```

#### 1358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16231` → after: `L16301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16301) · [Before (L16231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16231)

```diff
-               block: `${ZZ}|meta|rot2`,
+               block: `${hh}|meta|rot2`,
```

#### 1359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16257` → after: `L16327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16327) · [Before (L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16257)

```diff
-           [`${ZZ}|meta|rot3`]: {
+           [`${hh}|meta|rot3`]: {
```

#### 1360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16259` → after: `L16329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16329) · [Before (L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16259)

```diff
-               block: `${ZZ}|meta|rot3`,
+               block: `${hh}|meta|rot3`,
```

#### 1361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16285` → after: `L16355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16355) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16285)

```diff
-           [`${ZZ}|meta|rot4`]: {
+           [`${hh}|meta|rot4`]: {
```

#### 1362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16287` → after: `L16357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16357) · [Before (L16287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16287)

```diff
-               block: `${ZZ}|meta|rot4`,
+               block: `${hh}|meta|rot4`,
```

#### 1363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16336-L16338` → after: `L16406-L16408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16406-L16408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16406-L16408) · [Before (L16336-L16338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16336-L16338)

```diff
-           const sZ = 1 === QZ ? "" : `|meta|rot${QZ}`;
-           fZ[`${aZ.c[0].block}${sZ}`] = {
-             positions: aZ.c.map((fZ => {
+           const Vh = 1 === Bh ? "" : `|meta|rot${Bh}`;
+           bh[`${xh.b[0].block}${Vh}`] = {
+             positions: xh.b.map((bh => {
```

#### 1364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16345` → after: `L16415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16415) · [Before (L16345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16345)

```diff
-                 block: `${aZ}${sZ}`,
+                 block: `${xh}${Vh}`,
```

#### 1365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16356-L16358` → after: `L16426-L16428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16426-L16428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16426-L16428) · [Before (L16356-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16356-L16358)

```diff
-         for (let fZ = 1; fZ <= aZ.p; fZ++) {
-           const QZ = (0, aZ.sc)(fZ),
-             sZ = aZ.t[fZ - 1],
+         for (let bh = 1; bh <= xh.n; bh++) {
+           const Bh = (0, xh.ac)(bh),
+             Vh = xh.o[bh - 1],
```

#### 1366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16365` → after: `L16435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16435) · [Before (L16365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16365)

```diff
-           for (const ZZ of aZ.j)
+           for (const hh of xh.g)
```

#### 1367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16371` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16441) · [Before (L16371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16371)

```diff
-               } = aZ.l[ZZ];
+               } = xh.j[hh];
```

#### 1368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16373` → after: `L16443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16443) · [Before (L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16373)

```diff
-                 block: (0, aZ.pc)(ZZ, fZ),
+                 block: (0, xh.Zb)(hh, bh),
```

#### 1369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16479` → after: `L16549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16549) · [Before (L16479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16479)

```diff
-         for (const fZ in sZ.j) {
+         for (const bh in Vh.l) {
```

#### 1370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16483` → after: `L16553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16553) · [Before (L16483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16483)

```diff
-           } = sZ.j[fZ];
+           } = Vh.l[bh];
```

#### 1371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16495` → after: `L16565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16565) · [Before (L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16495)

```diff
-                     block: (0, pZ.m)(`_${fZ} Top`, sZ, QZ),
+                     block: (0, Oh.m)(`_${bh} Top`, Vh, Bh),
```

#### 1372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16527` → after: `L16597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16597) · [Before (L16527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16527)

```diff
-         [`${ZZ} Banner`]: {
+         [`${hh} Banner`]: {
```

#### 1373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16529` → after: `L16599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16599) · [Before (L16529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16529)

```diff
-             block: `${ZZ} Banner`,
+             block: `${hh} Banner`,
```

#### 1374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16534` → after: `L16604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16604) · [Before (L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16534)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot1|bot`,
+             block: `_${hh} Banner Flag|meta|rot1|bot`,
```

#### 1375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16540` → after: `L16610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16610) · [Before (L16540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16540)

```diff
-         [`${ZZ} Banner|meta|rot2|bot`]: {
+         [`${hh} Banner|meta|rot2|bot`]: {
```

#### 1376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16542` → after: `L16612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16612) · [Before (L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16542)

```diff
-             block: `${ZZ} Banner|meta|rot2|bot`,
+             block: `${hh} Banner|meta|rot2|bot`,
```

#### 1377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16547` → after: `L16617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16617) · [Before (L16547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16547)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot2|bot`,
+             block: `_${hh} Banner Flag|meta|rot2|bot`,
```

#### 1378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16553` → after: `L16623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16623) · [Before (L16553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16553)

```diff
-         [`${ZZ} Banner|meta|rot3|bot`]: {
+         [`${hh} Banner|meta|rot3|bot`]: {
```

#### 1379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16555` → after: `L16625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16625) · [Before (L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16555)

```diff
-             block: `${ZZ} Banner|meta|rot3|bot`,
+             block: `${hh} Banner|meta|rot3|bot`,
```

#### 1380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16560` → after: `L16630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16630) · [Before (L16560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16560)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot3|bot`,
+             block: `_${hh} Banner Flag|meta|rot3|bot`,
```

#### 1381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16566` → after: `L16636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16636) · [Before (L16566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16566)

```diff
-         [`${ZZ} Banner|meta|rot4|bot`]: {
+         [`${hh} Banner|meta|rot4|bot`]: {
```

#### 1382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16568` → after: `L16638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16638) · [Before (L16568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16568)

```diff
-             block: `${ZZ} Banner|meta|rot4|bot`,
+             block: `${hh} Banner|meta|rot4|bot`,
```

#### 1383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16573` → after: `L16643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16643) · [Before (L16573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16573)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot4|bot`,
+             block: `_${hh} Banner Flag|meta|rot4|bot`,
```

#### 1384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16579` → after: `L16649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16649) · [Before (L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16579)

```diff
-         [`${ZZ} Banner|meta|rot1|side`]: {
+         [`${hh} Banner|meta|rot1|side`]: {
```

#### 1385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16581` → after: `L16651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16651) · [Before (L16581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16581)

```diff
-             block: `${ZZ} Banner|meta|rot1|side`,
+             block: `${hh} Banner|meta|rot1|side`,
```

#### 1386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16586` → after: `L16656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16656) · [Before (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16586)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot1|side`,
+             block: `_${hh} Banner Flag|meta|rot1|side`,
```

#### 1387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16592` → after: `L16662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16662) · [Before (L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16592)

```diff
-         [`${ZZ} Banner|meta|rot2|side`]: {
+         [`${hh} Banner|meta|rot2|side`]: {
```

#### 1388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16594` → after: `L16664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16664) · [Before (L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16594)

```diff
-             block: `${ZZ} Banner|meta|rot2|side`,
+             block: `${hh} Banner|meta|rot2|side`,
```

#### 1389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16599` → after: `L16669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16669) · [Before (L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16599)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot2|side`,
+             block: `_${hh} Banner Flag|meta|rot2|side`,
```

#### 1390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16605` → after: `L16675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16675) · [Before (L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16605)

```diff
-         [`${ZZ} Banner|meta|rot3|side`]: {
+         [`${hh} Banner|meta|rot3|side`]: {
```

#### 1391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16607` → after: `L16677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16677) · [Before (L16607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16607)

```diff
-             block: `${ZZ} Banner|meta|rot3|side`,
+             block: `${hh} Banner|meta|rot3|side`,
```

#### 1392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16612` → after: `L16682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16682) · [Before (L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16612)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot3|side`,
+             block: `_${hh} Banner Flag|meta|rot3|side`,
```

#### 1393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16618` → after: `L16688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16688) · [Before (L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16618)

```diff
-         [`${ZZ} Banner|meta|rot4|side`]: {
+         [`${hh} Banner|meta|rot4|side`]: {
```

#### 1394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16620` → after: `L16690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16690) · [Before (L16620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16620)

```diff
-             block: `${ZZ} Banner|meta|rot4|side`,
+             block: `${hh} Banner|meta|rot4|side`,
```

#### 1395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16625` → after: `L16695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16695) · [Before (L16625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16625)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot4|side`,
+             block: `_${hh} Banner Flag|meta|rot4|side`,
```

#### 1396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16631` → after: `L16701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16701) · [Before (L16631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16631)

```diff
-         [`${ZZ} Banner|meta|rot1|top`]: {
+         [`${hh} Banner|meta|rot1|top`]: {
```

#### 1397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16633` → after: `L16703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16703) · [Before (L16633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16633)

```diff
-             block: `${ZZ} Banner|meta|rot1|top`,
+             block: `${hh} Banner|meta|rot1|top`,
```

#### 1398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16638` → after: `L16708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16708) · [Before (L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16638)

```diff
-             block: `_${ZZ} Banner Flag`,
+             block: `_${hh} Banner Flag`,
```

#### 1399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16644` → after: `L16714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16714) · [Before (L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16644)

```diff
-         [`${ZZ} Banner|meta|rot2|top`]: {
+         [`${hh} Banner|meta|rot2|top`]: {
```

#### 1400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16646` → after: `L16716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16716) · [Before (L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16646)

```diff
-             block: `${ZZ} Banner|meta|rot2|top`,
+             block: `${hh} Banner|meta|rot2|top`,
```

#### 1401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16651` → after: `L16721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16721) · [Before (L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16651)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot2|top`,
+             block: `_${hh} Banner Flag|meta|rot2|top`,
```

#### 1402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16657` → after: `L16727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16727) · [Before (L16657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16657)

```diff
-         [`${ZZ} Banner|meta|rot3|top`]: {
+         [`${hh} Banner|meta|rot3|top`]: {
```

#### 1403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16659` → after: `L16729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16729) · [Before (L16659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16659)

```diff
-             block: `${ZZ} Banner|meta|rot3|top`,
+             block: `${hh} Banner|meta|rot3|top`,
```

#### 1404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16664` → after: `L16734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16734) · [Before (L16664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16664)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot3|top`,
+             block: `_${hh} Banner Flag|meta|rot3|top`,
```

#### 1405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16670` → after: `L16740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16740) · [Before (L16670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16670)

```diff
-         [`${ZZ} Banner|meta|rot4|top`]: {
+         [`${hh} Banner|meta|rot4|top`]: {
```

#### 1406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16672` → after: `L16742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16742) · [Before (L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16672)

```diff
-             block: `${ZZ} Banner|meta|rot4|top`,
+             block: `${hh} Banner|meta|rot4|top`,
```

#### 1407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16677` → after: `L16747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16747) · [Before (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16677)

```diff
-             block: `_${ZZ} Banner Flag|meta|rot4|top`,
+             block: `_${hh} Banner Flag|meta|rot4|top`,
```

#### 1408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16687` → after: `L16757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16757) · [Before (L16687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16687)

```diff
-       const fZ = (0, GZ.Qb)(ZZ);
+       const bh = (0, kh.Bb)(hh);
```

#### 1409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16696` → after: `L16766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16766) · [Before (L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16696)

```diff
-             block: `_${fZ} Top Left`,
+             block: `_${bh} Top Left`,
```

#### 1410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16701` → after: `L16771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16771) · [Before (L16701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16701)

```diff
-             block: `_${fZ} Top Right`,
+             block: `_${bh} Top Right`,
```

#### 1411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16706` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16776) · [Before (L16706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16706)

```diff
-             block: `_${fZ} Bottom Right`,
+             block: `_${bh} Bottom Right`,
```

#### 1412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16712` → after: `L16782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16782) · [Before (L16712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16712)

```diff
-         [`${fZ}|meta|rot2`]: {
+         [`${bh}|meta|rot2`]: {
```

#### 1413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16714` → after: `L16784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16784) · [Before (L16714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16714)

```diff
-             block: `${fZ}|meta|rot2`,
+             block: `${bh}|meta|rot2`,
```

#### 1414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16719` → after: `L16789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16789) · [Before (L16719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16719)

```diff
-             block: `_${fZ} Top Left|meta|rot2`,
+             block: `_${bh} Top Left|meta|rot2`,
```

#### 1415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16724` → after: `L16794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16794) · [Before (L16724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16724)

```diff
-             block: `_${fZ} Top Right|meta|rot2`,
+             block: `_${bh} Top Right|meta|rot2`,
```

#### 1416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16729` → after: `L16799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16799) · [Before (L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16729)

```diff
-             block: `_${fZ} Bottom Right|meta|rot2`,
+             block: `_${bh} Bottom Right|meta|rot2`,
```

#### 1417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16735` → after: `L16805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16805) · [Before (L16735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16735)

```diff
-         [`${fZ}|meta|rot3`]: {
+         [`${bh}|meta|rot3`]: {
```

#### 1418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16737` → after: `L16807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16807) · [Before (L16737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16737)

```diff
-             block: `${fZ}|meta|rot3`,
+             block: `${bh}|meta|rot3`,
```

#### 1419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16742` → after: `L16812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16812) · [Before (L16742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16742)

```diff
-             block: `_${fZ} Top Left|meta|rot3`,
+             block: `_${bh} Top Left|meta|rot3`,
```

#### 1420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16747` → after: `L16817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16817) · [Before (L16747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16747)

```diff
-             block: `_${fZ} Top Right|meta|rot3`,
+             block: `_${bh} Top Right|meta|rot3`,
```

#### 1421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16752` → after: `L16822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16822) · [Before (L16752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16752)

```diff
-             block: `_${fZ} Bottom Right|meta|rot3`,
+             block: `_${bh} Bottom Right|meta|rot3`,
```

#### 1422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16758` → after: `L16828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16828) · [Before (L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16758)

```diff
-         [`${fZ}|meta|rot4`]: {
+         [`${bh}|meta|rot4`]: {
```

#### 1423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16760` → after: `L16830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16830) · [Before (L16760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16760)

```diff
-             block: `${fZ}|meta|rot4`,
+             block: `${bh}|meta|rot4`,
```

#### 1424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16765` → after: `L16835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16835) · [Before (L16765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16765)

```diff
-             block: `_${fZ} Top Left|meta|rot4`,
+             block: `_${bh} Top Left|meta|rot4`,
```

#### 1425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16770` → after: `L16840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16840) · [Before (L16770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16770)

```diff
-             block: `_${fZ} Top Right|meta|rot4`,
+             block: `_${bh} Top Right|meta|rot4`,
```

#### 1426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16775` → after: `L16845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16845) · [Before (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16775)

```diff
-             block: `_${fZ} Bottom Right|meta|rot4`,
+             block: `_${bh} Bottom Right|meta|rot4`,
```

#### 1427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16785-L16786` → after: `L16855-L16856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16855-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16855-L16856) · [Before (L16785-L16786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16785-L16786)

```diff
-       const fZ = `_${ZZ} Back`,
-         QZ = `_${ZZ} Dish`;
+       const bh = `_${hh} Back`,
+         Bh = `_${hh} Dish`;
```

#### 1428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16806` → after: `L16876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16876) · [Before (L16806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16806)

```diff
-         [`${ZZ}|meta|rot2`]: {
+         [`${hh}|meta|rot2`]: {
```

#### 1429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16808` → after: `L16878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16878) · [Before (L16808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16808)

```diff
-             block: `${ZZ}|meta|rot2`,
+             block: `${hh}|meta|rot2`,
```

#### 1430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16813` → after: `L16883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16883) · [Before (L16813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16813)

```diff
-             block: `${fZ}|meta|rot2`,
+             block: `${bh}|meta|rot2`,
```

#### 1431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16818` → after: `L16888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16888) · [Before (L16818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16818)

```diff
-             block: `${QZ}|meta|rot2`,
+             block: `${Bh}|meta|rot2`,
```

#### 1432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16824` → after: `L16894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16894) · [Before (L16824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16824)

```diff
-         [`${ZZ}|meta|rot3`]: {
+         [`${hh}|meta|rot3`]: {
```

#### 1433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16826` → after: `L16896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16896) · [Before (L16826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16826)

```diff
-             block: `${ZZ}|meta|rot3`,
+             block: `${hh}|meta|rot3`,
```

#### 1434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16831` → after: `L16901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16901) · [Before (L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16831)

```diff
-             block: `${fZ}|meta|rot3`,
+             block: `${bh}|meta|rot3`,
```

#### 1435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16836` → after: `L16906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16906) · [Before (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16836)

```diff
-             block: `${QZ}|meta|rot3`,
+             block: `${Bh}|meta|rot3`,
```

#### 1436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16842` → after: `L16912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16912) · [Before (L16842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16842)

```diff
-         [`${ZZ}|meta|rot4`]: {
+         [`${hh}|meta|rot4`]: {
```

#### 1437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16844` → after: `L16914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16914) · [Before (L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16844)

```diff
-             block: `${ZZ}|meta|rot4`,
+             block: `${hh}|meta|rot4`,
```

#### 1438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16849` → after: `L16919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16919) · [Before (L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16849)

```diff
-             block: `${fZ}|meta|rot4`,
+             block: `${bh}|meta|rot4`,
```

#### 1439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16854` → after: `L16924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16924) · [Before (L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16854)

```diff
-             block: `${QZ}|meta|rot4`,
+             block: `${Bh}|meta|rot4`,
```

#### 1440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16864` → after: `L16934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16934) · [Before (L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16864)

```diff
-       const fZ = `Small ${ZZ} Pod`;
+       const bh = `Small ${hh} Pod`;
```

#### 1441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16873` → after: `L16943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16943) · [Before (L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16873)

```diff
-             block: `_Small ${ZZ} Pod Mid`,
+             block: `_Small ${hh} Pod Mid`,
```

#### 1442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16878` → after: `L16948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16948) · [Before (L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16878)

```diff
-             block: `_Small ${ZZ} Pod Top`,
+             block: `_Small ${hh} Pod Top`,
```

#### 1443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16888-L16889` → after: `L16958-L16959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16958-L16959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16958-L16959) · [Before (L16888-L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16888-L16889)

```diff
-         if (ZZ.id = sZ.j[ZZ.block].id, KZ === ZZ.block && (0 !== ZZ.x || 0 !== ZZ.y || 0 !== ZZ.z)) throw new Error(`Multiblock "${KZ}" has main block "${ZZ.block}" at non-origin position (${ZZ.x}, ${ZZ.y}, ${ZZ.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       yZ[sZ.j[KZ].id] = yZ[KZ]
+         if (hh.id = Vh.l[hh.block].id, Th === hh.block && (0 !== hh.x || 0 !== hh.y || 0 !== hh.z)) throw new Error(`Multiblock "${Th}" has main block "${hh.block}" at non-origin position (${hh.x}, ${hh.y}, ${hh.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       vh[Vh.l[Th].id] = vh[Th]
```

#### 1444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16906` → after: `L16976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16976) · [Before (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16906)

```diff
-         CZ[ZZ] = GZ, CZ[sZ.j[ZZ].id] = GZ
+         Wh[hh] = kh, Wh[Vh.l[hh].id] = kh
```

#### 1445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16909` → after: `L16979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16979) · [Before (L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16909)

```diff
-   44542: (ZZ, fZ, QZ) => {
+   44466: (hh, bh, Bh) => {
```

#### 1446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16911-L16912` → after: `L16981-L16982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16981-L16982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16981-L16982) · [Before (L16911-L16912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16911-L16912)

```diff
-       e: () => aZ,
-       f: () => sZ
+       c: () => xh,
+       d: () => Vh
```

#### 1447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16920` → after: `L16990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16990) · [Before (L16920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16920)

```diff
-   39445: (ZZ, fZ, QZ) => {
+   39388: (hh, bh, Bh) => {
```

#### 1448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16924-L16926` → after: `L16994-L16996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16994-L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16994-L16996) · [Before (L16924-L16926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16924-L16926)

```diff
-       f: () => pZ,
-       h: () => sZ,
-       i: () => aZ
+       d: () => Oh,
+       g: () => Vh,
+       j: () => xh
```

#### 1449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17020` → after: `L17090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17090) · [Before (L17020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17020)

```diff
-   45866: (ZZ, fZ, QZ) => {
+   45790: (hh, bh, Bh) => {
```

#### 1450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17023-L17026` → after: `L17093-L17096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17093-L17096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17093-L17096) · [Before (L17023-L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17023-L17026)

```diff
-       h: () => GZ,
-       k: () => yZ,
-       m: () => pZ,
-       o: () => NZ
+       g: () => kh,
+       j: () => vh,
+       l: () => Oh,
+       p: () => Rh
```

#### 1451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17037-L17039` → after: `L17107-L17109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17107-L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17107-L17109) · [Before (L17037-L17039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17037-L17039)

```diff
-       return 0 === ZZ.length || ZZ.length > aZ || QZ.length > sZ ? (console.error(`Not sending game message ${JSON.stringify(ZZ.slice(0,aZ))}: its type must be 1-${aZ} characters and its data's JSON at most ${sZ} (${QZ.length})`), null) : {
-         Py: ZZ,
-         Uy: QZ
+       return 0 === hh.length || hh.length > xh || Bh.length > Vh ? (console.error(`Not sending game message ${JSON.stringify(hh.slice(0,xh))}: its type must be 1-${xh} characters and its data's JSON at most ${Vh} (${Bh.length})`), null) : {
+         ov: hh,
+         Wv: Bh
```

#### 1452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17043` → after: `L17113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17113) · [Before (L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17043)

```diff
-   44527: (ZZ, fZ, QZ) => {
+   44450: (hh, bh, Bh) => {
```

#### 1453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17046` → after: `L17116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17116) · [Before (L17046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17046)

```diff
-       c: () => yZ
+       e: () => vh
```

#### 1454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17048-L17050` → after: `L17118-L17120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17118-L17120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17118-L17120) · [Before (L17048-L17050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17048-L17050)

```diff
-     var aZ = QZ(167),
-       sZ = QZ(10337);
-     const GZ = new Set(sZ.i),
+     var xh = Bh(133),
+       Vh = Bh(10368);
+     const kh = new Set(Vh.h),
```

#### 1455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17057` → after: `L17127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17127) · [Before (L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17057)

```diff
-       return void 0 === sZ && (sZ = `${ZZ}${(0,aZ.o)(fZ)}`, QZ.set(ZZ, sZ)), sZ
+       return void 0 === Vh && (Vh = `${hh}${(0,xh.m)(bh)}`, Bh.set(hh, Vh)), Vh
```

#### 1456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17060` → after: `L17130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17130) · [Before (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17060)

```diff
-   54682: (ZZ, fZ, QZ) => {
+   54794: (hh, bh, Bh) => {
```

#### 1457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17062` → after: `L17132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17132) · [Before (L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17062)

```diff
-       d: () => aZ
+       b: () => xh
```

#### 1458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17065` → after: `L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17135) · [Before (L17065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17065)

```diff
-       qI: 1,
+       CR: 1,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L1-L2)

```diff
- export const id = 82;
- export const ids = [82];
+ export const id = 83;
+ export const ids = [83];
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4)

```diff
-   44488: (ZZ, fZ, QZ) => {
+   10143: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L6-L7` → after: `L6-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L6-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L6-L247) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L6-L7)

```diff
-       d: () => sZ,
-       h: () => gZ
+       e: () => Hh,
+       h: () => wh,
+       l: () => Xh,
+       m: () => Kh,
+       n: () => fh
+     });
+     var xh = Bh(10152),
+       Vh = Bh(1736),
+       kh = Bh(34),
+       Oh = Bh(810),
+       vh = Bh(1493),
+       Zh = Bh(2329),
+       Rh = Bh(10149),
+       nh = Bh(2458),
+       oh = Bh(1729),
+       Wh = Bh(1710);
+ ... (226 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L14` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L254) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L14)

```diff
-       if (fZ.at !== ZZ.length) throw new Error(`msgpack: ${ZZ.length-fZ.at} bytes after the value`);
+       if (bh.at !== hh.length) throw new Error(`msgpack: ${hh.length-bh.at} bytes after the value`);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L92` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L332) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L92)

```diff
-             throw new Error(`msgpack: unknown byte 0x${ZZ.toString(16)} at ${this.at-1}`)
+             throw new Error(`msgpack: unknown byte 0x${hh.toString(16)} at ${this.at-1}`)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L97` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L337) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L97)

```diff
-         if (fZ + ZZ > this.bytes.length) throw new Error(`msgpack: ${ZZ} bytes past the end at ${fZ}`);
+         if (bh + hh > this.bytes.length) throw new Error(`msgpack: ${hh} bytes past the end at ${bh}`);
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L169` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L409) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L169)

```diff
-           throw new Error(`msgpack: ext type ${fZ} of ${ZZ} bytes`)
+           throw new Error(`msgpack: ext type ${bh} of ${hh} bytes`)
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L210` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L450) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L210)

```diff
-               if (Object.getPrototypeOf(ZZ) !== Object.prototype && null !== Object.getPrototypeOf(ZZ)) throw new Error(`msgpack: can't encode a ${null!==(QZ=null===(aZ=ZZ.constructor)||void 0===aZ?void 0:aZ.name)&&void 0!==QZ?QZ:"object"}`);
+               if (Object.getPrototypeOf(hh) !== Object.prototype && null !== Object.getPrototypeOf(hh)) throw new Error(`msgpack: can't encode a ${null!==(Bh=null===(xh=hh.constructor)||void 0===xh?void 0:xh.name)&&void 0!==Bh?Bh:"object"}`);
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L255` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L495) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L255)

```diff
-   55901: (ZZ, fZ, QZ) => {
+   56023: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L261-L268` → after: `L503-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L503-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L503-L511) · [Before (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L261-L268)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(1532),
-       GZ = QZ(10131),
-       pZ = QZ(44488),
-       yZ = QZ(8383),
-       rZ = QZ(42456),
-       NZ = QZ(44697);
-     const gZ = Uint8Array.of(13, ...(0, pZ.h)(aZ.g));
+     var xh = Bh(395),
+       Vh = Bh(1594),
+       kh = Bh(1493),
+       Oh = Bh(10149),
+       vh = Bh(44417),
+       Zh = Bh(8389),
+       Rh = Bh(42398),
+       nh = Bh(44633);
+     const oh = Uint8Array.of(13, ...(0, vh.i)(xh.f));
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L290` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L533) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L290)

```diff
-       } = QZ, yZ = () => (0, NZ.h)(fZ.endpoint, fZ.roomName, fZ.joinOptions, QZ), {
+       } = Bh, vh = () => (0, nh.k)(bh.endpoint, bh.roomName, bh.joinOptions, Bh), {
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L292-L293` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L535-L536) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L292-L293)

```diff
-       } = QZ, gZ = rZ ? null !== (aZ = await rZ.take(pZ)) && void 0 !== aZ ? aZ : await rZ.reserveInstead(yZ, pZ) : await yZ();
-       return (0, sZ.u)(pZ), null === (GZ = ZZ.seatTaken) || void 0 === GZ || GZ.call(ZZ, gZ), qZ(ZZ, fZ.endpoint, gZ, QZ, !1)
+       } = Bh, Rh = Zh ? null !== (xh = await Zh.take(Oh)) && void 0 !== xh ? xh : await Zh.reserveInstead(vh, Oh) : await vh();
+       return (0, kh.w)(Oh), null === (Vh = hh.seatTaken) || void 0 === Vh || Vh.call(hh, Rh), Xh(hh, bh.endpoint, Rh, Bh, !1)
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L297-L298` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L540-L541) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L297-L298)

```diff
-       const pZ = await (0, NZ.e)(fZ, QZ, aZ, GZ);
-       return (0, sZ.u)(GZ.signal), qZ(ZZ, fZ, pZ, GZ, !0)
+       const Oh = await (0, nh.j)(bh, Bh, xh, Vh);
+       return (0, kh.w)(Vh.signal), Xh(hh, bh, Oh, Vh, !0)
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L302` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L545) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L302)

```diff
-       const aZ = (0, NZ.i)(ZZ, fZ);
+       const xh = (0, nh.n)(hh, bh);
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L309` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L552) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L309)

```diff
-       return (null !== (aZ = ZZ.setTimer) && void 0 !== aZ ? aZ : (ZZ, fZ) => {
+       return (null !== (xh = hh.setTimer) && void 0 !== xh ? xh : (hh, bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L320` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L563-L565) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L320)

```diff
-       } = aZ, IZ = vZ(fZ, QZ, aZ);
+       } = xh;
+       vh || (0, Vh.rb)("wasm_socket_asked", performance.now());
+       const Wh = th(bh, Bh, xh);
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L329` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L574) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L329)

```diff
-         oZ = !0, null === (fZ = qZ) || void 0 === fZ || fZ.reject(new rZ.c("the room socket closed before the resume", "closed", ZZ.code))
+         wh = !0, null === (bh = Xh) || void 0 === bh || bh.reject(new Rh.d("the room socket closed before the resume", "closed", hh.code))
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L334-L336` → after: `L579-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L579-L581) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L334-L336)

```diff
-           if (ZZ === (pZ ? yZ.X.Resumed : yZ.X.Activated)) hZ = !0, null === (QZ = qZ) || void 0 === QZ || QZ.resolve();
-           else if (!pZ || ZZ !== yZ.X.ResumeRefused && ZZ !== yZ.X.Activated)
-             if (ZZ === yZ.X.Error) {
+           if (hh === (vh ? Zh.T.Resumed : Zh.T.Activated)) mh = !0, null === (Bh = Xh) || void 0 === Bh || Bh.resolve();
+           else if (!vh || hh !== Zh.T.ResumeRefused && hh !== Zh.T.Activated)
+             if (hh === Zh.T.Error) {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L338` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L583) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L338)

```diff
-               null === (aZ = qZ) || void 0 === aZ || aZ.reject(new rZ.c(`the room refused the join (code ${fZ})`, "roomError", fZ))
+               null === (xh = Xh) || void 0 === xh || xh.reject(new Rh.d(`the room refused the join (code ${bh})`, "roomError", bh))
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L341` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L586) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L341)

```diff
-               null === (sZ = qZ) || void 0 === sZ || sZ.reject(new rZ.c("the room socket closed before the join", "closed", fZ, null, CZ))
+               null === (Vh = Xh) || void 0 === Vh || Vh.reject(new Rh.d("the room socket closed before the join", "closed", bh, null, Th))
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L345` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L590) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L345)

```diff
-             null === (GZ = qZ) || void 0 === GZ || GZ.reject(new rZ.l("the core refused the resume: it held no game"))
+             null === (kh = Xh) || void 0 === kh || kh.reject(new Rh.t("the core refused the resume: it held no game"))
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L352` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L597) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L352)

```diff
-       if (null === bZ) throw cZ(), new rZ.c("the core could not take the room socket", "attach");
+       if (null === Yh) throw ih(), new Rh.d("the core could not take the room socket", "attach");
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L355` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L600) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L355)

```diff
-       const WZ = pZ ? null : new GZ.d((() => {
+       const Lh = vh ? null : new Oh.c((() => {
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L357` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L602) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L357)

```diff
-         null === (fZ = ZZ.flushNet) || void 0 === fZ || fZ.call(ZZ), null === (QZ = qZ) || void 0 === QZ || QZ.reject(new GZ.e(CZ ? "socket" : "socket_unopened"))
+         null === (bh = hh.flushNet) || void 0 === bh || bh.call(hh), null === (Bh = Xh) || void 0 === Bh || Bh.reject(new Oh.d(Th ? "socket" : "socket_unopened"))
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L367-L368` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L612-L613) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L367-L368)

```diff
-         if (SZ = !0, cZ(), pZ && (IZ.removeEventListener("close", nZ), !hZ && !(null !== NZ && void 0 !== NZ && NZ.aborted && (0, sZ.h)(NZ) instanceof rZ.m))) return void(oZ || ZZ.closeSocket(bZ));
-         hZ && ZZ.leaveRoom(bZ) || ZZ.sendRaw(bZ, rZ.g) ? uZ(aZ, (() => {
+         if (ph = !0, ih(), vh && (Wh.removeEventListener("close", lh), !mh && !(null !== nh && void 0 !== nh && nh.aborted && (0, kh.i)(nh) instanceof Rh.u))) return void(wh || hh.closeSocket(Yh));
+         mh && hh.leaveRoom(Yh) || hh.sendRaw(Yh, Rh.n) ? fh(xh, (() => {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L370` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L615) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L370)

```diff
-         }), rZ.d) : ZZ.closeSocket(bZ)
+         }), Rh.h) : hh.closeSocket(Yh)
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L377` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L622) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L377)

```diff
-             QZ((0, sZ.h)(NZ))
+             Bh((0, kh.i)(nh))
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L410` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L655) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L410)

```diff
-         const sZ = vZ(ZZ, await (0, NZ.e)(ZZ, fZ, QZ, aZ), aZ);
+         const Vh = th(hh, await (0, nh.j)(hh, bh, Bh, xh), xh);
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L414` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L659) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L414)

```diff
-           }), rZ.d);
+           }), Rh.h);
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L416` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L661) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L416)

```diff
-             sZ.send(rZ.g)
+             Vh.send(Rh.n)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L1-L2)

```diff
- export const id = 83;
- export const ids = [83];
+ export const id = 84;
+ export const ids = [84];
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4)

```diff
-   39567: (ZZ, fZ, QZ) => {
+   14125: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9)

```diff
-       if (!fZ.ok) throw new Error(`Fetching ${ZZ} failed: HTTP ${fZ.status}`);
+       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L14)

```diff
-       b: () => aZ
+       c: () => xh
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17)

```diff
-   44548: (ZZ, fZ, QZ) => {
+   44473: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L20)

```diff
-       probeWebgl2AheadOfJoin: () => uZ.R,
+       probeWebgl2AheadOfJoin: () => th.$,
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L24-L38` → after: `L24-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L24-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L24-L38) · [Before (L24-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L24-L38)

```diff
-     var aZ = QZ(3416),
-       sZ = QZ(44596),
-       GZ = QZ(1493),
-       pZ = QZ(44573),
-       yZ = QZ(44553),
-       rZ = QZ(1621),
-       NZ = QZ(42254),
-       gZ = (QZ(42411), QZ(44566)),
-       IZ = QZ(42766),
-       CZ = QZ(39567),
-       KZ = QZ(3180),
-       vZ = QZ(3079),
-       uZ = QZ(42249),
-       qZ = QZ(44594),
-       zZ = QZ(42213);
+     var xh = Bh(4033),
+       Vh = Bh(44525),
+       kh = Bh(1445),
+       Oh = Bh(44504),
+       vh = Bh(44481),
+       Zh = Bh(1600),
+       Rh = Bh(42209),
+       nh = (Bh(42348), Bh(44495)),
+       oh = Bh(42730),
+       Wh = Bh(14125),
+       Th = Bh(3171),
+       Hh = Bh(3062),
+       th = Bh(42200),
+       fh = Bh(44519),
+       Xh = Bh(42176);
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L49)

```diff
-         const ZZ = await (0, uZ.P)();
+         const hh = await (0, th.Z)();
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L51-L52` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L51-L52) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L51-L52)

```diff
-         if ((0, NZ.D)(ZZ)) return (0, uZ.T)("none"), void WZ("none");
-         (0, uZ.T)(ZZ.backend);
+         if ((0, Rh.y)(hh)) return (0, th.bb)("none"), void Qh("none");
+         (0, th.bb)(hh.backend);
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L55-L56)

```diff
-         const QZ = "unloaded" === (0, aZ.v)();
-         if (QZ && (0, uZ.n)(), !await (0, qZ.c)(fZ)) return void console.warn(`${hZ} the join's early wasm load failed: the boot loads the client itself`);
+         const Bh = "unloaded" === (0, xh.s)();
+         if (Bh && (0, th.n)(), !await (0, fh.d)(bh)) return void console.warn(`${Kh} the join's early wasm load failed: the boot loads the client itself`);
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L58)

```diff
-         const GZ = (0, sZ.o)(fZ.name);
+         const kh = (0, Vh.n)(bh.name);
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L64)

```diff
-         }) : console.warn(`${hZ} the join's wasm load left no record of how it compiled ${fZ.name}`)
+         }) : console.warn(`${Kh} the join's wasm load left no record of how it compiled ${bh.name}`)
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L66)

```diff
-         console.warn(`${hZ} the join's early wasm load did not start: the boot loads the client itself`, ZZ)
+         console.warn(`${Kh} the join's early wasm load did not start: the boot loads the client itself`, hh)
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L88)

```diff
-         const aZ = null !== (fZ = ZZ.joinStarted) && void 0 !== fZ ? fZ : () => !1;
+         const xh = null !== (bh = hh.joinStarted) && void 0 !== bh ? bh : () => !1;
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L90)

```diff
-         if ((0, GZ.d)()) {
+         if ((0, kh.b)()) {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L103)

```diff
-             ahead: (0, sZ.l)(),
+             ahead: (0, Vh.j)(),
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L114-L117` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L114-L117) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L114-L117)

```diff
-         if ((0, KZ.l)()) return "ios_low_memory";
-         const GZ = !(0, uZ.g)(),
-           pZ = await (0, uZ.j)();
-         return null === pZ ? "no_build" : ZZ() ? "join_first" : "unloaded" !== (0, aZ.v)() ? "load_started" : (bZ = {
+         if ((0, Th.j)()) return "ios_low_memory";
+         const kh = !(0, th.f)(),
+           Oh = await (0, th.k)();
+         return null === Oh ? "no_build" : hh() ? "join_first" : "unloaded" !== (0, xh.s)() ? "load_started" : (ih = {
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L120-L121` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L120-L121) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L120-L121)

```diff
-         }, await (0, sZ.g)([pZ, yZ.f], fZ, QZ), pZ.name)
-       })().catch((ZZ => (console.warn(`${hZ} the compile ahead of the join did not start: the join loads the client itself`, ZZ), "failed"))), nZ
+         }, await (0, Vh.e)([Oh, vh.f], bh, Bh), Oh.name)
+       })().catch((hh => (console.warn(`${Kh} the compile ahead of the join did not start: the join loads the client itself`, hh), "failed"))), wh
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L135-L136` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L135-L136) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L135-L136)

```diff
-             const ZZ = await fetch((0, vZ.c)("static/js/vulf6.wasmJoinFiles.json"), {
-               ...vZ.b,
+             const hh = await fetch((0, Hh.g)("static/js/vzkonn.wasmJoinFiles.json"), {
+               ...Hh.d,
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L139-L140)

```diff
-             if (ZZ.ok && /\bno-store\b/.test(null !== (QZ = ZZ.headers.get("Cache-Control")) && void 0 !== QZ ? QZ : "")) return "no_store";
-             fZ = await (0, vZ.d)(ZZ)
+             if (hh.ok && /\bno-store\b/.test(null !== (Bh = hh.headers.get("Cache-Control")) && void 0 !== Bh ? Bh : "")) return "no_store";
+             bh = await (0, Hh.j)(hh)
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L142)

```diff
-             return console.warn(`${hZ} the join's chunk list did not load: the join downloads its chunks itself`, sZ), ZZ() ? "join_first" : "list_failed"
+             return console.warn(`${Kh} the join's chunk list did not load: the join downloads its chunks itself`, Vh), hh() ? "join_first" : "list_failed"
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L147-L149` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L147-L149) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L147-L149)

```diff
-             const ZZ = (0, vZ.c)(GZ);
-             aZ ? MZ(ZZ) : (0, CZ.b)(ZZ).catch((fZ => {
-               console.warn(`${hZ} prefetching ${ZZ} failed`, fZ)
+             const hh = (0, Hh.g)(kh);
+             xh ? Ih(hh) : (0, Wh.c)(hh).catch((bh => {
+               console.warn(`${Kh} prefetching ${hh} failed`, bh)
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L155-L157` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L155-L157) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L155-L157)

```diff
-         const aZ = [(0, CZ.b)((0, zZ.g)())];
-         (0, zZ.c)(fZ) && aZ.push((0, CZ.b)((0, zZ.h)()));
-         "undefined" !== typeof WebAssembly && ((0, gZ.e)(), aZ.push((0, pZ.h)(yZ.b)));
+         const xh = [(0, Wh.c)((0, Xh.d)())];
+         (0, Xh.c)(bh) && xh.push((0, Wh.c)((0, Xh.f)()));
+         "undefined" !== typeof WebAssembly && ((0, nh.d)(), xh.push((0, Oh.i)(vh.c)));
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L159)

```diff
-       }(ZZ, fZ).catch((ZZ => (console.warn(`${hZ} the prefetch failed: the join downloads the client itself`, ZZ), "failed"))), oZ
+       }(hh, bh).catch((hh => (console.warn(`${Kh} the prefetch failed: the join downloads the client itself`, hh), "failed"))), mh
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L167)

```diff
-   42766: (ZZ, fZ, QZ) => {
+   42730: (hh, bh, Bh) => {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L171)

```diff
-     var aZ = QZ(1621);
+     var xh = Bh(1600);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (187 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1-L2)

```diff
- export const id = 84;
- export const ids = [84];
+ export const id = 85;
+ export const ids = [85, 361];
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L4)

```diff
-   55077: (ZZ, fZ, QZ) => {
+   55222: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L7)

```diff
-       i: () => pZ
+       h: () => Oh
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L9)

```diff
-     var aZ = QZ(3988);
+     var xh = Bh(4609);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L41)

```diff
-           case aZ.d.OneOne:
+           case xh.b.OneOne:
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L43)

```diff
-           case aZ.d.Multiply:
+           case xh.b.Multiply:
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L61)

```diff
-   39872: (ZZ, fZ, QZ) => {
+   39837: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L63-L65` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L63-L65) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L63-L65)

```diff
-       d: () => NZ,
-       f: () => rZ,
-       i: () => yZ
+       e: () => Rh,
+       g: () => Zh,
+       h: () => vh
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L67)

```diff
-     var aZ = QZ(155);
+     var xh = Bh(119);
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L75)

```diff
-       return null !== (fZ = (0, aZ.e)(GZ, ZZ)) && void 0 !== fZ ? fZ : null
+       return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L80)

```diff
-       return null !== (fZ = (0, aZ.e)(pZ, ZZ)) && void 0 !== fZ ? fZ : null
+       return null !== (bh = (0, xh.c)(Oh, hh)) && void 0 !== bh ? bh : null
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L88)

```diff
-   42688: (ZZ, fZ, QZ) => {
+   42648: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L91)

```diff
-       g: () => GZ
+       e: () => kh
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L101)

```diff
-       return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       return null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L104)

```diff
-   42092: (ZZ, fZ, QZ) => {
+   42033: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L107-L108` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L107-L108) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L107-L108)

```diff
-       h: () => sZ,
-       k: () => pZ
+       e: () => Vh,
+       g: () => Oh
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L115)

```diff
-       let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
+       let [Vh, Oh] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [hh, bh], vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh, Zh = Math.min(Number.isFinite(Bh) && Bh > 0 ? Bh : 1, kh);
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L120)

```diff
-   55056: (ZZ, fZ, QZ) => {
+   55206: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L122-L125` → after: `L122-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L122-L125) · [Before (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L122-L125)

```diff
-       WasmPreviewHost: () => GQ,
-       pageBuiltInAnimationPack: () => CZ,
-       pagePreviews: () => bf,
-       previewModule: () => Cf
+       fetchAndDecode: () => vh,
+       gunzipped: () => Oh,
+       moduleBuild: () => kh,
+       reportDataLoadFailureLater: () => Zh
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L127-L128` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L127) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L127-L128)

```diff
-     var aZ = QZ(3420),
-       sZ = QZ(475);
+     var xh = Bh(423);
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L134` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L133) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L134)

```diff
-         client: String(sZ.d)
+         client: String(xh.c)
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L138` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L137) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L138)

```diff
-         fZ.wasm = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.fK()) && void 0 !== QZ ? QZ : fZ.wasm
+         bh.wasm = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.nT()) && void 0 !== Bh ? Bh : bh.wasm
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L147` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L146) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L147)

```diff
-         } = await QZ.e(329).then((() => QZ(43203)));
+         } = await Bh.e(332).then((() => Bh(43112)));
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L155` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L176) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L155)

```diff
-       Promise.resolve().then((() => QZ(42360))).then((QZ => {
+       Promise.all([Bh.e(106), Bh.e(308), Bh.e(152), Bh.e(172)]).then((() => Bh(42302))).then((Bh => {
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L161` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L182) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L161)

```diff
-         console.warn(`${GZ} ${ZZ} didn't load, and the report couldn't be sent`, aZ.error, fZ)
+         console.warn(`${Vh} ${hh} didn't load, and the report couldn't be sent`, xh.error, bh)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L182` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L213) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L182)

```diff
-           if (ZZ.yR(this.setBytes)) return void this.resolveSet(this.setBytes);
+           if (hh.I6(this.setBytes)) return void this.resolveSet(this.setBytes);
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L186-L208` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L217-L218) · [Before (L186-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L186-L208)

```diff
-           QZ = pZ(ZZ),
-           aZ = await async function(ZZ, fZ) {
-             let QZ;
-             try {
-               QZ = await ZZ()
-             } catch (aZ) {
-               return {
-                 stage: "fetch",
-                 error: aZ
-               }
-             }
-             try {
-               return fZ(QZ) ? null : {
-                 stage: "decode",
-                 error: null
-               }
- ... (7 more removed lines; see GitHub link above)
+           Bh = (0, Vh.moduleBuild)(hh),
+           xh = await (0, Vh.fetchAndDecode)((() => this.deps.fetch()), (Bh => {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L210` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L220) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L210)

```diff
-             const aZ = ZZ.yR(QZ);
+             const xh = hh.I6(Bh);
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L229` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L239) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L229)

```diff
-         fetch: async () => yZ(await (0, aZ.v)(KZ(), {
+         fetch: async () => (0, Vh.gunzipped)(await (0, xh.I)(Rh(), {
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L233` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L243) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L233)

```diff
-           rZ("builtInAnimations", KZ(), ZZ, fZ)
+           (0, Vh.reportDataLoadFailureLater)("builtInAnimations", Rh(), hh, bh)
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L242` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L252) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L242)

```diff
-       return QZ(55063)
+       return Bh(55209)
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L244-L245` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L254-L255) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L244-L245)

```diff
-     var vZ = QZ(3416),
-       uZ = QZ(1514),
+     var nh = Bh(4033),
+       oh = Bh(1473),
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L247` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L257) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L247)

```diff
-       zZ = QZ(7422);
+       Th = Bh(7456);
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L251` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L261) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L251)

```diff
-       return `previewDraws${ZZ}`
+       return `previewDraws${hh}`
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L271` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L281) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L271)

```diff
-         "shown" === fZ ? this.shownAt ??= ZZ : this.heldAt ??= ZZ;
+         "shown" === bh ? this.shownAt ??= hh : this.heldAt ??= hh;
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L281-L282` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L291-L292) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L281-L282)

```diff
-           aZ = QZ ? this.heldAt : null !== (ZZ = this.shownAt) && void 0 !== ZZ ? ZZ : this.heldAt;
-         this.log(QZ ? "held" : "shown", null !== aZ && void 0 !== aZ ? aZ : this.openedAt, null !== fZ && void 0 !== fZ ? fZ : "no renderer note in 5 s")
+           xh = Bh ? this.heldAt : null !== (hh = this.shownAt) && void 0 !== hh ? hh : this.heldAt;
+         this.log(Bh ? "held" : "shown", null !== xh && void 0 !== xh ? xh : this.openedAt, null !== bh && void 0 !== bh ? bh : "no renderer note in 5 s")
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L287` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L297) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L287)

```diff
-         void 0 !== aZ && (aZ[oZ(this.id)] = hZ), (0, qZ.i)("preview", `${ZZ} ${this.id} after ${Math.round(fZ-this.openedAt)} ms: ${QZ}`)
+         void 0 !== xh && (xh[th(this.id)] = Hh), (0, Wh.h)("preview", `${hh} ${this.id} after ${Math.round(bh-this.openedAt)} ms: ${Bh}`)
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L297-L325` → after: `L307-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L307-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L307-L336) · [Before (L297-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L297-L325)

```diff
-     var cZ = QZ(1024),
-       bZ = QZ(7156),
-       AZ = QZ(5143),
-       WZ = QZ(1018),
-       SZ = QZ(2464),
-       LZ = QZ(8383),
-       eZ = QZ(42254),
-       MZ = QZ(42302),
-       XZ = QZ(44733),
-       dZ = QZ(44816),
-       EZ = (QZ(42411), QZ(42087));
-     var tZ = QZ(42496),
-       iZ = QZ(42505),
-       HZ = QZ(42508),
-       PZ = QZ(42270),
-       UZ = QZ(44795),
- ... (13 more removed lines; see GitHub link above)
+     var Kh = Bh(981),
+       mh = Bh(7220),
+       wh = Bh(5395),
+       lh = Bh(979),
+       Ch = Bh(2510),
+       ih = Bh(8389),
+       Yh = Bh(42209),
+       Qh = Bh(42248),
+       Lh = Bh(44672),
+       ph = Bh(44761),
+       dh = (Bh(42348), Bh(42027));
+     var Ih = Bh(42435),
+       Jh = Bh(42446),
+       Sh = Bh(42448),
+       ah = Bh(42221),
+       Nh = Bh(44737),
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L342-L344` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L353-L355) · [Before (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L342-L344)

```diff
-         QZ = (0, eZ.qb)(ZZ),
-         aZ = (0, eZ.A)(ZZ);
-       return null !== QZ && null !== aZ && "function" === typeof fZ.aT && "function" === typeof fZ.eT && "function" === typeof fZ.pR && "function" === typeof fZ.rR ? fZ : null
+         Bh = (0, Yh.bb)(hh),
+         xh = (0, Yh.x)(hh);
+       return null !== Bh && null !== xh && "function" === typeof bh.WE && "function" === typeof bh.lE && "function" === typeof bh.w6 && "function" === typeof bh.u6 ? bh : null
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L348` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L359) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L348)

```diff
-       return QZ(55068)
+       return Bh(55214)
```
