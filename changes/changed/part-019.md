# Changed — Bundle Modifications Report (Part 019 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `19 / 106` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (2840 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 622. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6560` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5835) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6560)

```diff
-         null !== mI && (this.rigFrame++, EI = mI.apply((II + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.kU, this.writeRigNodePosition, JI)), this.paused = !1, this.pausedDt = 0;
+         null !== HO && (this.rigFrame++, IO = HO.apply((OO + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.kF, this.writeRigNodePosition, DO)), this.paused = !1, this.pausedDt = 0;
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6564` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5839) · [Before (L6564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6564)

```diff
-           if (!rI.thinNode.ImI) {
+           if (!SO.thinNode.tSO) {
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6571` → after: `L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5846) · [Before (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6571)

```diff
-           null !== II && 0 !== II.rotation.length ? this.renderNodeAnimatedRotation(rI, pI) : rI.isRotDirty && this.flushNodeRotation(rI, pI), null !== II && 0 !== II.position.length ? this.renderNodeAnimatedPosition(rI, pI) : rI.isPosDirty && this.flushNodePosition(rI, pI), null … [truncated]
+           null !== OO && 0 !== OO.rotation.length ? this.renderNodeAnimatedRotation(SO, TO) : SO.isRotDirty && this.flushNodeRotation(SO, TO), null !== OO && 0 !== OO.position.length ? this.renderNodeAnimatedPosition(SO, TO) : SO.isPosDirty && this.flushNodePosition(SO, TO), null … [truncated]
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6585` → after: `L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5860) · [Before (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6585)

```diff
-           if (pI.Tx(II), !pI.hasCurrentAnimationFinished()) {
+           if (TO.fL(OO), !TO.hasCurrentAnimationFinished()) {
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6590` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5865) · [Before (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6590)

```diff
-           rI.qi !== mI.j.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(rI, iI), this.stopAnimation(iI)) : (pI.rewindPastLoops(), this.rewindNodeAnimationTimelines(rI, iI), JI = !0)
+           SO.kT !== HO.g.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(SO, MO), this.stopAnimation(MO)) : (TO.rewindPastLoops(), this.rewindNodeAnimationTimelines(SO, MO), DO = !0)
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6596` → after: `L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5871) · [Before (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6596)

```diff
-           Zi: iI
+           aT: MO
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6606` → after: `L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5881) · [Before (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6606)

```diff
-           Zi: iI
+           aT: MO
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6628` → after: `L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5903) · [Before (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6628)

```diff
-               II[0] = JI[0], II[1] = JI[1], II[2] = JI[2], xI(rI, this.thinInstMgr, this.kU)
+               OO[0] = DO[0], OO[1] = DO[1], OO[2] = DO[2], LO(SO, this.thinInstMgr, this.kF)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6634` → after: `L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5909) · [Before (L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6634)

```diff
-           iI = JI ? VI : this.getAliasedNodeName(II);
+           MO = DO ? iO : this.getAliasedNodeName(OO);
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6638` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5913) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6638)

```diff
-         const rI = JI ? bI : this.thinInstMgr.getNamedNodeOrNull(this.kU, iI);
+         const SO = DO ? YO : this.thinInstMgr.getNamedNodeOrNull(this.kF, MO);
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6650` → after: `L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5925) · [Before (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6650)

```diff
-             return [EI, null === pI ? null : null !== (JI = null === gI || void 0 === gI || null === (iI = gI.Zi) || void 0 === iI ? void 0 : iI[pI]) && void 0 !== JI ? JI : null]
+             return [IO, null === TO ? null : null !== (DO = null === uO || void 0 === uO || null === (MO = uO.aT) || void 0 === MO ? void 0 : MO[TO]) && void 0 !== DO ? DO : null]
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6652` → after: `L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5927) · [Before (L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6652)

```diff
-           EI = this.thinInstMgr.YG(this.kU, JI),
+           IO = this.thinInstMgr.fW(this.kF, DO),
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6658` → after: `L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5933) · [Before (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6658)

```diff
-           restRotation: this.thinInstMgr.getRestRotation(this.kU, JI),
+           restRotation: this.thinInstMgr.getRestRotation(this.kF, DO),
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6694` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5969) · [Before (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6694)

```diff
-         return null !== (JI = null === (iI = this.nodeNameAliases) || void 0 === iI ? void 0 : iI[II]) && void 0 !== JI ? JI : II
+         return null !== (DO = null === (MO = this.nodeNameAliases) || void 0 === MO ? void 0 : MO[OO]) && void 0 !== DO ? DO : OO
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6700` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L5975) · [Before (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6700)

```diff
-           null !== EI && (EI.animationByType[JI] = iI === mI.e.Start && null !== (pI = II[rI]) && void 0 !== pI ? pI : null, this.updateCurrentNodeAnimation(EI), EI.currentAnimationType === JI && (EI.rotAnimationIndex = 0, EI.posAnimationIndex = 0, EI.scaleAnimationIndex = 0))
+           null !== IO && (IO.animationByType[DO] = MO === HO.b.Start && null !== (TO = OO[SO]) && void 0 !== TO ? TO : null, this.updateCurrentNodeAnimation(IO), IO.currentAnimationType === DO && (IO.rotAnimationIndex = 0, IO.posAnimationIndex = 0, IO.scaleAnimationIndex = 0))
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6741` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6016) · [Before (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6741)

```diff
-             MI = EI.Ci,
+             aO = IO.PT,
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6743-L6745` → after: `L6018-L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6018-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6018-L6020) · [Before (L6743-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6743-L6745)

```diff
-             xI = EI.ni;
-           switch (EI.ci) {
-             case mI.i.Linear: {
+             LO = IO.ET;
+           switch (IO.zT) {
+             case HO.f.Linear: {
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6755` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6030) · [Before (L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6755)

```diff
-             case mI.i.CatmullRomSpline: {
+             case HO.f.CatmullRomSpline: {
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6769-L6771` → after: `L6044-L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6044-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6044-L6046) · [Before (L6769-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6769-L6771)

```diff
-                   Ni: EI,
-                   Ai: gI
-                 } = MI[mI], uI = Number.isFinite(EI) ? EI : 0, xI = Number.isFinite(gI) ? gI : 0;
+                   XT: IO,
+                   pT: uO
+                 } = aO[HO], QO = Number.isFinite(IO) ? IO : 0, LO = Number.isFinite(uO) ? uO : 0;
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6777-L6778` → after: `L6052-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6052-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6052-L6053) · [Before (L6777-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6777-L6778)

```diff
-               const II = EI.ci;
-               throw new Error(`Unimplemented lerp mode: ${II}`)
+               const OO = IO.zT;
+               throw new Error(`Unimplemented lerp mode: ${OO}`)
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6801-L6803` → after: `L6076-L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6076-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6076-L6078) · [Before (L6801-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6801-L6803)

```diff
-         const EI = null !== JI ? pI.d.computeShortestRotation(II.currentRotX, JI) : 0,
-           gI = null !== iI ? pI.d.computeShortestRotation(II.currentRotY, iI) : 0,
-           wI = null !== rI ? pI.d.computeShortestRotation(II.currentRotZ, rI) : 0,
+         const IO = null !== DO ? TO.e.computeShortestRotation(OO.currentRotX, DO) : 0,
+           uO = null !== MO ? TO.e.computeShortestRotation(OO.currentRotY, MO) : 0,
+           kO = null !== SO ? TO.e.computeShortestRotation(OO.currentRotZ, SO) : 0,
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6826` → after: `L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6101) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6826)

```diff
-         this.thinInstMgr.setNodeRotationEuler(this.kU, JI, iI + mI, pI + EI, rI + gI)
+         this.thinInstMgr.setNodeRotationEuler(this.kF, DO, MO + HO, TO + IO, SO + uO)
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6833` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6108) · [Before (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6833)

```diff
-         this.thinInstMgr.setNodePosition(this.kU, II.thinNodeIndex, JI, iI, pI)
+         this.thinInstMgr.setNodePosition(this.kF, OO.thinNodeIndex, DO, MO, TO)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6837-L6839` → after: `L6112-L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6112-L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6112-L6114) · [Before (L6837-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6837-L6839)

```diff
-           lk: JI,
-           ZrI: iI
-         } = this, pI = void 0 === JI || void 0 === iI ? void 0 : JI.nC.x_(iI);
+           yg: DO,
+           gSO: MO
+         } = this, TO = void 0 === DO || void 0 === MO ? void 0 : DO.pU.wG(MO);
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6841` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6116) · [Before (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6841)

```diff
-         const rI = JI.nC.zB(iI).p_,
+         const SO = DO.pU.tV(MO).GV,
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6854` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6129) · [Before (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6854)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.Pi = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.TT = 1
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6857` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6132) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6857)

```diff
-         this.currentAnimationScript = II, this.elapsedAnimationTimeMs = JI * II.Hi, this.elapsedAnimationTimeFraction = JI, this.Pi = iI
+         this.currentAnimationScript = OO, this.elapsedAnimationTimeMs = DO * OO.uT, this.elapsedAnimationTimeFraction = DO, this.TT = MO
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6860` → after: `L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6135) · [Before (L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6860)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.Pi = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.TT = 1
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6869` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6144) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6869)

```diff
-         this.Pi = II
+         this.TT = OO
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6874-L6875` → after: `L6149-L6150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6149-L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6149-L6150) · [Before (L6874-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6874-L6875)

```diff
-           Hi: JI,
-           qi: iI
+           uT: DO,
+           kT: MO
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6877` → after: `L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6152) · [Before (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6877)

```diff
-         this.elapsedAnimationTimeMs += II * this.Pi, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / JI, this.elapsedAnimationTimeFraction >= 1 && iI !== mI.j.LoopOnLastFrame && (this.elapsedAnimationTimeMs = JI, this.elapsedAnimationTimeFraction = 1)
+         this.elapsedAnimationTimeMs += OO * this.TT, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / DO, this.elapsedAnimationTimeFraction >= 1 && MO !== HO.g.LoopOnLastFrame && (this.elapsedAnimationTimeMs = DO, this.elapsedAnimationTimeFraction = 1)
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6881` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6156) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6881)

```diff
-           Hi: II
+           uT: OO
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6887` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6162) · [Before (L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6887)

```diff
-         return this.elapsedAnimationTimeFraction >= 1 && (null === (II = this.currentAnimationScript) || void 0 === II ? void 0 : II.qi) !== mI.j.HoldOnLastFrame
+         return this.elapsedAnimationTimeFraction >= 1 && (null === (OO = this.currentAnimationScript) || void 0 === OO ? void 0 : OO.kT) !== HO.g.HoldOnLastFrame
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6903` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6178) · [Before (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6903)

```diff
-   45268: (II, JI, iI) => {
+   44756: (OO, DO, MO) => {
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6906-L6907` → after: `L6181-L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6181-L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6181-L6182) · [Before (L6906-L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6906-L6907)

```diff
-       i: () => DI,
-       j: () => eI,
+       h: () => PO,
+       k: () => zO,
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6910-L6912` → after: `L6185-L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6185-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6185-L6187) · [Before (L6910-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6910-L6912)

```diff
-     var pI = iI(44021),
-       rI = iI(45278),
-       mI = iI(45273);
+     var TO = MO(43627),
+       SO = MO(44767),
+       HO = MO(44762);
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6916-L6919` → after: `L6191-L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6191-L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6191-L6194) · [Before (L6916-L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6916-L6919)

```diff
-         position: new pI.j,
-         rotation: new pI.j,
-         Gx: new pI.j,
-         quaternion: new pI.e,
+         position: new TO.k,
+         rotation: new TO.k,
+         yL: new TO.k,
+         quaternion: new TO.g,
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6923-L6928` → after: `L6198-L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6198-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6198-L6203) · [Before (L6923-L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6923-L6928)

```diff
-     const gI = new pI.j(-.18, -.66, .48),
-       wI = new pI.j(.4, 1.25, Math.PI + .9),
-       MI = new pI.j(-.12, .12, .12),
-       uI = new pI.d,
-       xI = new pI.d,
-       kI = pI.d.Identity();
+     const uO = new TO.k(-.18, -.66, .48),
+       kO = new TO.k(.4, 1.25, Math.PI + .9),
+       aO = new TO.k(-.12, .12, .12),
+       QO = new TO.e,
+       LO = new TO.e,
+       gO = TO.e.Identity();
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6931` → after: `L6206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6206) · [Before (L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6931)

```diff
-       return pI.d.RotationYawPitchRollToRef(II.y, II.x, II.z, uI), pI.d.RotationYawPitchRollToRef(JI[1], JI[0], JI[2], xI), rI.d.matMulToRef(xI, uI, kI), pI.e.FromRotationMatrixToRef(kI, iI)
+       return TO.e.RotationYawPitchRollToRef(OO.y, OO.x, OO.z, QO), TO.e.RotationYawPitchRollToRef(DO[1], DO[0], DO[2], LO), SO.e.matMulToRef(LO, QO, gO), TO.g.FromRotationMatrixToRef(gO, MO)
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6943` → after: `L6218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6218) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6943)

```diff
-         Gx: EI
+         yL: IO
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6945-L6947` → after: `L6220-L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6220-L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6220-L6222) · [Before (L6945-L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6945-L6947)

```diff
-       if (iI.usesQuaternion = !1, "Gun" === II.type) return pI.WU(gI), rI.WU(wI), void EI.WU(MI);
-       const [uI, xI, kI] = null !== JI && void 0 !== JI ? JI : [0, 0, 0], eI = (0, mI.b)(II.type), DI = eI ? 2.25 : 1.35, LI = eI ? 0 : .08;
-       if ("TwoDTool" === II.type || II.holdAsAiming) pI.WiI(uI, -.48 + xI, .24 + kI + LI), EI.WiI(.19 * DI, -.19 * DI, .19 * DI), II.holdAsAiming ? rI.WiI(.4 + Math.PI, 1.25, Math.PI / 2) : rI.WiI(Math.PI, Math.PI / 2, .35 * Math.PI);
+       if (MO.usesQuaternion = !1, "Gun" === OO.type) return TO.lF(uO), SO.lF(kO), void IO.lF(aO);
+       const [QO, LO, gO] = null !== DO && void 0 !== DO ? DO : [0, 0, 0], zO = (0, HO.e)(OO.type), PO = zO ? 2.25 : 1.35, xO = zO ? 0 : .08;
+       if ("TwoDTool" === OO.type || OO.holdAsAiming) TO.EMO(QO, -.48 + LO, .24 + gO + xO), IO.EMO(.19 * PO, -.19 * PO, .19 * PO), OO.holdAsAiming ? SO.EMO(.4 + Math.PI, 1.25, Math.PI / 2) : SO.EMO(Math.PI, Math.PI / 2, .35 * Math.PI);
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6949` → after: `L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6224) · [Before (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6949)

```diff
-         pI.WiI(uI, -.72 + xI, .18 + kI + LI);
+         TO.EMO(QO, -.72 + LO, .18 + gO + xO);
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6951` → after: `L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6226) · [Before (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6951)

```diff
-         EI.WiI(II, II, II), rI.WiI(eI ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
+         IO.EMO(OO, OO, OO), SO.EMO(zO ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6956` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6231) · [Before (L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6956)

```diff
-   45282: (II, JI, iI) => {
+   44772: (OO, DO, MO) => {
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6960-L6962` → after: `L6235-L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6235-L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6235-L6237) · [Before (L6960-L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6960-L6962)

```diff
-     var pI = iI(44021);
-     const rI = new pI.e,
-       mI = new pI.j;
+     var TO = MO(43627);
+     const SO = new TO.g,
+       HO = new TO.k;
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6966` → after: `L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6241) · [Before (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6966)

```diff
-       const gI = JI instanceof pI.e ? JI : pI.e.RotationYawPitchRollToRef(JI.y, JI.x, JI.z, rI);
+       const uO = DO instanceof TO.g ? DO : TO.g.RotationYawPitchRollToRef(DO.y, DO.x, DO.z, SO);
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6970` → after: `L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6245) · [Before (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6970)

```diff
-   45291: (II, JI, iI) => {
+   44785: (OO, DO, MO) => {
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6972` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6247) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6972)

```diff
-       d: () => nI,
+       c: () => AO,
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6974` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6249) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6974)

```diff
-       i: () => AI,
+       h: () => yO,
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6977-L6981` → after: `L6252-L6256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6252-L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6252-L6256) · [Before (L6977-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6977-L6981)

```diff
-     iI(45254);
-     var pI = iI(3445),
-       rI = iI(784),
-       mI = iI(441);
-     iI(19);
+     MO(44742);
+     var TO = MO(3320),
+       SO = MO(675),
+       HO = MO(372);
+     MO(18);
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6996` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6271) · [Before (L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L6996)

```diff
-         if (null !== rI.kU)
+         if (null !== SO.kF)
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7005` → after: `L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6280) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7005)

```diff
-         if (null === rI.kU || null === (pI = rI.hideOnArmourPartsEquip) || void 0 === pI || !pI.length) continue;
+         if (null === SO.kF || null === (TO = SO.hideOnArmourPartsEquip) || void 0 === TO || !TO.length) continue;
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7007-L7018` → after: `L6282-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6282-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6282-L6293) · [Before (L7007-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7007-L7018)

```diff
-         II.setVisibility(rI.kU, !mI)
-       }
-     }
-     var MI = iI(45554),
-       uI = iI(3366),
-       xI = iI(468),
-       kI = iI(45296),
-       eI = iI(45423),
-       PI = iI(45602),
-       DI = iI(45676),
-       LI = iI(45682),
-       XI = iI(1696);
+         OO.setVisibility(SO.kF, !HO)
+       }
+     }
+     var aO = MO(45046),
+       QO = MO(3269),
+       LO = MO(390),
+       gO = MO(44788),
+       zO = MO(44944),
+       EO = MO(45076),
+       PO = MO(45146),
+       xO = MO(45153),
+       XO = MO(1627);
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7023` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6298) · [Before (L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7023)

```diff
-         Px: !1
+         LL: !1
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7031` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6306) · [Before (L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7031)

```diff
-       } = pI, EI = (0, eI.m)(rI, mI);
+       } = TO, IO = (0, zO.i)(SO, HO);
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7033-L7034` → after: `L6308-L6309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6308-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6308-L6309) · [Before (L7033-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7033-L7034)

```diff
-       const gI = (0, kI.h)(rI, mI);
-       HI.has(gI) || (HI.add(gI), yI(II, rI, mI, (0, eI.h)(pI), 0))
+       const uO = (0, gO.i)(SO, HO);
+       pO.has(uO) || (pO.add(uO), UO(OO, SO, HO, (0, zO.g)(TO), 0))
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7038` → after: `L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6313) · [Before (L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7038)

```diff
-       (0, eI.i)(II, JI, iI, rI).then((II => {
+       (0, zO.h)(OO, DO, MO, SO).then((OO => {
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7040-L7042` → after: `L6315-L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6315-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6315-L6317) · [Before (L7040-L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7040-L7042)

```diff
-           const rI = (0, pI.h)(),
-             mI = rI.ox.PU,
-             EI = rI.nC.hrI(rI.nC.names.meshAttachments);
+           const SO = (0, TO.f)(),
+             HO = SO.YL.jF,
+             IO = SO.pU.QSO(SO.pU.names.meshAttachments);
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7045` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6320) · [Before (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7045)

```diff
-             const EI = null !== (gI = null === (MI = rI.nC.x_(pI.ZrI)) || void 0 === MI ? void 0 : MI.kU) && void 0 !== gI ? gI : null;
+             const IO = null !== (uO = null === (aO = SO.pU.wG(TO.gSO)) || void 0 === aO ? void 0 : aO.kF) && void 0 !== uO ? uO : null;
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7047` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6322) · [Before (L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7047)

```diff
-               for (const rI of pI.attachments) rI.modelGlb === JI && rI.texture === iI && null === rI.kU && cI(pI, EI, II, rI);
+               for (const SO of TO.attachments) SO.modelGlb === DO && SO.texture === MO && null === SO.kF && sO(TO, IO, OO, SO);
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7049` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6324) · [Before (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7049)

```diff
-             } else console.error(`Loaded ${(0,kI.h)(JI,iI)} but theres no thinObjectId ${EI} for parent entity ${pI.ZrI}`)
+             } else console.error(`Loaded ${(0,gO.i)(DO,MO)} but theres no thinObjectId ${IO} for parent entity ${TO.gSO}`)
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7053` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6328) · [Before (L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7053)

```diff
-         const EI = (0, eI.d)(JI, iI),
+         const IO = (0, zO.c)(DO, MO),
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7055` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6330) · [Before (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7055)

```diff
-         if (void 0 !== gI) return console.warn(`Failed to load ${JI}, trying again in ${gI} ms:`, pI), void setTimeout((() => {
+         if (void 0 !== uO) return console.warn(`Failed to load ${DO}, trying again in ${uO} ms:`, TO), void setTimeout((() => {
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7058-L7059` → after: `L6333-L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6333-L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6333-L6334) · [Before (L7058-L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7058-L7059)

```diff
-         console.error(`Failed to load ${JI}:`, pI);
-         const wI = EI ? "Px" : "retried";
+         console.error(`Failed to load ${DO}:`, TO);
+         const kO = IO ? "LL" : "retried";
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7063` → after: `L6338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6338) · [Before (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7063)

```diff
-           texture: null !== iI && void 0 !== iI ? iI : "",
+           texture: null !== MO && void 0 !== MO ? MO : "",
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7067` → after: `L6342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6342) · [Before (L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7067)

```diff
-         console.error(`Failed to attach ${JI}:`, II)
+         console.error(`Failed to attach ${DO}:`, OO)
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7073-L7075` → after: `L6348-L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6348-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6348-L6350) · [Before (L7073-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7073-L7075)

```diff
-       const gI = (0, pI.h)(),
-         wI = gI.ox.PU,
-         eI = `${(0,kI.h)(rI.modelGlb,rI.texture)}|${rI.modelNode}`;
+       const uO = (0, TO.f)(),
+         kO = uO.YL.jF,
+         zO = `${(0,gO.i)(SO.modelGlb,SO.texture)}|${SO.modelNode}`;
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7078` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6353) · [Before (L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7078)

```diff
-         if (!II) return void console.error(`Node ${rI.modelNode} not found in container ${rI.modelGlb}`);
+         if (!OO) return void console.error(`Node ${SO.modelNode} not found in container ${SO.modelGlb}`);
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7089-L7090` → after: `L6364-L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6364-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6364-L6365) · [Before (L7089-L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7089-L7090)

```diff
-         }), (0, uI.v)(rI) && (0, kI.r)(iI), wI.setPickableForType(eI, !0);
-         for (const JI of [II, ...II.getChildMeshes()]) JI.material && gI.ox.BmI(JI)
+         }), (0, QO.i)(SO) && (0, gO.o)(MO), kO.setPickableForType(zO, !0);
+         for (const DO of [OO, ...OO.getChildMeshes()]) DO.material && uO.YL.tHO(DO)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7096-L7099` → after: `L6371-L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6371-L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6371-L6374) · [Before (L7096-L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7096-L7099)

```diff
-       wI.setEntityId(XI, qI), wI.setPickable(XI, II.personFullBody && (0, DI.d)(qI)), wI.set(XI, "aOpacity", (0, LI.e)(gI, qI));
-       const hI = gI.qk[gI.rG][qI];
-       if (wI.setRenderingGroupId(XI, null !== (mI = null === hI || void 0 === hI ? void 0 : hI.zIndex) && void 0 !== mI ? mI : 0), null !== hI && void 0 !== hI && hI.overlayColour) {
-         const [II, JI, iI] = (0, xI.R)(hI.overlayColour);
+       kO.setEntityId(XO, wO), kO.setPickable(XO, OO.personFullBody && (0, PO.g)(wO)), kO.set(XO, "aOpacity", (0, xO.d)(uO, wO));
+       const CO = uO.Mg[uO.wW][wO];
+       if (kO.setRenderingGroupId(XO, null !== (HO = null === CO || void 0 === CO ? void 0 : CO.zIndex) && void 0 !== HO ? HO : 0), null !== CO && void 0 !== CO && CO.overlayColour) {
+         const [OO, DO, MO] = (0, LO.X)(CO.overlayColour);
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7102-L7103` → after: `L6377-L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6377-L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6377-L6378) · [Before (L7102-L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7102-L7103)

```diff
-       const KI = gI.nC.egI(qI);
-       if (wI.set(XI, "aLightLevels", null !== (EI = null === KI || void 0 === KI ? void 0 : KI._lightLevels) && void 0 !== EI ? EI : MI.b), rI.overlayColour) {
+       const KO = uO.pU.SuO(wO);
+       if (kO.set(XO, "aLightLevels", null !== (IO = null === KO || void 0 === KO ? void 0 : KO._lightLevels) && void 0 !== IO ? IO : aO.e), SO.overlayColour) {
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7107` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6382) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7107)

```diff
-       if (rI.kU = XI, void 0 !== rI.animation) {
+       if (SO.kF = XO, void 0 !== SO.animation) {
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7109` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6384) · [Before (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7109)

```diff
-         void 0 === JI && (JI = PI.e.fromRests(wI, eI, rI.animation, (0, PI.m)(wI, XI)), ZI.set(eI, JI)), rI.clipPose = JI, null !== JI && II.animatedAttachments.push(rI)
+         void 0 === DO && (DO = EO.c.fromRests(kO, zO, SO.animation, (0, EO.l)(kO, XO)), ZO.set(zO, DO)), SO.clipPose = DO, null !== DO && OO.animatedAttachments.push(SO)
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7114` → after: `L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6389) · [Before (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7114)

```diff
-       const pI = II.nC.getState(JI, II.nC.names.meshAttachments);
+       const TO = OO.pU.getState(DO, OO.pU.names.meshAttachments);
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7117` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6392) · [Before (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7117)

```diff
-           if (rI.kU === iI) return !0;
+           if (SO.kF === MO) return !0;
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7123` → after: `L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6398) · [Before (L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7123)

```diff
-       return NI(II, JI, null !== (pI = iI.attachments) && void 0 !== pI ? pI : [])
+       return eO(OO, DO, null !== (TO = MO.attachments) && void 0 !== TO ? TO : [])
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7132-L7135` → after: `L6407-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6407-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6407-L6410) · [Before (L7132-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7132-L7135)

```diff
-       if ((0, rI.G)(II)) return console.error("Cannot update mesh attachments for invalid eId", II), EI;
-       const gI = (0, pI.h)(),
-         MI = gI.nC.x_(II);
-       if (!MI) return console.error(`Cannot update mesh attachments for entity ${II} as it has no mesh`), EI;
+       if ((0, SO.B)(OO)) return console.error("Cannot update mesh attachments for invalid eId", OO), IO;
+       const uO = (0, TO.f)(),
+         aO = uO.pU.wG(OO);
+       if (!aO) return console.error(`Cannot update mesh attachments for entity ${OO} as it has no mesh`), IO;
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7137` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6412) · [Before (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7137)

```diff
-         kU: uI
+         kF: QO
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7139-L7142` → after: `L6414-L6417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6414-L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6414-L6417) · [Before (L7139-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7139-L7142)

```diff
-       if (null === uI) return console.error(`Cannot update mesh attachments for entity ${II} as it has no thinObjectId`), EI;
-       const xI = gI.nC.getState(II, gI.nC.names.meshAttachments);
-       if (!xI) return console.error(`Cannot update mesh attachments for entity ${II} as it has no meshAttachments component`), EI;
-       for (const pI of xI.attachments)(0, mI.T)(pI.owners, JI);
+       if (null === QO) return console.error(`Cannot update mesh attachments for entity ${OO} as it has no thinObjectId`), IO;
+       const LO = uO.pU.getState(OO, uO.pU.names.meshAttachments);
+       if (!LO) return console.error(`Cannot update mesh attachments for entity ${OO} as it has no meshAttachments component`), IO;
+       for (const TO of LO.attachments)(0, HO.jb)(TO.owners, DO);
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7149` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6424) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7149)

```diff
-               pI.owners.push(iI), VI(II, pI.kU, EI.overlayColour), rI = !0;
+               TO.owners.push(MO), iO(OO, TO.kF, IO.overlayColour), SO = !0;
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7155` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6430) · [Before (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7155)

```diff
-             kU: null,
+             kF: null,
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7160` → after: `L6435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6435) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7160)

```diff
-         return wI(II.ox.PU, pI, JI.attachments), mI
+         return kO(OO.YL.jF, TO, DO.attachments), HO
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7162` → after: `L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6437) · [Before (L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7162)

```diff
-       const kI = gI.ox.PU;
+       const gO = uO.YL.jF;
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7165` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6440) · [Before (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7165)

```diff
-         0 === II.owners.length && (null !== II.kU && kI.delete(II.kU), (0, mI.T)(xI.attachments, II), null !== II.clipPose && (0, mI.T)(xI.animatedAttachments, II), pI--)
+         0 === OO.owners.length && (null !== OO.kF && gO.delete(OO.kF), (0, HO.jb)(LO.attachments, OO), null !== OO.clipPose && (0, HO.jb)(LO.animatedAttachments, OO), TO--)
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7172-L7173` → after: `L6447-L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6447-L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6447-L6448) · [Before (L7172-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7172-L7173)

```diff
-       const iI = (0, pI.h)(),
-         mI = iI.nC.getState(II, iI.nC.names.meshAttachments);
+       const MO = (0, TO.f)(),
+         HO = MO.pU.getState(OO, MO.pU.names.meshAttachments);
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7175-L7176` → after: `L6450-L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6450-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6450-L6451) · [Before (L7175-L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7175-L7176)

```diff
-       const EI = null === (JI = iI.nC.x_(II)) || void 0 === JI ? void 0 : JI.kU;
-       (0, rI.G)(EI) || wI(iI.ox.PU, EI, mI.attachments)
+       const IO = null === (DO = MO.pU.wG(OO)) || void 0 === DO ? void 0 : DO.kF;
+       (0, SO.B)(IO) || kO(MO.YL.jF, IO, HO.attachments)
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7181` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6456) · [Before (L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7181)

```diff
-       const pI = II.ox.PU;
+       const TO = OO.YL.jF;
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7188-L7189` → after: `L6463-L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6463-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6463-L6464) · [Before (L7188-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7188-L7189)

```diff
-   46082: (II, JI, iI) => {
-     iI(3445), iI(485), iI(45689), iI(45254)
+   45574: (OO, DO, MO) => {
+     MO(3320), MO(398), MO(45156), MO(44742)
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7191` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6466) · [Before (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7191)

```diff
-   45682: (II, JI, iI) => {
+   45153: (OO, DO, MO) => {
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7193-L7194` → after: `L6468-L6469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6468-L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6468-L6469) · [Before (L7193-L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7193-L7194)

```diff
-       e: () => rI,
-       h: () => pI
+       d: () => SO,
+       f: () => TO
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7196` → after: `L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6471) · [Before (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7196)

```diff
-     iI(45689);
+     MO(45156);
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7199` → after: `L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6474) · [Before (L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7199)

```diff
-       const iI = II.nC.XgI(JI);
+       const MO = OO.pU.QuO(DO);
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7205-L7206` → after: `L6480-L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6480-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6480-L6481) · [Before (L7205-L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7205-L7206)

```diff
-       const EI = null !== (iI = null === (pI = II.nC.XgI(JI)) || void 0 === pI ? void 0 : pI._prevOpacity) && void 0 !== iI ? iI : -1;
-       return EI >= 0 ? EI : null !== (rI = null === (mI = II.qk[II.rG][JI]) || void 0 === mI ? void 0 : mI.opacity) && void 0 !== rI ? rI : 1
+       const IO = null !== (MO = null === (TO = OO.pU.QuO(DO)) || void 0 === TO ? void 0 : TO._prevOpacity) && void 0 !== MO ? MO : -1;
+       return IO >= 0 ? IO : null !== (SO = null === (HO = OO.Mg[OO.wW][DO]) || void 0 === HO ? void 0 : HO.opacity) && void 0 !== SO ? SO : 1
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7209-L7212` → after: `L6484-L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6484-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6484-L6487) · [Before (L7209-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7209-L7212)

```diff
-   45719: (II, JI, iI) => {
-     iI(485);
-     var pI = iI(955);
-     iI(45254);
+   45185: (OO, DO, MO) => {
+     MO(398);
+     var TO = MO(861);
+     MO(44742);
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7216` → after: `L6491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6491) · [Before (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7216)

```diff
-   45888: (II, JI, iI) => {
+   45360: (OO, DO, MO) => {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7223` → after: `L6497-L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6497-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6497-L6498) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7223)

```diff
-       j: () => xI
+       k: () => QO,
+       n: () => LO
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7225` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6500) · [Before (L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7225)

```diff
-     var pI = iI(13014);
+     var TO = MO(9606);
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7247` → after: `L6522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6522) · [Before (L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7247)

```diff
-         boxes: pI.p.map(rI),
+         boxes: TO.t.map(SO),
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7250` → after: `L6525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6525) · [Before (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7250)

```diff
-     pI.u.map(rI);
+     TO.y.map(SO);
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7259` → after: `L6534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6534) · [Before (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7259)

```diff
-     wI("innerStairs", pI.r.innerLeft), wI("outerStairs", pI.r.outerLeft), wI("upsideDownInnerStairs", pI.v.innerLeft), wI("upsideDownOuterStairs", pI.v.outerLeft);
+     kO("innerStairs", TO.x.innerLeft), kO("outerStairs", TO.x.outerLeft), kO("upsideDownInnerStairs", TO.B.innerLeft), kO("upsideDownOuterStairs", TO.B.outerLeft);
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7297` → after: `L6572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6572) · [Before (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7297)

```diff
-         throw new Error(`Box face ${JI} has no axis for uv ${II}`)
+         throw new Error(`Box face ${DO} has no axis for uv ${OO}`)
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7353` → after: `L6628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6628) · [Before (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7353)

```diff
-   45689: (II, JI, iI) => {
+   45156: (OO, DO, MO) => {
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7357` → after: `L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6632) · [Before (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7357)

```diff
-     var pI = iI(485),
+     var TO = MO(398),
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7359` → after: `L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6634) · [Before (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7359)

```diff
-       mI = iI(45696);
+       HO = MO(45164);
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7365` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6640) · [Before (L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7365)

```diff
-       return MI.isCameraDetachedFromPlayer(II) && null !== (JI = EI.get(II)) && void 0 !== JI ? JI : null
+       return aO.isCameraDetachedFromPlayer(OO) && null !== (DO = IO.get(OO)) && void 0 !== DO ? DO : null
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7370` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6645) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7370)

```diff
-         return !II.nC.TrI(II.camera.i_)
+         return !OO.pU.WSO(OO.camera.oV)
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7377` → after: `L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6652) · [Before (L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7377)

```diff
-         const gI = II.nC.TrI(II.camera.i_);
+         const uO = OO.pU.WSO(OO.camera.oV);
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7383` → after: `L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6658) · [Before (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7383)

```diff
-           MI = II.ox.m_().E_;
+           aO = OO.YL.QG().xG;
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7385-L7386` → after: `L6660-L6661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6660-L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6660-L6661) · [Before (L7385-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7385-L7386)

```diff
-           followEntity: gI.Hk,
-           lpI: gI.lpI,
+           followEntity: uO.Dg,
+           WTO: uO.WTO,
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7388` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6663) · [Before (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7388)

```diff
-           savedZoomDistance: II.camera.QJI,
+           savedZoomDistance: OO.camera.RDO,
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7390` → after: `L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6665) · [Before (L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7390)

```diff
-           facingMode: null !== (iI = mI.facingMode) && void 0 !== iI ? iI : "frozen",
+           facingMode: null !== (MO = HO.facingMode) && void 0 !== MO ? MO : "frozen",
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7393-L7395` → after: `L6668-L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6668-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6668-L6670) · [Before (L7393-L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7393-L7395)

```diff
-         }), II.camera.QJI = 0, II.camera.jB = 0, MI[0] = 0, MI[1] = 0, II.nC.DgI(II.rG).heading = wI.heading, II.nC.qrI(II.camera.i_, II.nC.names.JC);
-         const uI = null !== (rI = mI.position) && void 0 !== rI ? rI : II.camera.qgI();
-         return II.nC.setPosition(II.camera.i_, [uI[0], uI[1], uI[2]]), pI(II), !0
+         }), OO.camera.RDO = 0, OO.camera.rV = 0, aO[0] = 0, aO[1] = 0, OO.pU.kuO(OO.wW).heading = kO.heading, OO.pU.aSO(OO.camera.oV, OO.pU.names.hK);
+         const QO = null !== (SO = HO.position) && void 0 !== SO ? SO : OO.camera.guO();
+         return OO.pU.setPosition(OO.camera.oV, [QO[0], QO[1], QO[2]]), TO(OO), !0
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7400` → after: `L6675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6675) · [Before (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7400)

```diff
-         null === (JI = II.nC.eT(II.rG)) || void 0 === JI || JI.hgI()
+         null === (DO = OO.pU.lN(OO.wW)) || void 0 === DO || DO.zuO()
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7410` → after: `L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6685) · [Before (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7410)

```diff
-         return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.facing.heading) && void 0 !== JI ? JI : II.camera.heading
+         return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.facing.heading) && void 0 !== DO ? DO : OO.camera.heading
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7415` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6690) · [Before (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7415)

```diff
-         if (!iI) return rI().copy(JI, II.camera.vpI());
+         if (!MO) return SO().copy(DO, OO.camera.fTO());
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7427-L7428` → after: `L6702-L6703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6702-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6702-L6703) · [Before (L7427-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7427-L7428)

```diff
-         II.nC.q_(II.camera.i_, II.nC.names.JC, {
-           Hk: iI.followEntity,
+         OO.pU.rG(OO.camera.oV, OO.pU.names.hK, {
+           Dg: MO.followEntity,
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7430-L7432` → after: `L6705-L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6705-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6705-L6707) · [Before (L7430-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7430-L7432)

```diff
-           lpI: iI.lpI
-         }), II.camera.QJI = iI.savedZoomDistance, II.camera.jB = iI.savedZoomDistance;
-         const rI = II.ox.m_().E_;
+           WTO: MO.WTO
+         }), OO.camera.RDO = MO.savedZoomDistance, OO.camera.rV = MO.savedZoomDistance;
+         const SO = OO.YL.QG().xG;
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7436` → after: `L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6711) · [Before (L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7436)

```diff
-         return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.savedZoomDistance) && void 0 !== JI ? JI : 0
+         return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.savedZoomDistance) && void 0 !== DO ? DO : 0
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7439` → after: `L6714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6714) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7439)

```diff
-         return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.savedRigShift) && void 0 !== JI ? JI : gI
+         return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.savedRigShift) && void 0 !== DO ? DO : uO
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7442-L7443` → after: `L6717-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6717-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6717-L6718) · [Before (L7442-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7442-L7443)

```diff
-           pI = iI && II.nC.zB(iI.followEntity);
-         return !!pI && (iI.lpI ? iI.lpI(JI, !0, iI.followOffset) : rI().copy(JI, iI.followOffset), rI().add(JI, pI.p_, JI), !0)
+           TO = MO && OO.pU.tV(MO.followEntity);
+         return !!TO && (MO.WTO ? MO.WTO(DO, !0, MO.followOffset) : SO().copy(DO, MO.followOffset), SO().add(DO, TO.GV, DO), !0)
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7452` → after: `L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6727) · [Before (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7452)

```diff
-         return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.facing.pitch) && void 0 !== JI ? JI : II.camera.pitch
+         return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.facing.pitch) && void 0 !== DO ? DO : OO.camera.pitch
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7456` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6731) · [Before (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7456)

```diff
-         return kI(II) ? xI(II, JI) : rI().copy(JI, II.camera.vpI())
+         return gO(OO) ? LO(OO, DO) : SO().copy(DO, OO.camera.fTO())
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7465` → after: `L6740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6740) · [Before (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7465)

```diff
-         JI(II) ? II.nC.setPosition(II.camera.i_, pI) : iI(II, {
+         DO(OO) ? OO.pU.setPosition(OO.camera.oV, TO) : MO(OO, {
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7470` → after: `L6745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6745) · [Before (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7470)

```diff
-         const wI = II.nC.DgI(II.rG);
+         const kO = OO.pU.kuO(OO.wW);
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7475` → after: `L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6750) · [Before (L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7475)

```diff
-   45676: (II, JI, iI) => {
+   45146: (OO, DO, MO) => {
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7479` → after: `L6753-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6753-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6753-L6754) · [Before (L7479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7479)

```diff
-       f: () => EI
+       g: () => SO,
+       k: () => IO
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7481` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6756) · [Before (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7481)

```diff
-     var pI = iI(3445);
+     var TO = MO(3320);
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7485-L7486` → after: `L6760-L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6760-L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6760-L6761) · [Before (L7485-L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7485-L7486)

```diff
-       const rI = (0, pI.h)();
-       return null !== (JI = null === (iI = rI.qk[rI.rG][II]) || void 0 === iI ? void 0 : iI.canAttack) && void 0 !== JI && JI || mI(II)
+       const SO = (0, TO.f)();
+       return null !== (DO = null === (MO = SO.Mg[SO.wW][OO]) || void 0 === MO ? void 0 : MO.canAttack) && void 0 !== DO && DO || HO(OO)
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7492-L7493` → after: `L6767-L6768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6767-L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6767-L6768) · [Before (L7492-L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7492-L7493)

```diff
-       const rI = (0, pI.h)();
-       return null !== (JI = null === (iI = rI.qk[rI.rG][II]) || void 0 === iI ? void 0 : iI.interactable) && void 0 !== JI && JI
+       const SO = (0, TO.f)();
+       return null !== (DO = null === (MO = SO.Mg[SO.wW][OO]) || void 0 === MO ? void 0 : MO.interactable) && void 0 !== DO && DO
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7499-L7500` → after: `L6774-L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6774-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6774-L6775) · [Before (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7499-L7500)

```diff
-           const II = (0, pI.h)(),
-             JI = II.qk[II.rG];
+           const OO = (0, TO.f)(),
+             DO = OO.Mg[OO.wW];
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7507` → after: `L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6782) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7507)

```diff
-       const EI = null !== II && void 0 !== II ? II : pI.i.localPlayerPickActionHelper;
+       const IO = null !== OO && void 0 !== OO ? OO : TO.g.localPlayerPickActionHelper;
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7509-L7511` → after: `L6784-L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6784-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6784-L6786) · [Before (L7509-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7509-L7511)

```diff
-       const gI = (0, pI.h)(),
-         wI = null !== (iI = EI.getPickEntityResult(null !== (rI = null !== JI && void 0 !== JI ? JI : gI.ZgI) && void 0 !== rI ? rI : gI.camera.vpI())) && void 0 !== iI ? iI : null;
-       return mI(wI) ? wI : null
+       const uO = (0, TO.f)(),
+         kO = null !== (MO = IO.getPickEntityResult(null !== (SO = null !== DO && void 0 !== DO ? DO : uO.EuO) && void 0 !== SO ? SO : uO.camera.fTO())) && void 0 !== MO ? MO : null;
+       return HO(kO) ? kO : null
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7514` → after: `L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6789) · [Before (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7514)

```diff
-   45260: (II, JI, iI) => {
+   44748: (OO, DO, MO) => {
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7518-L7520` → after: `L6793-L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6793-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6793-L6795) · [Before (L7518-L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7518-L7520)

```diff
-     var pI = iI(4034),
-       rI = iI(42159),
-       mI = iI(42152);
+     var TO = MO(3911),
+       SO = MO(41766),
+       HO = MO(41754);
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7524` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6799) · [Before (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7524)

```diff
-         this.lk = II, this.now = JI, this.animations = new Map, this.warned = new Set
+         this.yg = OO, this.now = DO, this.animations = new Map, this.warned = new Set
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7533` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6808) · [Before (L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7533)

```diff
-         "clip" === (null === xI || void 0 === xI ? void 0 : xI.kind) && (null === uI || void 0 === uI || null === (kI = uI.getRigController()) || void 0 === kI || kI.stopClip(xI.Di));
+         "clip" === (null === LO || void 0 === LO ? void 0 : LO.kind) && (null === QO || void 0 === QO || null === (gO = QO.getRigController()) || void 0 === gO || gO.stopClip(LO.ST));
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7535-L7536` → after: `L6810-L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6810-L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6810-L6811) · [Before (L7535-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7535-L7536)

```diff
-           ei: pI,
-           Pi: Math.max(mI, 0),
+           MT: TO,
+           TT: Math.max(HO, 0),
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7544` → after: `L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6819) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7544)

```diff
-         if (null === uI || void 0 === uI || uI.stopAnimation(JI), null === wI || JI !== rI.h.Custom) return void this.forget(II, JI);
+         if (null === QO || void 0 === QO || QO.stopAnimation(DO), null === kO || DO !== SO.d.Custom) return void this.forget(OO, DO);
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7547-L7548` → after: `L6822-L6823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6822-L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6822-L6823) · [Before (L7547-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7547-L7548)

```diff
-           Di: wI,
-           Li: Math.max(MI, 0),
+           ST: kO,
+           HT: Math.max(aO, 0),
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7552` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6827) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7552)

```diff
-         const DI = null !== (gI = null === uI || void 0 === uI ? void 0 : uI.getRigController()) && void 0 !== gI ? gI : null;
+         const PO = null !== (uO = null === QO || void 0 === QO ? void 0 : QO.getRigController()) && void 0 !== uO ? uO : null;
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7563-L7564` → after: `L6838-L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6838-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6838-L6839) · [Before (L7563-L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7563-L7564)

```diff
-             Pi: gI,
-             ei: wI,
+             TT: uO,
+             MT: kO,
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7566` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6841) · [Before (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7566)

```diff
-           } = EI, uI = (0, mI.e)(iI, wI, pI - MI, gI);
+           } = IO, QO = (0, HO.d)(MO, kO, TO - aO, uO);
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7572` → after: `L6847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6847) · [Before (L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7572)

```diff
-         const pI = null === (iI = this.animations.get(II)) || void 0 === iI ? void 0 : iI.get(rI.h.Custom);
+         const TO = null === (MO = this.animations.get(OO)) || void 0 === MO ? void 0 : MO.get(SO.d.Custom);
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7577` → after: `L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6852) · [Before (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7577)

```diff
-         return [...null !== (JI = null === (iI = this.animations.get(II)) || void 0 === iI ? void 0 : iI.keys()) && void 0 !== JI ? JI : []]
+         return [...null !== (DO = null === (MO = this.animations.get(OO)) || void 0 === MO ? void 0 : MO.keys()) && void 0 !== DO ? DO : []]
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7581` → after: `L6856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6856) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7581)

```diff
-         for (const [pI, rI] of null !== (iI = this.animations.get(II)) && void 0 !== iI ? iI : []) {
+         for (const [TO, SO] of null !== (MO = this.animations.get(OO)) && void 0 !== MO ? MO : []) {
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7585` → after: `L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6860) · [Before (L7585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7585)

```diff
-             Pi: rI.Pi
+             TT: SO.TT
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7587-L7588` → after: `L6862-L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6862-L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6862-L6863) · [Before (L7587-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7587-L7588)

```diff
-             Di: rI.Di,
-             Pi: rI.Pi
+             ST: SO.ST,
+             TT: SO.TT
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7601` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6876) · [Before (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7601)

```diff
-             if (null === pI || void 0 === pI || pI.stopAnimation(JI), "clip" === rI.kind) null === pI || void 0 === pI || null === (II = pI.getRigController()) || void 0 === II || II.stopClip(rI.Di)
+             if (null === TO || void 0 === TO || TO.stopAnimation(DO), "clip" === SO.kind) null === TO || void 0 === TO || null === (OO = TO.getRigController()) || void 0 === OO || OO.stopClip(SO.ST)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7608` → after: `L6883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6883) · [Before (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7608)

```diff
-         return null !== (JI = this.lk.nC.getState(II, "animator")) && void 0 !== JI ? JI : null
+         return null !== (DO = this.yg.pU.getState(OO, "animator")) && void 0 !== DO ? DO : null
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7620-L7623` → after: `L6895-L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6895-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6895-L6898) · [Before (L7620-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7620-L7623)

```diff
-           Di: iI,
-           ei: pI,
-           Pi: rI,
-           Li: mI,
+           ST: MO,
+           MT: TO,
+           TT: SO,
+           HT: HO,
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7626` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6901) · [Before (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7626)

```diff
-         "noClip" === wI ? this.warnOnce(`${iI}|${MI}`, `Can't play "${iI}": ${MI} has no clip by that name`) : "ambiguous" === wI && this.warnOnce(`${iI}|${MI}`, `Can't play "${iI}" on ${MI}: several clips are called that, so give its full name`)
+         "noClip" === kO ? this.warnOnce(`${MO}|${aO}`, `Can't play "${MO}": ${aO} has no clip by that name`) : "ambiguous" === kO && this.warnOnce(`${MO}|${aO}`, `Can't play "${MO}" on ${aO}: several clips are called that, so give its full name`)
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7637` → after: `L6912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6912) · [Before (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7637)

```diff
-         this.now = JI, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = DO, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7640` → after: `L6915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6915) · [Before (L7640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7640)

```diff
-         xI(this.attachments, II).set(JI.ti, JI), this.bumpMeshRevision(II)
+         LO(this.attachments, OO).set(DO.nH, DO), this.bumpMeshRevision(OO)
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7647` → after: `L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6922) · [Before (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7647)

```diff
-         return [...null !== (JI = null === (iI = this.attachments.get(II)) || void 0 === iI ? void 0 : iI.values()) && void 0 !== JI ? JI : []]
+         return [...null !== (DO = null === (MO = this.attachments.get(OO)) || void 0 === MO ? void 0 : MO.values()) && void 0 !== DO ? DO : []]
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7665` → after: `L6940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6940) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7665)

```diff
-         rI || (rI = Object.create(null), this.particleSystemUpdates.set(II, rI)), (0, pI.s)(rI[JI] ??= {}, iI), this.bumpMeshRevision(II)
+         SO || (SO = Object.create(null), this.particleSystemUpdates.set(OO, SO)), (0, TO.t)(SO[DO] ??= {}, MO), this.bumpMeshRevision(OO)
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7696` → after: `L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6971) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7696)

```diff
-         return null !== (JI = this.effects.get(II)) && void 0 !== JI ? JI : gI
+         return null !== (DO = this.effects.get(OO)) && void 0 !== DO ? DO : uO
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7704` → after: `L6979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6979) · [Before (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7704)

```diff
-           rJ: JI ? iI : null
+           rO: DO ? MO : null
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7711` → after: `L6986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6986) · [Before (L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7711)

```diff
-         JI ? this.iE.add(II) : this.iE.delete(II)
+         DO ? this.zD.add(OO) : this.zD.delete(OO)
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7714` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6989) · [Before (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7714)

```diff
-         return this.iE.has(II)
+         return this.zD.has(OO)
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7721` → after: `L6996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6996) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7721)

```diff
-         return null !== (JI = this.healthFracs.get(II)) && void 0 !== JI ? JI : null
+         return null !== (DO = this.healthFracs.get(OO)) && void 0 !== DO ? DO : null
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7724` → after: `L6999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L6999) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7724)

```diff
-         this.animations.remove(II), this.attachments.delete(II), this.attachmentGenerations.delete(II), this.particleSystemUpdates.delete(II), this.meshRevisions.delete(II), this.effects.delete(II), this.floating.delete(II), this.iE.delete(II), this.healthFracs.delete(II)
+         this.animations.remove(OO), this.attachments.delete(OO), this.attachmentGenerations.delete(OO), this.particleSystemUpdates.delete(OO), this.meshRevisions.delete(OO), this.effects.delete(OO), this.floating.delete(OO), this.zD.delete(OO), this.healthFracs.delete(OO)
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7727` → after: `L7002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7002) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7727)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.iE.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.zD.clear(), this.healthFracs.clear()
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7740-L7743` → after: `L7015-L7018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7015-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7015-L7018) · [Before (L7740-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7740-L7743)

```diff
-               ti: JI,
-               Si: iI,
-               Ti: pI,
-               di: rI
+               nH: DO,
+               OI: MO,
+               DI: TO,
+               MI: SO
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7746-L7748` → after: `L7021-L7023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7021-L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7021-L7023) · [Before (L7746-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7746-L7748)

```diff
-               Si: iI,
-               Ti: pI,
-               di: rI
+               OI: MO,
+               DI: TO,
+               MI: SO
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7752` → after: `L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7027) · [Before (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7752)

```diff
-           uC: JSON.parse(JSON.stringify(null !== (JI = this.particleSystemUpdates.get(II)) && void 0 !== JI ? JI : {})),
+           kU: JSON.parse(JSON.stringify(null !== (DO = this.particleSystemUpdates.get(OO)) && void 0 !== DO ? DO : {})),
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7754-L7756` → after: `L7029-L7031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7029-L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7029-L7031) · [Before (L7754-L7756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7754-L7756)

```diff
-           floating: null !== (iI = this.floating.get(II)) && void 0 !== iI ? iI : null,
-           iE: this.iE.has(II),
-           am: this.getHealthFrac(II)
+           floating: null !== (MO = this.floating.get(OO)) && void 0 !== MO ? MO : null,
+           zD: this.zD.has(OO),
+           vM: this.getHealthFrac(OO)
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7760` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7035) · [Before (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7760)

```diff
-         return this.animations.retainedTypes(II).length > 0 || this.attachments.has(II) || this.attachmentGenerations.has(II) || this.particleSystemUpdates.has(II) || this.effects.has(II) || this.floating.has(II) || this.iE.has(II) || this.healthFracs.has(II)
+         return this.animations.retainedTypes(OO).length > 0 || this.attachments.has(OO) || this.attachmentGenerations.has(OO) || this.particleSystemUpdates.has(OO) || this.effects.has(OO) || this.floating.has(OO) || this.zD.has(OO) || this.healthFracs.has(OO)
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7780` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7055) · [Before (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7780)

```diff
-   45286: (II, JI, iI) => {
+   44777: (OO, DO, MO) => {
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7782-L7786` → after: `L7057-L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7057-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7057-L7061) · [Before (L7782-L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7782-L7786)

```diff
-       b: () => ki,
-       d: () => Li,
-       h: () => Zi,
-       j: () => Xi,
-       n: () => Pi
+       e: () => LM,
+       f: () => PM,
+       g: () => wM,
+       k: () => xM,
+       l: () => zM
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7788-L7791` → after: `L7063-L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7063-L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7063-L7066) · [Before (L7788-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7788-L7791)

```diff
-     var pI = iI(44014),
-       rI = iI(44021),
-       mI = iI(3426),
-       EI = iI(38404);
+     var TO = MO(43621),
+       SO = MO(43627),
+       HO = MO(3311),
+       IO = MO(38531);
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7825` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7100) · [Before (L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7825)

```diff
-       return null !== JI && void 0 !== JI ? JI : gI[II]
+       return null !== DO && void 0 !== DO ? DO : uO[OO]
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7828-L7837` → after: `L7103-L7112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7103-L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7103-L7112) · [Before (L7828-L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7828-L7837)

```diff
-     var uI = iI(45554),
-       xI = iI(45487),
-       kI = iI(45313),
-       eI = iI(3445),
-       PI = iI(45291),
-       DI = iI(45682),
-       LI = iI(45705),
-       XI = iI(4034),
-       HI = iI(45711),
-       qI = iI(45260);
+     var QO = MO(45046),
+       LO = MO(44978),
+       gO = MO(44813),
+       zO = MO(3320),
+       EO = MO(44785),
+       PO = MO(45153),
+       xO = MO(45171),
+       XO = MO(3911),
+       pO = MO(45176),
+       wO = MO(44748);
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7849-L7852` → after: `L7124-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7124-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7124-L7127) · [Before (L7849-L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7849-L7852)

```diff
-           si: iI,
-           ti: pI,
-           Si: rI
-         } = JI, mI = (0, EI.c)(iI), gI = II.nC.x_(mI);
+           GH: MO,
+           nH: TO,
+           OI: SO
+         } = DO, HO = (0, IO.e)(MO), uO = OO.pU.wG(HO);
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7854-L7856` → after: `L7129-L7131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7129-L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7129-L7131) · [Before (L7854-L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7854-L7856)

```diff
-         const wI = gI.kU;
-         if (null === wI) return console.error(`attachMeshToEntity: parent ${iI} has no thin instance - not supported`), null;
-         const MI = II.ox.PU,
+         const kO = uO.kF;
+         if (null === kO) return console.error(`attachMeshToEntity: parent ${MO} has no thin instance - not supported`), null;
+         const aO = OO.YL.jF,
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7858` → after: `L7133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7133) · [Before (L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7858)

```diff
-         return null === uI ? (console.error(`Couldn't find node ${pI} on ${iI} to attach mesh ${rI}`), null) : {
+         return null === QO ? (console.error(`Couldn't find node ${TO} on ${MO} to attach mesh ${SO}`), null) : {
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7872` → after: `L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7147) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7872)

```diff
-         for (const EI of iI.iterateAttachedThinObjects(pI, rI))(0, PI.d)(II, mI, EI) || iI.delete(EI);
+         for (const IO of MO.iterateAttachedThinObjects(TO, SO))(0, EO.c)(OO, HO, IO) || MO.delete(IO);
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7874` → after: `L7149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7149) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7874)

```diff
-       }(II, iI), JI.Si && function(II, JI, iI) {
+       }(OO, MO), DO.OI && function(OO, DO, MO) {
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7876-L7880` → after: `L7151-L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7151-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7151-L7155) · [Before (L7876-L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7876-L7880)

```diff
-           si: pI,
-           Si: rI,
-           ti: mI,
-           Ti: EI,
-           di: gI
+           GH: TO,
+           OI: SO,
+           nH: HO,
+           DI: IO,
+           MI: uO
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7886` → after: `L7161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7161) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7886)

```diff
-         } = JI, DI = (0, XI.u)(rI);
+         } = DO, PO = (0, XO.v)(SO);
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7894-L7895` → after: `L7169-L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7169-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7169-L7170) · [Before (L7894-L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7894-L7895)

```diff
-           Ti: EI,
-           di: gI,
+           DI: IO,
+           MI: uO,
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7897` → after: `L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7172) · [Before (L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7897)

```diff
-           ti: mI,
+           nH: HO,
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7906` → after: `L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7181) · [Before (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7906)

```diff
-           } = iI, gI = eI.i.itemsClient[rI];
+           } = MO, uO = zO.g.itemsClient[SO];
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7909` → after: `L7184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7184) · [Before (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7909)

```diff
-             [MI, uI, xI] = Array.isArray(mI) ? mI : [mI, mI, mI],
+             [aO, QO, LO] = Array.isArray(HO) ? HO : [HO, HO, HO],
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7916` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7191) · [Before (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7916)

```diff
-             DI = HI.d.includes(EI) ? EI : void 0;
+             PO = pO.g.includes(IO) ? IO : void 0;
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7927` → after: `L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7202) · [Before (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7927)

```diff
-             if (rI = iI, !("jiI" in rI) || !0 !== rI.jiI) return void console.error(`Box attachment ${iI.name} is not an instance`);
+             if (SO = MO, !("xMO" in SO) || !0 !== SO.xMO) return void console.error(`Box attachment ${MO.name} is not an instance`);
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7930` → after: `L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7205) · [Before (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7930)

```diff
-               EI = cI(iI.Gx, mI),
+               IO = sO(MO.yL, HO),
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7932` → after: `L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7207) · [Before (L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7932)

```diff
-                 const rI = iI.rrI.aShaderPackItem,
+                 const SO = MO.JTO.aShaderPackItem,
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7934` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7209) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7934)

```diff
-                   EI = `nodeAttachment|${iI.name}|${iI.uniqueId}|${mI}`;
+                   IO = `nodeAttachment|${MO.name}|${MO.uniqueId}|${HO}`;
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7936-L7937` → after: `L7211-L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7211-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7211-L7212) · [Before (L7936-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7936-L7937)

```diff
-                   const gI = iI.clone(`thinNodeAttachment_${iI.name}|${mI}`, null);
-                   gI.makeGeometryUnique(), pI && (gI.sideOrientation = kI.e.ClockWiseSideOrientation), JI.newObjectType(EI, gI, {
+                   const uO = MO.clone(`thinNodeAttachment_${MO.name}|${HO}`, null);
+                   uO.makeGeometryUnique(), TO && (uO.sideOrientation = gO.d.ClockWiseSideOrientation), DO.newObjectType(IO, uO, {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7940-L7941` → after: `L7215-L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7215-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7215-L7216) · [Before (L7940-L7941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7940-L7941)

```diff
-                     strides: rI ? AI : NI
-                   }), JI.setPickableForType(EI, !1), II.ox.BmI(gI)
+                     strides: SO ? yO : eO
+                   }), DO.setPickableForType(IO, !1), OO.YL.tHO(uO)
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7946` → after: `L7221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7221) · [Before (L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7946)

```diff
-               }(II, JI, iI.oiI, nI(EI, mI));
+               }(OO, DO, MO.XMO, AO(IO, HO));
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7953` → after: `L7228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7228) · [Before (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7953)

```diff
-           kU: fI
+           kF: dO
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7956-L7958` → after: `L7231-L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7231-L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7231-L7233) · [Before (L7956-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7956-L7958)

```diff
-         oI && !oI.pB() && (! function(II, JI, iI, pI) {
-           (0, xI.s)(JI, iI[0], iI[1], iI[2]), JI.rotation.set(pI[0], pI[1], pI[2])
-         }(II.ox, oI, EI, gI), wI.attachTransformNode(oI, MI, uI))
+         lO && !lO.mF() && (! function(OO, DO, MO, TO) {
+           (0, LO.n)(DO, MO[0], MO[1], MO[2]), DO.rotation.set(TO[0], TO[1], TO[2])
+         }(OO.YL, lO, IO, uO), kO.attachTransformNode(lO, aO, QO))
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7963` → after: `L7238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7238) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7963)

```diff
-       return !JI.has(iI.parentThinObjectId) || (0, qI.c)(II).getAttachmentGeneration(iI.clientifiedAttachToEId, iI.ti) !== iI.generation
+       return !DO.has(MO.parentThinObjectId) || (0, wO.c)(OO).getAttachmentGeneration(MO.clientifiedAttachToEId, MO.nH) !== MO.generation
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7971` → after: `L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7246) · [Before (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7971)

```diff
-       return new rI.j(JI ? -II.x : II.x, II.y, II.z)
+       return new SO.k(DO ? -OO.x : OO.x, OO.y, OO.z)
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7975` → after: `L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7250) · [Before (L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7975)

```diff
-       return (0, LI.d)(II.x * II.y * II.z < 0, JI)
+       return (0, xO.g)(OO.x * OO.y * OO.z < 0, DO)
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7983-L7984` → after: `L7258-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7258-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7258-L7259) · [Before (L7983-L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7983-L7984)

```diff
-         Ti: MI,
-         di: xI,
+         DI: aO,
+         MI: LO,
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7987` → after: `L7262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7262) · [Before (L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7987)

```diff
-       FI(JI, iI, MI, xI), JI.setScale(iI, pI.x, pI.y, pI.z), JI.attachThinObject(iI, gI, wI), JI.set(iI, "aOpacity", (0, DI.e)(II, kI)), JI.set(iI, "aLightLevels", null !== (mI = null === (EI = II.nC.egI(kI)) || void 0 === EI ? void 0 : EI._lightLevels) && void 0 !== mI ? mI : uI … [truncated]
+       jO(DO, MO, aO, LO), DO.setScale(MO, TO.x, TO.y, TO.z), DO.attachThinObject(MO, uO, kO), DO.set(MO, "aOpacity", (0, PO.d)(OO, gO)), DO.set(MO, "aLightLevels", null !== (HO = null === (IO = OO.pU.SuO(gO)) || void 0 === IO ? void 0 : IO._lightLevels) && void 0 !== HO ? HO : QO … [truncated]
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7993` → after: `L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7268) · [Before (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7993)

```diff
-       const II = (0, eI.h)();
+       const OO = (0, zO.f)();
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7995` → after: `L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7270) · [Before (L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7995)

```diff
-           ti: iI
+           nH: MO
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L7997-L8001` → after: `L7272-L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7272-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7272-L7276) · [Before (L7997-L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L7997-L8001)

```diff
-         si: JI,
-         ti: iI,
-         Si: null,
-         Ti: [0, 0, 0],
-         di: [0, 0, 0]
+         GH: DO,
+         nH: MO,
+         OI: null,
+         DI: [0, 0, 0],
+         MI: [0, 0, 0]
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8013-L8016` → after: `L7288-L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7288-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7288-L7291) · [Before (L8013-L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8013-L8016)

```diff
-     iI(12);
-     var VI = iI(19),
-       bI = iI(45254);
-     iI(45719);
+     MO(13);
+     var iO = MO(18),
+       YO = MO(44742);
+     MO(45185);
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8018-L8021` → after: `L7293-L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7293-L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7293-L7296) · [Before (L8018-L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8018-L8021)

```diff
-     var GI = iI(1829),
-       jI = iI(1488),
-       oI = iI(1574);
-     iI(45689), iI(12516);
+     var fO = MO(1779),
+       NO = MO(1415),
+       lO = MO(1501);
+     MO(45156), MO(12768);
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8023` → after: `L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7298) · [Before (L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8023)

```diff
-     const RI = [130, 0, 1, "h", 3, 21, 246, 101, 161, "f", 226, 8, 255, "length", "b", "c", "a", 65, "undefined", void 0, 175, 191, 201, 63, 6, "fromCodePoint", 7, 12, "push", "d", 146, "i", 35, 91, "e", 8191, 88, 13, 14, 4, null, 127, "te", 126, 128, "||", "split", "g", 206, 106 … [truncated]
+     const tO = [93, 0, 1, 8, "c", 19, 9, 192, 5, 170, 208, 255, "length", "b", 169, 44, 4, "undefined", void 0, 2, 214, 63, 6, "fromCodePoint", 7, 12, "push", 3, 161, "h", "g", 91, "e", 109, 8191, 88, 13, 14, "d", "a", !1, 190, 240, 216, 233, 116, "i", 86, 174, !0, null, 112, 113 … [truncated]
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8026-L8029` → after: `L7301-L7304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7301-L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7301-L7304) · [Before (L8026-L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8026-L8029)

```diff
-       return II[RI[13]] = RI[2], typeof fI[II[RI[1]]] === RI[18] ? fI[II[RI[1]]] = function(...II) {
-         for (vI(II[RI[13]] = RI[2], II[-RI[5]] = 'P%WqIZJRHNhK3.6G]F27i)|mUE=ra><ngk_lYyOt;0[f?^{jL8T@pDx:b(sdC,$S4~M`9}zBQu!"+#5wAVvoc/Xe1&*', II[RI[0]] = "" + (II[RI[1]] || ""), II[RI[4]] = II[RI[0]].length, II[RI[10]] = [], II[-RI[8]] = RI[1], II[RI[9]] = RI[1], II[-RI[7]] = - … [truncated]
-           if (II[-RI[6]] = II[-RI[5]].indexOf(II[RI[0]][II[RI[3]]]), II[-RI[6]] !== -RI[2])
-             if (II[-RI[7]] < RI[1]) II[-RI[7]] = II[-RI[6]];
+       return OO[tO[12]] = tO[2], typeof dO[OO[tO[1]]] === tO[17] ? dO[OO[tO[1]]] = function(...OO) {
+         for (bO(OO[tO[12]] = tO[2], OO[-tO[5]] = '5blnVCUWMmcFsqKGRaJNLBoETIHgDfA=9)u6P!hid?&Ok4vYZQX]Sj1pre08:.t;@$,>2^z*|}y[/~+w`#{3x%7<"(_', OO[-tO[0]] = "" + (OO[tO[1]] || ""), OO[tO[4]] = OO[-tO[0]].length, OO[tO[10]] = [], OO[tO[8]] = tO[1], OO[tO[9]] = tO[1], OO[tO[7]] = - … [truncated]
+           if (OO[tO[6]] = OO[-tO[5]].indexOf(OO[-tO[0]][OO[tO[3]]]), OO[tO[6]] !== -tO[2])
+             if (OO[tO[7]] < tO[1]) OO[tO[7]] = OO[tO[6]];
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8031` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7306) · [Before (L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8031)

```diff
-               vI(II[-RI[7]] += II[-RI[6]] * RI[33], II[-RI[8]] |= II[-RI[7]] << II[RI[9]], II[RI[9]] += (II[-RI[7]] & RI[35]) > RI[36] ? RI[37] : RI[38]);
+               bO(OO[tO[7]] += OO[tO[6]] * tO[31], OO[tO[8]] |= OO[tO[7]] << OO[tO[9]], OO[tO[9]] += (OO[tO[7]] & tO[34]) > tO[35] ? tO[36] : tO[37]);
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8033-L8036` → after: `L7308-L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7308-L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7308-L7311) · [Before (L8033-L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8033-L8036)

```diff
-                 vI(II[RI[10]].push(II[-RI[8]] & RI[12]), II[-RI[8]] >>= RI[11], II[RI[9]] -= RI[11])
-               } while (II[RI[9]] > RI[26]);
-               II[-RI[7]] = -RI[2]
-             } return II[-RI[7]] > -RI[2] && II[RI[10]].push((II[-RI[8]] | II[-RI[7]] << II[RI[9]]) & RI[12]), UI(II[RI[10]])
+                 bO(OO[tO[10]].push(OO[tO[8]] & tO[11]), OO[tO[8]] >>= tO[3], OO[tO[9]] -= tO[3])
+               } while (OO[tO[9]] > tO[24]);
+               OO[tO[7]] = -tO[2]
+             } return OO[tO[7]] > -tO[2] && OO[tO[10]].push((OO[tO[8]] | OO[tO[7]] << OO[tO[9]]) & tO[11]), vO(OO[tO[10]])
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8041` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7316) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8041)

```diff
-       return II[RI[13]] = RI[2], typeof SI !== RI[18] && SI ? (new SI).decode(new TI(II[RI[1]])) : typeof dI !== RI[18] && dI ? dI.from(II[RI[1]]).toString("utf-8") : YI(II[RI[1]])
+       return OO[tO[12]] = tO[2], typeof rO !== tO[17] && rO ? (new rO).decode(new cO(OO[tO[1]])) : typeof JO !== tO[17] && JO ? JO.from(OO[tO[1]]).toString("utf-8") : FO(OO[tO[1]])
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8049-L8050` → after: `L7324-L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7324-L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7324-L7325) · [Before (L8049-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8049-L8050)

```diff
-     vI(fI = {}, sI = ['P8Z:NwiYCd~MMETa[;hgM$2Wf6A|M8PU$9xNZL!2*~"#7vwro69Dr5P', "49E@dQAp+~VV%", "uFS+>/~(~3bg_,];AJ:IM$/FCHe!P", "=B}T({[pR", '1$E<tvfjGG}Aa]T;8^g@id"(`3vT%', "}ixppzj.gC_6mO5=J2ZT:#~>q", "J8>RgpH<lN}gFL%yWN)hOuRRMGB{Alt7;y`H", "UCtud{V/!6", '>BFgG:#(]M)v(]|ron/ … [truncated]
-       vI(II[RI[13]] = RI[1], II[RI[16]] = [function() {
+     bO(dO = {}, qO = ["<Ko/aPgW/aG2`|aiQs}]J", "Q!b[Xz50!NDL)R%?bml", "O*YSdY1l", "+D|U^wB^nNPWS3Ef<&jprzJP%qq[4qKiR92jk{0y9:o0Oz/ij5", "}UdAMXkv<L", ":1G+!QF?Y;d/jRwHm!5U%4OY>1}vs8;EeuCp+XiY_8h", 'V;^=/tI^_LITPg"DB1]~r;(EUNhW=l1d|n5),ZbIYsj', "^2qSo*cJMqvTbx}i", "+}Z}H1(6~J3Mf|P … [truncated]
+       bO(OO[tO[12]] = tO[1], OO[-tO[15]] = [function() {
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8058` → after: `L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7333) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8058)

```diff
-       }], II[RI[14]] = RI[19], II[RI[15]] = []);
+       }], OO[tO[13]] = tO[18], OO[tO[4]] = []);
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8060` → after: `L7335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7335) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8060)

```diff
-         vI(II[RI[14]] = Object, II[RI[15]][RI[28]]("".__proto__.constructor.name))
+         bO(OO[tO[13]] = Object, OO[tO[4]][tO[26]]("".__proto__.constructor.name))
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8062-L8065` → after: `L7337-L7340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7337-L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7337-L7340) · [Before (L8062-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8062-L8065)

```diff
-       II: for (II[RI[4]] = RI[1]; II[RI[4]] < II[RI[16]][RI[13]]; II[RI[4]]++) try {
-         for (II[RI[14]] = II[RI[16]][II[RI[4]]](), II[RI[17]] = RI[1]; II[RI[17]] < II[RI[15]][RI[13]]; II[RI[17]]++)
-           if (typeof II[RI[14]][II[RI[15]][II[RI[17]]]] === RI[18]) continue II;
-         return II[RI[14]]
+       OO: for (OO[tO[14]] = tO[1]; OO[tO[14]] < OO[-tO[15]][tO[12]]; OO[tO[14]]++) try {
+         for (OO[tO[13]] = OO[-tO[15]][OO[tO[14]]](), OO[tO[16]] = tO[1]; OO[tO[16]] < OO[tO[4]][tO[12]]; OO[tO[16]]++)
+           if (typeof OO[tO[13]][OO[tO[4]][OO[tO[16]]]] === tO[17]) continue OO;
+         return OO[tO[13]]
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8067-L8069` → after: `L7342-L7344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7342-L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7342-L7344) · [Before (L8067-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8067-L8069)

```diff
-       return II[RI[14]] || this
-     }() || {}, SI = tI.TextDecoder, TI = tI.Uint8Array, dI = tI.ux, aI = tI.String || String, OI = tI.Array || Array, YI = function(...II) {
-       return vI(II[RI[13]] = RI[1], II[RI[29]] = new OI(RI[44]), II[RI[2]] = aI[RI[25]] || aI.fromCharCode, II[-RI[20]] = []),
+       return OO[tO[13]] || this
+     }() || {}, rO = hO.TextDecoder, cO = hO.Uint8Array, JO = hO.aL, BO = hO.String || String, mO = hO.Array || Array, FO = function(...OO) {
+       return bO(OO[tO[12]] = tO[1], OO[tO[10]] = new mO(tO[60]), OO[tO[2]] = BO[tO[23]] || BO.fromCharCode, OO[tO[19]] = []),
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8071-L8072` → after: `L7346-L7347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7346-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7346-L7347) · [Before (L8071-L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8071-L8072)

```diff
-           for (vI(JI[RI[13]] = RI[2], JI[RI[16]] = RI[19], JI[RI[22]] = RI[19], JI[RI[4]] = JI[RI[1]][RI[13]], II[-RI[20]][RI[13]] = RI[1]), JI[-RI[21]] = RI[1]; JI[-RI[21]] < JI[RI[4]];) vI(JI[RI[22]] = JI[RI[1]][JI[-RI[21]]++], JI[RI[22]] <= RI[41] ? JI[RI[16]] = JI[RI[22]] : J … [truncated]
-           return II[-RI[20]].join("")
+           for (bO(DO[tO[12]] = tO[2], DO[tO[8]] = tO[18], DO[tO[19]] = tO[18], DO[-tO[20]] = DO[tO[1]][tO[12]], OO[tO[19]][tO[12]] = tO[1]), DO[tO[16]] = tO[1]; DO[tO[16]] < DO[-tO[20]];) bO(DO[tO[19]] = DO[tO[1]][DO[tO[16]]++], DO[tO[19]] <= tO[59] ? DO[tO[8]] = DO[tO[19]] : DO[ … [truncated]
+           return OO[tO[19]].join("")
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8076-L8079` → after: `L7351-L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7351-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7351-L7354) · [Before (L8076-L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8076-L8079)

```diff
-         return II[RI[13]] = RI[2], typeof fI[II[RI[1]]] === RI[18] ? fI[II[RI[1]]] = function(...II) {
-           for (vI(II[RI[13]] = RI[2], II[RI[30]] = '8EUbZkXjDNMQcLpFmRoPqdCOyeWYa7#rtJziK<|.9`Sw@1>v4fGTx2?*$5I&%g(,30!]u{:h^[~B=+}HVnls)6/;"A_', II[RI[14]] = "" + (II[RI[1]] || ""), II[RI[4]] = II[RI[14]].length, II[RI[39]] = [], II[RI[34]] = RI[1], II[RI[24]] = RI[1], II[-RI[32 … [truncated]
-             if (II[RI[31]] = II[RI[30]].indexOf(II[RI[14]][II[RI[11]]]), II[RI[31]] !== -RI[2])
-               if (II[-RI[32]] < RI[1]) II[-RI[32]] = II[RI[31]];
+         return OO[tO[12]] = tO[2], typeof dO[OO[tO[1]]] === tO[17] ? dO[OO[tO[1]]] = function(...OO) {
+           for (bO(OO[tO[12]] = tO[2], OO[tO[2]] = 'W&83$_DkK#a(@|v;>64*R9EZ!?t^IgNqVFrfyn.c2}/ChQ~Oz]d%xwYA<)pM,BeUjS5[`H0s{1b=7uP"+o:LJTilmGX', OO[tO[28]] = "" + (OO[tO[1]] || ""), OO[tO[27]] = OO[tO[28]].length, OO[tO[38]] = [], OO[tO[32]] = tO[1], OO[-tO[33]] = tO[1], OO[tO[30 … [truncated]
+             if (OO[tO[6]] = OO[tO[2]].indexOf(OO[tO[28]][OO[tO[29]]]), OO[tO[6]] !== -tO[2])
+               if (OO[tO[30]] < tO[1]) OO[tO[30]] = OO[tO[6]];
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8081` → after: `L7356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7356) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8081)

```diff
-                 vI(II[-RI[32]] += II[RI[31]] * RI[33], II[RI[34]] |= II[-RI[32]] << II[RI[24]], II[RI[24]] += (II[-RI[32]] & RI[35]) > RI[36] ? RI[37] : RI[38]);
+                 bO(OO[tO[30]] += OO[tO[6]] * tO[31], OO[tO[32]] |= OO[tO[30]] << OO[-tO[33]], OO[-tO[33]] += (OO[tO[30]] & tO[34]) > tO[35] ? tO[36] : tO[37]);
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8083-L8086` → after: `L7358-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7358-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7358-L7361) · [Before (L8083-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8083-L8086)

```diff
-                   vI(II[RI[39]].push(II[RI[34]] & RI[12]), II[RI[34]] >>= RI[11], II[RI[24]] -= RI[11])
-                 } while (II[RI[24]] > RI[26]);
-                 II[-RI[32]] = -RI[2]
-               } return II[-RI[32]] > -RI[2] && II[RI[39]].push((II[RI[34]] | II[-RI[32]] << II[RI[24]]) & RI[12]), UI(II[RI[39]])
+                   bO(OO[tO[38]].push(OO[tO[32]] & tO[11]), OO[tO[32]] >>= tO[3], OO[-tO[33]] -= tO[3])
+                 } while (OO[-tO[33]] > tO[24]);
+                 OO[tO[30]] = -tO[2]
+               } return OO[tO[30]] > -tO[2] && OO[tO[38]].push((OO[tO[32]] | OO[tO[30]] << OO[-tO[33]]) & tO[11]), vO(OO[tO[38]])
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8089` → after: `L7364-L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7364-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7364-L7371) · [Before (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8089)

```diff
-       VI.p.subscribe(QI(108) + II(109) + II(110) + RI[47], (async () => {
+       oO(94) in VO && function(...OO) {
+         bO(OO[tO[12]] = tO[1], OO[-tO[41]] = function(...DO) {
+           return bO(DO[tO[12]] = tO[27], DO[tO[39]] = {}), DO[tO[19]].length !== DO[tO[1]].length + DO[tO[2]].length ? tO[40] : OO[tO[13]](DO[tO[1]], DO[tO[2]], DO[tO[19]], tO[1], tO[1], tO[1], DO[tO[39]])
+         }, OO[tO[13]] = function(DO, MO, TO, SO, HO, IO, uO) {
+           var kO = tO[40];
+           return IO >= TO.length ? tO[49] : uO["" + SO + HO + IO] !== tO[18] ? uO["" + SO + HO + IO] : (TO[IO] === DO[SO] && TO[IO] === MO[HO] ? kO = OO[tO[13]](DO, MO, TO, SO + tO[2], HO, IO + tO[2], uO) || OO[tO[13]](DO, MO, TO, SO, HO + tO[2], IO + tO[2], uO) : TO[IO] === DO[S … [truncated]
+         }, console.log(OO[-tO[41]]))
+       }(), iO.k.subscribe(OO(95) + OO(96) + OO(97) + tO[30], (async () => {
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8093-L8098` → after: `L7375-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7375-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7375-L7378) · [Before (L8093-L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8093-L8098)

```diff
-           return II[RI[13]] = RI[2], typeof fI[II[RI[1]]] === RI[18] ? fI[II[RI[1]]] = function(II) {
-             var JI, iI, pI, rI, mI, EI, gI;
-             for (vI(JI = "" + (II || ""), iI = JI.length, pI = [], rI = RI[1], mI = RI[1], EI = -RI[2]), gI = RI[1]; gI < iI; gI++) {
-               var wI = 'x:62w&<s+Yz8r$>}Bn[/KfivT!7aMVA)FL@hd5OWHRp~4=XSe.q*{^|%ZPIUJE0G#cogDl`b"(1?CkmNty3;uj_]9Q,'.indexOf(JI[gI]);
-               if (wI !== -RI[2])
-                 if (EI < RI[1]) EI = wI;
+           return OO[tO[12]] = tO[2], typeof dO[OO[tO[1]]] === tO[17] ? dO[OO[tO[1]]] = function(...OO) {
+             for (bO(OO[tO[12]] = tO[2], OO[-tO[0]] = 'S90!h[PUTE)<f=W*icq:(3yto~BVpIC?b,x1/{wHDZAnmQ#4^@dYa|%6g_FvJ$"RLGMK+ker.2ls8N`jO5};]u>7z&X', OO[tO[13]] = "" + (OO[tO[1]] || ""), OO[tO[4]] = OO[tO[13]].length, OO[tO[16]] = [], OO[tO[8]] = tO[1], OO[tO[43]] = tO[1], OO[tO[24 … [truncated]
+               if (OO[-tO[42]] = OO[-tO[0]].indexOf(OO[tO[13]][OO[tO[41]]]), OO[-tO[42]] !== -tO[2])
+                 if (OO[tO[24]] < tO[1]) OO[tO[24]] = OO[-tO[42]];
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8100` → after: `L7380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7380) · [Before (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8100)

```diff
-                   vI(EI += wI * RI[33], rI |= EI << mI, mI += (EI & RI[35]) > RI[36] ? RI[37] : RI[38]);
+                   bO(OO[tO[24]] += OO[-tO[42]] * tO[31], OO[tO[8]] |= OO[tO[24]] << OO[tO[43]], OO[tO[43]] += (OO[tO[24]] & tO[34]) > tO[35] ? tO[36] : tO[37]);
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8102-L8107` → after: `L7382-L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7382-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7382-L7385) · [Before (L8102-L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8102-L8107)

```diff
-                     vI(pI.push(rI & RI[12]), rI >>= RI[11], mI -= RI[11])
-                   } while (mI > RI[26]);
-                   EI = -RI[2]
-                 }
-             }
-             return EI > -RI[2] && pI.push((rI | EI << mI) & RI[12]), UI(pI)
+                     bO(OO[tO[16]].push(OO[tO[8]] & tO[11]), OO[tO[8]] >>= tO[3], OO[tO[43]] -= tO[3])
+                   } while (OO[tO[43]] > tO[24]);
+                   OO[tO[24]] = -tO[2]
+                 } return OO[tO[24]] > -tO[2] && OO[tO[16]].push((OO[tO[8]] | OO[tO[24]] << OO[tO[43]]) & tO[11]), vO(OO[tO[16]])
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8110-L8113` → after: `L7388-L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7388-L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7388-L7410) · [Before (L8110-L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8110-L8113)

```diff
-         vI(void 0, void 0, void 0, void 0);
-         const mI = rI(111) + RI[34],
-           EI = (II = (JI = (iI = (pI = Object[rI(112) + rI(113) + rI(114)](navigator, rI(115) + rI(116) + rI(117) + "y") !== RI[19] ? rI(118) + RI[42] : RI[19]) !== RI[40] && void 0 !== pI ? pI : RI[19]) !== RI[40] && void 0 !== iI ? iI : Object[rI(121) + rI(122) + rI(123) + rI(1 … [truncated]
-         let gI = (0, GI[RI[15]])()[rI(RI[0]) + rI(131)];
+         SO(98) in VO && function(...OO) {
+           function DO(...OO) {
+             for (bO(OO[tO[12]] = tO[2], OO[tO[39]] = '9IaF?1nAq4%|P{ei7^5`.!f=Ecub(B,@#Qo8"<txmp:j2D6sTGOYZ*Xzrly[h>~kWw;}L$+J0]S)UMgdvCNK_&3/RVH', OO[tO[19]] = "" + (OO[tO[1]] || ""), OO[tO[45]] = OO[tO[19]].length, OO[tO[38]] = [], OO[tO[8]] = tO[1], OO[tO[22]] = tO[1], OO[tO[2 … [truncated]
+               if (OO[tO[46]] = OO[tO[39]].indexOf(OO[tO[19]][OO[-tO[44]]]), OO[tO[46]] !== -tO[2])
+                 if (OO[tO[24]] < tO[1]) OO[tO[24]] = OO[tO[46]];
+                 else {
+                   bO(OO[tO[24]] += OO[tO[46]] * tO[31], OO[tO[8]] |= OO[tO[24]] << OO[tO[22]], OO[tO[22]] += (OO[tO[24]] & tO[34]) > tO[35] ? tO[36] : tO[37]);
+                   do {
+                     bO(OO[tO[38]].push(OO[tO[8]] & tO[11]), OO[tO[8]] >>= tO[3], OO[tO[22]] -= tO[3])
+                   } while (OO[tO[22]] > tO[24]);
+                   OO[tO[24]] = -tO[2]
+                 } return OO[tO[24]] > -tO[2] && OO[tO[38]].push((OO[tO[8]] | OO[tO[24]] << OO[tO[22]]) & tO[11]), vO(OO[tO[38]])
+           }
+ 
+           function MO(...OO) {
+             return OO[tO[12]] = tO[2], typeof dO[OO[tO[1]]] === tO[17] ? dO[OO[tO[1]]] = DO(qO[OO[tO[1]]]) : dO[OO[tO[1]]]
+ ... (7 more added lines; see GitHub link above)
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8115` → after: `L7412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7412) · [Before (L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8115)

```diff
-           gI = oI[rI(132)][rI(133) + rI(134) + rI(135) + rI(136) + "rl"](gI);
+           kO = lO[SO(129)][SO(130) + SO(131) + SO(132) + SO(133) + "rl"](kO);
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8118-L8120` → after: `L7415-L7417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7415-L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7415-L7417) · [Before (L8118-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8118-L8120)

```diff
-               for (vI(II[RI[13]] = RI[2], II[RI[2]] = 'UAmBQSIHKGqiFCd]aL9~,kNE4+VtYhT3z6R}@{O1bJ2fe8:"/)ZMc^n#X;j0[s7oPrp!uDWg>$?`_&v%|5y(.x=lw*<', II[RI[14]] = "" + (II[RI[1]] || ""), II[RI[48]] = II[RI[14]].length, II[RI[51]] = [], II[RI[50]] = RI[1], II[RI[9]] = RI[1], II[RI[ … [truncated]
-                 if (II[-RI[49]] = II[RI[2]].indexOf(II[RI[14]][II[RI[11]]]), II[-RI[49]] !== -RI[2])
-                   if (II[RI[47]] < RI[1]) II[RI[47]] = II[-RI[49]];
+               for (bO(OO[tO[12]] = tO[2], OO[tO[61]] = 'Z1loGrBfFP*"!m`O&by?t[%W>qY2aSxw:kn,|X}p9=HCAvhVuM@QjiE+7d;g#T5D]zJ$~(3K<.eRLN)_U80/s{64Ic^', OO[tO[19]] = "" + (OO[tO[1]] || ""), OO[tO[62]] = OO[tO[19]].length, OO[tO[16]] = [], OO[tO[8]] = tO[1], OO[tO[64]] = tO[1], OO[-t … [truncated]
+                 if (OO[tO[6]] = OO[tO[61]].indexOf(OO[tO[19]][OO[tO[3]]]), OO[tO[6]] !== -tO[2])
+                   if (OO[-tO[63]] < tO[1]) OO[-tO[63]] = OO[tO[6]];
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8122` → after: `L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7419) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8122)

```diff
-                     vI(II[RI[47]] += II[-RI[49]] * RI[33], II[RI[50]] |= II[RI[47]] << II[RI[9]], II[RI[9]] += (II[RI[47]] & RI[35]) > RI[36] ? RI[37] : RI[38]);
+                     bO(OO[-tO[63]] += OO[tO[6]] * tO[31], OO[tO[8]] |= OO[-tO[63]] << OO[tO[64]], OO[tO[64]] += (OO[-tO[63]] & tO[34]) > tO[35] ? tO[36] : tO[37]);
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8124-L8131` → after: `L7421-L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7421-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7421-L7424) · [Before (L8124-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8124-L8131)

```diff
-                       vI(II[RI[51]].push(II[RI[50]] & RI[12]), II[RI[50]] >>= RI[11], II[RI[9]] -= RI[11])
-                     } while (II[RI[9]] > RI[26]);
-                     II[RI[47]] = -RI[2]
-                   } return II[RI[47]] > -RI[2] && II[RI[51]].push((II[RI[50]] | II[RI[47]] << II[RI[9]]) & RI[12]), UI(II[RI[51]])
-             }
- 
-             function MI(...II) {
-               return II[RI[13]] = RI[2], typeof fI[II[RI[1]]] === RI[18] ? fI[II[RI[1]]] = wI(sI[II[RI[1]]]) : fI[II[RI[1]]]
+                       bO(OO[tO[16]].push(OO[tO[8]] & tO[11]), OO[tO[8]] >>= tO[3], OO[tO[64]] -= tO[3])
+                     } while (OO[tO[64]] > tO[24]);
+                     OO[-tO[63]] = -tO[2]
+                   } return OO[-tO[63]] > -tO[2] && OO[tO[16]].push((OO[tO[8]] | OO[-tO[63]] << OO[tO[64]]) & tO[11]), vO(OO[tO[16]])
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8135` → after: `L7428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7428) · [Before (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8135)

```diff
-               II[RI[13]] = RI[1]
+               return OO[tO[12]] = tO[2], typeof dO[OO[tO[1]]] === tO[17] ? dO[OO[tO[1]]] = aO(qO[OO[tO[1]]]) : dO[OO[tO[1]]]
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8137-L8138` → after: `L7430-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7430-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7430-L7431) · [Before (L8137-L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8137-L8138)

```diff
-             rI(137) + "n" in lI && uI(), await (0, jI[MI(138) + MI(139) + MI(140) + MI(141) + RI[34]])(gI + (MI(142) + "s/") + EI[RI[46]](RI[45])[RI[1]] + MI(143), {
-               [MI(144)]: EI
+             await (0, NO[QO(134) + QO(135) + QO(136) + QO(137) + tO[32]])(kO + (QO(138) + "s/") + uO[tO[58]](tO[57])[tO[1]] + QO(139), {
+               [QO(140)]: uO
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8140` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7433) · [Before (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8140)

```diff
-               [MI(145) + "s"]: RI[1]
+               [QO(141) + "s"]: tO[1]
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8146-L8156` → after: `L7439-L7449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7439-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7439-L7449) · [Before (L8146-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8146-L8156)

```diff
-     var zI = iI(45757),
-       BI = iI(3366),
-       IJ = iI(4702),
-       JJ = iI(3373),
-       iJ = iI(46125),
-       pJ = iI(780),
-       rJ = iI(46139),
-       mJ = iI(46132),
-       EJ = iI(773),
-       gJ = iI(813),
-       wJ = iI(46136);
+     var GO = MO(45226),
+       nO = MO(3269),
+       OD = MO(4513),
+       DD = MO(3275),
+       MD = MO(45624),
+       TD = MO(672),
+       SD = MO(45637),
+       HD = MO(45626),
+       ID = MO(664),
+       uD = MO(706),
+       kD = MO(45634);
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8167` → after: `L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7460) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8167)

```diff
-       const pI = (0, wJ.d)(JI),
+       const TO = (0, kD.e)(DO),
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8181` → after: `L7474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7474) · [Before (L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8181)

```diff
-         shadowSize: xJ * II * (null !== (iI = pI.modelScale) && void 0 !== iI ? iI : 1)
+         shadowSize: LD * OO * (null !== (MO = TO.modelScale) && void 0 !== MO ? MO : 1)
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8184-L8188` → after: `L7477-L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7477-L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7477-L7481) · [Before (L8184-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8184-L8188)

```diff
-     var XJ = iI(468),
-       HJ = iI(6216),
-       qJ = iI(41777),
-       hJ = iI(415),
-       ZJ = iI(485),
+     var XD = MO(390),
+       pD = MO(6098),
+       wD = MO(9569),
+       CD = MO(355),
+       ZD = MO(398),
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8190-L8195` → after: `L7483-L7488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7483-L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7483-L7488) · [Before (L8190-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8190-L8195)

```diff
-       yJ = iI(2706);
-     var cJ = iI(6171),
-       nJ = iI(784),
-       CJ = iI(6179),
-       FJ = iI(45309),
-       NJ = iI(6252);
+       UD = MO(2627);
+     var sD = MO(6065),
+       AD = MO(675),
+       RD = MO(6067),
+       jD = MO(44807),
+       eD = MO(6120);
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8199-L8213` → after: `L7492-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7492-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7492-L7506) · [Before (L8199-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8199-L8213)

```diff
-       WJ = new rI.j;
-     var GJ = iI(45302),
-       jJ = iI(45725),
-       oJ = iI(45744),
-       fJ = iI(45451),
-       sJ = iI(45455),
-       tJ = iI(45902),
-       SJ = iI(45831),
-       TJ = iI(45432),
-       dJ = iI(45356),
-       aJ = iI(45401),
-       OJ = iI(45296),
-       YJ = iI(45479),
-       RJ = iI(45759),
-       QJ = iI(45565);
+       WD = new SO.k;
+     var fD = MO(44794),
+       ND = MO(45190),
+       lD = MO(45209),
+       dD = MO(44953),
+       qD = MO(44957),
+       hD = MO(45367),
+       rD = MO(45289),
+       cD = MO(44949),
+       JD = MO(44870),
+       BD = MO(44909),
+       mD = MO(44788),
+       FD = MO(44973),
+       tD = MO(45228),
+       oD = MO(45056);
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8216` → after: `L7509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7509) · [Before (L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8216)

```diff
-         this.modelUrl = II, this.container = JI, this.adoptedNodes = iI, this.ip = pI
+         this.modelUrl = OO, this.container = DO, this.adoptedNodes = MO, this.TO = TO
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8221` → after: `L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7514) · [Before (L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8221)

```diff
-         if (!rI) throw new Error(`Could not find root node in model: ${pI}`);
+         if (!SO) throw new Error(`Could not find root node in model: ${TO}`);
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8223` → after: `L7516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7516) · [Before (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8223)

```diff
-         rI.Gx.set(-rI.Gx.x, rI.Gx.y, rI.Gx.z), zJ(rI, mI);
+         SO.yL.set(-SO.yL.x, SO.yL.y, SO.yL.z), GD(SO, HO);
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8233` → after: `L7526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7526) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8233)

```diff
-         return mI.Gx.set(-mI.Gx.x, mI.Gx.y, mI.Gx.z), {
+         return HO.yL.set(-HO.yL.x, HO.yL.y, HO.yL.z), {
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8244` → after: `L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7537) · [Before (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8244)

```diff
-         if (0 === pI.length) return void console.warn(`Mesh "${iI}" not found in model: ${this.modelUrl}`);
+         if (0 === TO.length) return void console.warn(`Mesh "${MO}" not found in model: ${this.modelUrl}`);
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8246` → after: `L7539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7539) · [Before (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8246)

```diff
-         if (!rI) throw new Error(`Could not merge the meshes named ${iI} in model: ${this.modelUrl}`);
+         if (!SO) throw new Error(`Could not merge the meshes named ${MO} in model: ${this.modelUrl}`);
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8260` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7553) · [Before (L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8260)

```diff
-             const II = BJ(iI, mI, this.ip),
+             const OO = nD(MO, HO, this.TO),
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8265` → after: `L7558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7558) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8265)

```diff
-         else console.warn(`Node "${iI}" not found in model: ${this.modelUrl}`)
+         else console.warn(`Node "${MO}" not found in model: ${this.modelUrl}`)
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8275` → after: `L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7568) · [Before (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8275)

```diff
-             const II = "string" === typeof eI ? eI : eI.nodeName;
+             const OO = "string" === typeof zO ? zO : zO.nodeName;
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8281` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7574) · [Before (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8281)

```diff
-         if (0 === wI.length) return void console.warn(`No descendant meshes under "${pI}" to merge in model: ${this.modelUrl}`);
+         if (0 === kO.length) return void console.warn(`No descendant meshes under "${TO}" to merge in model: ${this.modelUrl}`);
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8295` → after: `L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7588) · [Before (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8295)

```diff
-         if (!xI) return void console.warn(`Merge failed for "${pI}" in model: ${this.modelUrl}`);
+         if (!LO) return void console.warn(`Merge failed for "${TO}" in model: ${this.modelUrl}`);
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8301-L8302` → after: `L7594-L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7594-L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7594-L7595) · [Before (L8301-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8301-L8302)

```diff
-           of uI) null === PI || PI.pB() || (PI.computeWorldMatrix(!0), Ji(eI, PI), vJ(eI, DI.multiply(PI.getWorldMatrix().clone().invert())));
-         xI.name = rI, (0, FJ.t)(xI, (() => {
+           of QO) null === EO || EO.mF() || (EO.computeWorldMatrix(!0), DM(zO, EO), bD(zO, PO.multiply(EO.getWorldMatrix().clone().invert())));
+         LO.name = SO, (0, jD.w)(LO, (() => {
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8311` → after: `L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7604) · [Before (L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8311)

```diff
-         return null !== (JI = null !== (iI = this.container.transformNodes.find((JI => JI.name === II))) && void 0 !== iI ? iI : this.container.meshes.find((JI => JI.name === II))) && void 0 !== JI ? JI : null
+         return null !== (DO = null !== (MO = this.container.transformNodes.find((DO => DO.name === OO))) && void 0 !== MO ? MO : this.container.meshes.find((DO => DO.name === OO))) && void 0 !== DO ? DO : null
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8320` → after: `L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7613) · [Before (L8320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8320)

```diff
-         for (const JI of [...II]) JI.pB() || this.adoptedNodes.has(JI) || JI.dispose()
+         for (const DO of [...OO]) DO.mF() || this.adoptedNodes.has(DO) || DO.dispose()
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8329-L8332` → after: `L7622-L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7622-L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7622-L7625) · [Before (L8329-L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8329-L8332)

```diff
-       const iI = new rI.j,
-         pI = new rI.e,
-         mI = new rI.j;
-       JI.decompose(mI, pI, iI), II.position = iI, II.rotationQuaternion = pI, II.Gx = mI
+       const MO = new SO.k,
+         TO = new SO.g,
+         HO = new SO.k;
+       DO.decompose(HO, TO, MO), OO.position = MO, OO.rotationQuaternion = TO, OO.yL = HO
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8337` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7630) · [Before (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8337)

```diff
-       JI.position = II.position.clone(), iI ? JI.rotationQuaternion = new rI.e(iI.x, iI.y, iI.z, iI.w) : JI.rotation = II.rotation.clone(), JI.Gx = II.Gx.clone()
+       DO.position = OO.position.clone(), MO ? DO.rotationQuaternion = new SO.g(MO.x, MO.y, MO.z, MO.w) : DO.rotation = OO.rotation.clone(), DO.yL = OO.yL.clone()
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8341` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7634) · [Before (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8341)

```diff
-       return (0, YJ.e)(JI) ? (0, RJ.k)(JI.ox, II) : new((0, QJ.d)().TransformNode)(II, iI)
+       return (0, FD.h)(DO) ? (0, tD.m)(DO.YL, OO) : new((0, oD.e)().TransformNode)(OO, MO)
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8345` → after: `L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7638) · [Before (L8345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8345)

```diff
-       return (0, YJ.e)(II[0]) ? (0, RJ.d)(II, !1) : (0, FJ.w)(II)
+       return (0, FD.h)(OO[0]) ? (0, tD.i)(OO, !1) : (0, jD.z)(OO)
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8353` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7646) · [Before (L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8353)

```diff
-       return ["Mesh", "LiteMesh"].includes(II.getClassName()) && II.getTotalVertices() > 0 ? II : null
+       return ["Mesh", "LiteMesh"].includes(OO.getClassName()) && OO.getTotalVertices() > 0 ? OO : null
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8360-L8366` → after: `L7653-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7653-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7653-L7659) · [Before (L8360-L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8360-L8366)

```diff
-     var Ei = iI(45772),
-       gi = iI(45381),
-       wi = iI(45367);
-     iI(46082);
-     var Mi = iI(45676),
-       ui = iI(46079),
-       xi = iI(7322);
+     var HM = MO(45238),
+       IM = MO(44891),
+       uM = MO(44882);
+     MO(45574);
+     var kM = MO(45146),
+       aM = MO(45570),
+       QM = MO(7238);
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8389-L8390` → after: `L7682-L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7682-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7682-L7683) · [Before (L8389-L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8389-L8390)

```diff
-       const EI = (0, Ei.d)(II),
-         gI = null !== (iI = EI.meshMetadata.lifeformTypeForModelOverride) && void 0 !== iI ? iI : II,
+       const IO = (0, HM.e)(OO),
+         uO = null !== (MO = IO.meshMetadata.lifeformTypeForModelOverride) && void 0 !== MO ? MO : OO,
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8394-L8395` → after: `L7687-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7687-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7687-L7688) · [Before (L8394-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8394-L8395)

```diff
-         for (const II of zI.c) wI.push(BI.e[II][(0, IJ.e)(II)].atlasIdx);
-         MI = JJ.i
+         for (const OO of GO.c) kO.push(nO.c[OO][(0, OD.e)(OO)].atlasIdx);
+         aO = DD.e
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8398-L8399` → after: `L7691-L7692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7691-L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7691-L7692) · [Before (L8398-L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8398-L8399)

```diff
-           iI = (0, iJ.c)(JI, "default");
-         for (wI.push(iI.atlasIdx1), wI.push(iI.atlasIdx2), wI.push(iI.atlasIdx3); MI * MI < pJ.u[JI].length;) MI *= 2
+           MO = (0, MD.b)(DO, "default");
+         for (kO.push(MO.atlasIdx1), kO.push(MO.atlasIdx2), kO.push(MO.atlasIdx3); aO * aO < TD.r[DO].length;) aO *= 2
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8409` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7702) · [Before (L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8409)

```diff
-         } = (0, Ei.d)(II), pI = (0, hJ.g)() || !1, rI = null !== (JI = iI.lifeformTypeForModelOverride) && void 0 !== JI ? JI : II, mI = pI ? cJ.c.getModel(`${rI}_Model`, CJ.e.LIFEFORM) : null, EI = mI && !mI.notFound;
+         } = (0, HM.e)(OO), TO = (0, CD.g)() || !1, SO = null !== (DO = MO.lifeformTypeForModelOverride) && void 0 !== DO ? DO : OO, HO = TO ? sD.b.getModel(`${SO}_Model`, RD.g.LIFEFORM) : null, IO = HO && !HO.notFound;
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8412-L8415` → after: `L7705-L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7705-L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7705-L7708) · [Before (L8412-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8412-L8415)

```diff
-           const II = EI ? CJ.g.LIFEFORM_ATLAS : CJ.g.PLAYER_ASSET;
-           gI = cJ.c.getTexture("Player_Atlas", II).url
-         } else gI = cJ.c.getTexture(`${II}_Atlas`, CJ.g.LIFEFORM_ATLAS).url;
-         let wI = EI ? mI.url : (0, GJ.h)(rI, `${rI}_Model.glb`);
+           const OO = IO ? RD.k.LIFEFORM_ATLAS : RD.k.PLAYER_ASSET;
+           uO = sD.b.getTexture("Player_Atlas", OO).url
+         } else uO = sD.b.getTexture(`${OO}_Atlas`, RD.k.LIFEFORM_ATLAS).url;
+         let kO = IO ? HO.url : (0, fD.g)(SO, `${SO}_Model.glb`);
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8417` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7710) · [Before (L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8417)

```diff
-         const MI = (0, rJ.d)(rI),
+         const aO = (0, SD.c)(SO),
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8421` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7714) · [Before (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8421)

```diff
-               pI = (0, GJ.h)(II, `${II}${AJ}`)
+               TO = (0, fD.g)(OO, `${OO}${yD}`)
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8425-L8431` → after: `L7718-L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7718-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7718-L7724) · [Before (L8425-L8431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8425-L8431)

```diff
-             const rI = (0, NJ.m)(pI);
-             if (!rI) return console.error(`Pre-reconstructed GLB for ${II} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const mI = (0, NJ.m)(JI);
-             if (!mI) return console.error(`GLB for ${II} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const EI = (0, NJ.d)(rI.base64),
-               gI = (0, FJ.i)(iI, mI.base64);
-             if ((0, FJ.A)(EI) !== gI) return console.error(`Stale pre-reconstructed model for ${II} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const SO = (0, eD.l)(TO);
+             if (!SO) return console.error(`Pre-reconstructed GLB for ${OO} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const HO = (0, eD.l)(DO);
+             if (!HO) return console.error(`GLB for ${OO} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const IO = (0, eD.e)(SO.base64),
+               uO = (0, jD.j)(MO, HO.base64);
+             if ((0, jD.D)(IO) !== uO) return console.error(`Stale pre-reconstructed model for ${OO} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8440` → after: `L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7733) · [Before (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8440)

```diff
-       await (0, xi.o)(`lifeform ${II} materials`);
+       await (0, QM.v)(`lifeform ${OO} materials`);
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8451` → after: `L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7744) · [Before (L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8451)

```diff
-       if (!(0, nJ.G)(EI.getArmourMetadata)) {
+       if (!(0, AD.B)(IO.getArmourMetadata)) {
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8460` → after: `L7753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7753) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8460)

```diff
-             ip: iI,
+             TO: MO,
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8462` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7755) · [Before (L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8462)

```diff
-               transparencyMode: kI.e.MATERIAL_OPAQUE,
+               transparencyMode: gO.d.MATERIAL_OPAQUE,
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8467` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7760) · [Before (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8467)

```diff
-                 samplingMode: gi.g.nearest,
+                 samplingMode: IM.e.nearest,
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8477` → after: `L7770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7770) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8477)

```diff
-               (0, wi.r)(II, tJ.d, {
+               (0, uM.k)(OO, hD.c, {
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8479` → after: `L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7772) · [Before (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8479)

```diff
-               }), (0, sJ.d)(II, (0, eI.h)().ox), (0, TJ.c)(II), (0, wi.r)(II, SJ.c), (0, wi.K)(II)
+               }), (0, qD.c)(OO, (0, zO.f)().YL), (0, cD.d)(OO), (0, uM.k)(OO, rD.b), (0, uM.D)(OO)
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8483` → after: `L7776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7776) · [Before (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8483)

```diff
-         }(`${II}ArmourMaterial`, iI, JI), ZI = iI.textureOffsets, KI = iI.isArmourVisibleByDefault
+         }(`${OO}ArmourMaterial`, MO, DO), ZO = MO.textureOffsets, KO = MO.isArmourVisibleByDefault
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8485` → after: `L7778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7778) · [Before (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8485)

```diff
-       const yI = (0, rJ.d)(gI);
+       const UO = (0, SD.c)(uO);
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8487` → after: `L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7780) · [Before (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8487)

```diff
-         const rI = await (0, aJ.e)(iI, pI, {}).catch((II => (console.error(`Failed to parse pre-reconstructed model for ${JI} - falling back to runtime reconstruction.`, II, ...null !== II && void 0 !== II && II.innerError ? [II.innerError] : []), null)));
+         const SO = await (0, BD.f)(MO, TO, {}).catch((OO => (console.error(`Failed to parse pre-reconstructed model for ${DO} - falling back to runtime reconstruction.`, OO, ...null !== OO && void 0 !== OO && OO.innerError ? [OO.innerError] : []), null)));
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8489` → after: `L7782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7782) · [Before (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8489)

```diff
-         await (0, xi.o)(`lifeform ${II} model`), rI.addAllToScene();
+         await (0, QM.v)(`lifeform ${OO} model`), SO.addAllToScene();
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8501` → after: `L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7794) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8501)

```diff
-         if (!mI) return rI.dispose(), console.error(`Corrupt pre-reconstructed model for ${JI} (no __root__) - falling back to runtime reconstruction.`), null;
+         if (!HO) return SO.dispose(), console.error(`Corrupt pre-reconstructed model for ${DO} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8505` → after: `L7798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7798) · [Before (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8505)

```diff
-         const iI = await (0, aJ.e)("", JI, {
+         const MO = await (0, BD.f)("", DO, {
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8508` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7801) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8508)

```diff
-         await (0, xi.o)(`lifeform ${II} model`), cI = yI ? UJ.reconstructModel(iI, yI.reconstructionSchema, JI, xI) : {
+         await (0, QM.v)(`lifeform ${OO} model`), sO = UO ? vD.reconstructModel(MO, UO.reconstructionSchema, DO, LO) : {
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8513-L8514` → after: `L7806-L7807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7806-L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7806-L7807) · [Before (L8513-L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8513-L8514)

```diff
-       await (0, xi.o)(`lifeform ${II} meshes`);
-       const nI = (0, eI.h)(),
+       await (0, QM.v)(`lifeform ${OO} meshes`);
+       const AO = (0, zO.f)(),
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8516` → after: `L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7809) · [Before (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8516)

```diff
-           ox: CI
+           YL: RO
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8518-L8519` → after: `L7811-L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7811-L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7811-L7812) · [Before (L8518-L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8518-L8519)

```diff
-         FI = CI.PU,
-         NI = mI || !CI.lF;
+         jO = RO.jF,
+         eO = HO || !RO.yR;
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8522-L8523` → after: `L7815-L7816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7815-L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7815-L7816) · [Before (L8522-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8522-L8523)

```diff
-         const II = (0, GJ.e)(rI) ? hI : null !== (AI = null !== DI && void 0 !== DI && DI.includes(rI.name) ? qI : null) && void 0 !== AI ? AI : HI;
-         II && NI && (mI ? JI.TiI(rI, !1) : CI.BmI(rI)), (0, FJ.p)(rI) || (0, FJ.y)(rI, 1 / 512), rI.prI(), rI.material = II, rI.sideOrientation = kI.e.CounterClockWiseSideOrientation, (0, YJ.e)(rI) ? null !== LI && void 0 !== LI && LI.includes(rI.name) && (rI.noSunShadowVertices  … [truncated]
+         const OO = (0, fD.e)(SO) ? CO : null !== (yO = null !== PO && void 0 !== PO && PO.includes(SO.name) ? wO : null) && void 0 !== yO ? yO : pO;
+         OO && eO && (HO ? DO.KMO(SO, !1) : RO.tHO(SO)), (0, jD.s)(SO) || (0, jD.A)(SO, 1 / 512), SO.cTO(), SO.material = OO, SO.sideOrientation = gO.d.CounterClockWiseSideOrientation, (0, FD.h)(SO) ? null !== xO && void 0 !== xO && xO.includes(SO.name) && (SO.noSunShadowVertices  … [truncated]
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8526` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7819) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8526)

```diff
-         ((0, YJ.e)(rI) ? !rI.material : !rI.k_().meshes.includes(rI)) && 0 === rI.getChildMeshes().length && rI.Iy(!1)
+         ((0, FD.h)(SO) ? !SO.material : !SO.iG().meshes.includes(SO)) && 0 === SO.getChildMeshes().length && SO.eZ(!1)
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8532` → after: `L7825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7825) · [Before (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8532)

```diff
-           "ArmLeftMesh" === kI.name && kI.translate(rI.j.LeftReadOnly, II), "ArmRightMesh" === kI.name && kI.translate(rI.j.RightReadOnly, II), "HeadMesh" === kI.name && kI.translate(rI.j.DownReadOnly, II), "LegLeftMesh" === kI.name && kI.translate(rI.j.UpReadOnly, II), "LegRight … [truncated]
+           "ArmLeftMesh" === gO.name && gO.translate(SO.k.LeftReadOnly, OO), "ArmRightMesh" === gO.name && gO.translate(SO.k.RightReadOnly, OO), "HeadMesh" === gO.name && gO.translate(SO.k.DownReadOnly, OO), "LegLeftMesh" === gO.name && gO.translate(SO.k.UpReadOnly, OO), "LegRight … [truncated]
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8539` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7832) · [Before (L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8539)

```diff
-         for (const rI of WI) rI.material && CI.BmI(rI);
+         for (const SO of WO) SO.material && RO.tHO(SO);
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8541-L8542` → after: `L7834-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7834-L7835) · [Before (L8541-L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8541-L8542)

```diff
-         const II = (0, GJ.h)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
-           iI = await (0, aJ.b)("", JI, {
+         const OO = (0, fD.g)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+           MO = await (0, BD.e)("", DO, {
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8548-L8550` → after: `L7841-L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7841-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7841-L7843) · [Before (L8548-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8548-L8550)

```diff
-           } = JI.e_();
-           if (rI.j.DistanceSquared(II.minimum, II.maximum)) {
-             (0, FJ.p)(JI) || (0, FJ.y)(JI, 1 / 128), JI.name = "Cape", JI.Gx = JI.Gx.scale(.12), JI.QG = !1, VI = JI;
+           } = DO.YG();
+           if (SO.k.DistanceSquared(OO.minimum, OO.maximum)) {
+             (0, jD.s)(DO) || (0, jD.A)(DO, 1 / 128), DO.name = "Cape", DO.yL = DO.yL.scale(.12), DO.dW = !1, iO = DO;
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8557` → after: `L7850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7850) · [Before (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8557)

```diff
-           ip: JI,
+           TO: DO,
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8563` → after: `L7856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7856) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8563)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (pI = EI.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== pI ? pI : {}).map((JI => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (TO = IO.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== TO ? TO : {}).map((DO => {
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8566` → after: `L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7859) · [Before (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8566)

```diff
-               numTexturesInAtlas: "default" === pI.numTexturesInAtlas ? "Player" === gI ? MI : pJ.u[II].length : pI.numTexturesInAtlas
+               numTexturesInAtlas: "default" === TO.numTexturesInAtlas ? "Player" === uO ? aO : TD.r[OO].length : TO.numTexturesInAtlas
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8570` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7863) · [Before (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8570)

```diff
-         jI = mI ? `${II}Preview` : II;
+         NO = HO ? `${OO}Preview` : OO;
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8596` → after: `L7889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7889) · [Before (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8596)

```diff
-       }), FI.setPickableForType(jI, !mI), FI.setCullableForType(jI, !mI), (0, OJ.r)(bI), {
+       }), jO.setPickableForType(NO, !HO), jO.setCullableForType(NO, !HO), (0, mD.o)(YO), {
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8605-L8606` → after: `L7898-L7899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7898-L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7898-L7899) · [Before (L8605-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8605-L8606)

```diff
-         name: `${II}SpriteSheet${mI?"":"WithVisibleBackFaces"}`,
-         ip: JI,
+         name: `${OO}SpriteSheet${HO?"":"WithVisibleBackFaces"}`,
+         TO: DO,
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8614` → after: `L7907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7907) · [Before (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8614)

```diff
-             samplingMode: gi.g.nearest
+             samplingMode: IM.e.nearest
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8616` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7909) · [Before (L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8616)

```diff
-           ...EI ? dJ.e : {
+           ...IO ? JD.c : {
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8622` → after: `L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7915) · [Before (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8622)

```diff
-           (0, oJ.d)(II, pI, pI, rI), (0, wi.r)(II, fJ.c), (0, sJ.d)(II, (0, eI.h)().ox), (0, TJ.c)(II), (0, wi.K)(II)
+           (0, lD.d)(OO, TO, TO, SO), (0, uM.k)(OO, dD.b), (0, qD.c)(OO, (0, zO.f)().YL), (0, cD.d)(OO), (0, uM.D)(OO)
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8632-L8634` → after: `L7925-L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7925-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7925-L7927) · [Before (L8632-L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8632-L8634)

```diff
-       const mI = (0, eI.h)().ox.PU,
-         EI = rI ? `${II}Preview` : II;
-       if (!mI.hasType(EI)) throw new Error(`Thin instance manager not set up for ${II}`);
+       const HO = (0, zO.f)().YL.jF,
+         IO = SO ? `${OO}Preview` : OO;
+       if (!HO.hasType(IO)) throw new Error(`Thin instance manager not set up for ${OO}`);
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8636` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7929) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8636)

```diff
-       iI && mI.Iy(gI, !0);
+       MO && HO.eZ(uO, !0);
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8640` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7933) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8640)

```diff
-       return mI.setGroupEnabled(gI, "armour", wI), wI && mI.setGroup(gI, "armour", "aArmourTint", 1, 1, 1, 0), ki[II].meshApi.updateMeshOverlayColour(gI, new pI.e(0, 0, 0, 0)), ki[II].meshApi.updateMeshLightLevels(gI, uI.b), mI.getScale(gI).scaleInPlace(JI), mI.setDirty(gI, 0), g … [truncated]
+       return HO.setGroupEnabled(uO, "armour", kO), kO && HO.setGroup(uO, "armour", "aArmourTint", 1, 1, 1, 0), LM[OO].meshApi.updateMeshOverlayColour(uO, new TO.e(0, 0, 0, 0)), LM[OO].meshApi.updateMeshLightLevels(uO, QO.e), HO.getScale(uO).scaleInPlace(DO), HO.setDirty(uO, 0), u … [truncated]
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8646` → after: `L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7939) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8646)

```diff
-         nC: yI
+         pU: UO
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8649` → after: `L7942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7942) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8649)

```diff
-       } = (0, Ei.d)(II), nI = JI.ox.PU, CI = Li(II), FI = nI.YG(CI, 0);
+       } = (0, HM.e)(OO), AO = DO.YL.jF, RO = PM(OO), jO = AO.fW(RO, 0);
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8651` → after: `L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7944) · [Before (L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8651)

```diff
-       "humanoidMesh" === cI.type ? (NI = mJ.o, AI = mJ.l) : (NI = mJ.i, AI = mJ.h), yI.q_(iI, yI.names.moveState), yI.q_(iI, "genericLifeformState"), yI.q_(iI, "genericLifeform", {
+       "humanoidMesh" === sO.type ? (eO = HD.l, yO = HD.k) : (eO = HD.h, yO = HD.d), UO.rG(MO, UO.names.moveState), UO.rG(MO, "genericLifeformState"), UO.rG(MO, "genericLifeform", {
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8653-L8655` → after: `L7946-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7946-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7946-L7948) · [Before (L8653-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8653-L8655)

```diff
-           kU: CI,
-           aU: FI
-         }), yI.q_(iI, "fn"), yI.q_(iI, "meshRotation", {
+           kF: RO,
+           dF: jO
+         }), UO.rG(MO, "lK"), UO.rG(MO, "meshRotation", {
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8661` → after: `L7954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7954) · [Before (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8661)

```diff
-           modelYRotationOffset: null !== (mI = cI.modelYRotationOffset) && void 0 !== mI ? mI : 0
+           modelYRotationOffset: null !== (HO = sO.modelYRotationOffset) && void 0 !== HO ? HO : 0
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8664` → after: `L7957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7957) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8664)

```diff
-           const iI = II.nC.HgI(JI),
+           const MO = OO.pU.LuO(DO),
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8666` → after: `L7959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7959) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8666)

```diff
-             rI = II.rK.showPlayersInUnloadedChunks || !1;
+             SO = OO.rC.showPlayersInUnloadedChunks || !1;
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8670` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7963) · [Before (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8670)

```diff
-           II.nC.q_(JI, "inLoadedChunk", {
+           OO.pU.rG(DO, "inLoadedChunk", {
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8672` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7965) · [Before (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8672)

```diff
-               mI = rI, EI || (pI.setBooleanType("inLoadedChunk", rI), JI !== II.rG && (iI.isLifeformMeshEnabled = rI))
+               HO = SO, IO || (TO.setBooleanType("inLoadedChunk", SO), DO !== OO.wW && (MO.isLifeformMeshEnabled = SO))
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8675-L8676` → after: `L7968-L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7968-L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7968-L7969) · [Before (L8675-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8675-L8676)

```diff
-           const gI = yJ.d.subscribe("showPlayersInUnloadedChunks", (rI => {
-               EI = rI, EI ? (pI.setBooleanType("inLoadedChunk", !0), iI.isLifeformMeshEnabled = !0) : (pI.setBooleanType("inLoadedChunk", mI), JI !== II.rG && (iI.isLifeformMeshEnabled = mI))
+           const uO = UD.c.subscribe("showPlayersInUnloadedChunks", (SO => {
+               IO = SO, IO ? (TO.setBooleanType("inLoadedChunk", !0), MO.isLifeformMeshEnabled = !0) : (TO.setBooleanType("inLoadedChunk", HO), DO !== OO.wW && (MO.isLifeformMeshEnabled = HO))
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8678-L8679` → after: `L7971-L7972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7971-L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7971-L7972) · [Before (L8678-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8678-L8679)

```diff
-             wI = VI.p.subscribe(`lifeformDisposed|${JI}`, (() => {
-               gI(), VI.p.unsubscribe(wI)
+             kO = iO.k.subscribe(`lifeformDisposed|${DO}`, (() => {
+               uO(), iO.k.unsubscribe(kO)
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8681-L8683` → after: `L7974-L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7974-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7974-L7976) · [Before (L8681-L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8681-L8683)

```diff
-         }(JI, iI), yI.q_(iI, "updateWalkingState", {
-           kU: CI,
-           aU: FI,
+         }(DO, MO), UO.rG(MO, "updateWalkingState", {
+           kF: RO,
+           dF: jO,
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8685-L8694` → after: `L7978-L7987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7978-L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7978-L7987) · [Before (L8685-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8685-L8694)

```diff
-         }), yI.q_(iI, yI.names[cI.type], {
-           kU: CI,
-           aU: FI,
-           heldItemPositionParams: null !== (gI = cI.heldItemPositionParams) && void 0 !== gI ? gI : {},
-           maxWalkingAngleOverride: null !== (uI = cI.walkingLegSwingAngle) && void 0 !== uI ? uI : null
-         }), yI.q_(iI, "animator", {
-           kU: CI,
-           aU: FI,
-           modelLifeformType: null !== (xI = cI.lifeformTypeForModelOverride) && void 0 !== xI ? xI : II
-         }), ui.c.hasAnimation(II) && yI.q_(iI, "rigAnimation", {
+         }), UO.rG(MO, UO.names[sO.type], {
+           kF: RO,
+           dF: jO,
+           heldItemPositionParams: null !== (uO = sO.heldItemPositionParams) && void 0 !== uO ? uO : {},
+           maxWalkingAngleOverride: null !== (QO = sO.walkingLegSwingAngle) && void 0 !== QO ? QO : null
+         }), UO.rG(MO, "animator", {
+           kF: RO,
+           dF: jO,
+           modelLifeformType: null !== (LO = sO.lifeformTypeForModelOverride) && void 0 !== LO ? LO : OO
+         }), aM.d.hasAnimation(OO) && UO.rG(MO, "rigAnimation", {
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8696` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7989) · [Before (L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8696)

```diff
-           kU: CI
+           kF: RO
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8700-L8701` → after: `L7993-L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7993-L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7993-L7994) · [Before (L8700-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8700-L8701)

```diff
-             nC: pI
-           } = JI, rI = (0, Ei.d)(II), mI = pI.HgI(iI), gI = pI.getState(iI, pI.names.Yx);
+             pU: TO
+           } = DO, SO = (0, HM.e)(OO), HO = TO.LuO(MO), uO = TO.getState(MO, TO.names.lL);
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8704` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L7997) · [Before (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8704)

```diff
-               mI.meshEnabledCombinator.setBooleanType(II, JI), pI.getState(iI, pI.names.Yx).enabledCombinator.setBooleanType(II, JI)
+               HO.meshEnabledCombinator.setBooleanType(OO, DO), TO.getState(MO, TO.names.lL).enabledCombinator.setBooleanType(OO, DO)
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8707` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8000) · [Before (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8707)

```diff
-               const mI = pI.getState((0, EI.c)(iI), rI.meshMetadata.type);
+               const HO = TO.getState((0, IO.e)(MO), SO.meshMetadata.type);
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8709` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8002) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8709)

```diff
-                 JI.ox.PU.setVisibility(mI.kU, II)
+                 DO.YL.jF.setVisibility(HO.kF, OO)
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8713` → after: `L8006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8006) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8713)

```diff
-                 const rI = pI.x_(iI);
+                 const SO = TO.wG(MO);
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8716` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8009) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8716)

```diff
-                     kU: iI
+                     kF: MO
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8719-L8720` → after: `L8012-L8013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8012-L8013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8012-L8013) · [Before (L8719-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8719-L8720)

```diff
-                     JI.ox.PU.Iy(iI, II)
-                   } else rI.mesh.name !== XI.b.SKYBOX && (rI.mesh.isVisible = II)
+                     DO.YL.jF.eZ(MO, OO)
+                   } else SO.mesh.name !== XO.d.SKYBOX && (SO.mesh.isVisible = OO)
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8723` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8016) · [Before (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8723)

```diff
-               pI.getState(iI, pI.names.Yx).enabledCombinator.setBooleanType("visible", II)
+               TO.getState(MO, TO.names.lL).enabledCombinator.setBooleanType("visible", OO)
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8727` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8020) · [Before (L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8727)

```diff
-                 gI = JI.nC.getState((0, EI.c)(iI), rI.meshMetadata.type);
+                 uO = DO.pU.getState((0, IO.e)(MO), SO.meshMetadata.type);
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8729` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8022) · [Before (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8729)

```diff
-               const MI = (0, eI.h)().ox.PU,
+               const aO = (0, zO.f)().YL.jF,
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8731` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8024) · [Before (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8731)

```diff
-                   kU: uI
+                   kF: QO
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8734` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8027) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8734)

```diff
-               const xI = JI.nC.getState((0, EI.c)(iI), "animator"),
+               const LO = DO.pU.getState((0, IO.e)(MO), "animator"),
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8736` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8029) · [Before (L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8736)

```diff
-                 PI = kI ? EJ.j : MI.getNodeNames(uI);
+                 EO = gO ? ID.m : aO.getNodeNames(QO);
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8741` → after: `L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8034) · [Before (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8741)

```diff
-                   iI = null !== (DI = mI[II]) && void 0 !== DI ? DI : [1, 1, 1];
+                   MO = null !== (PO = HO[OO]) && void 0 !== PO ? PO : [1, 1, 1];
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8745` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8038) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8745)

```diff
-             kI = JI.qk[JI.rG][iI];
+             gO = DO.Mg[DO.wW][MO];
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8747` → after: `L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8040) · [Before (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8747)

```diff
-           const PI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${iI}|_isAlive`, (II => {
+           const EO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_isAlive`, (OO => {
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8750` → after: `L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8043) · [Before (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8750)

```diff
-             DI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${iI}|canSee`, (II => {
+             PO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|canSee`, (OO => {
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8753` → after: `L8046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8046) · [Before (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8753)

```diff
-             LI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${iI}|_invisibleEffect`, (II => {
+             xO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_invisibleEffect`, (OO => {
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8756` → after: `L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8049) · [Before (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8756)

```diff
-             HI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${iI}|meshScaling`, (II => {
+             pO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|meshScaling`, (OO => {
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8760` → after: `L8053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8053) · [Before (L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8760)

```diff
-           if (iI === JI.rG) {
+           if (MO === DO.wW) {
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8764-L8765` → after: `L8057-L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8057-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8057-L8058) · [Before (L8764-L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8764-L8765)

```diff
-             qI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${JI.rG}|_isAlive`, (iI => {
-               const pI = JI.nC.PrI(JI.rG);
+             wO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${DO.wW}|_isAlive`, (MO => {
+               const TO = DO.pU.DSO(DO.wW);
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8769` → after: `L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8062) · [Before (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8769)

```diff
-               } else II.gravityMultiplier = pI.gravityMultiplier, pI.gravityMultiplier = 0, pI.xL[0] = 0, pI.xL[1] = 0, pI.xL[2] = 0, pI.RrI[0] = 0, pI.RrI[1] = 0, pI.RrI[2] = 0, pI.QrI[0] = 0, pI.QrI[1] = 0, pI.QrI[2] = 0
+               } else OO.gravityMultiplier = TO.gravityMultiplier, TO.gravityMultiplier = 0, TO.Tx[0] = 0, TO.Tx[1] = 0, TO.Tx[2] = 0, TO.qSO[0] = 0, TO.qSO[1] = 0, TO.qSO[2] = 0, TO.hSO[0] = 0, TO.hSO[1] = 0, TO.hSO[2] = 0
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8772-L8773` → after: `L8065-L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8065-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8065-L8066) · [Before (L8772-L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8772-L8773)

```diff
-           const hI = VI.p.subscribe(`lifeformDisposed|${iI}`, (() => {
-             VI.p.unsubscribe(PI), VI.p.unsubscribe(DI), VI.p.unsubscribe(LI), VI.p.unsubscribe(HI), VI.p.unsubscribe(qI), VI.p.unsubscribe(hI)
+           const CO = iO.k.subscribe(`lifeformDisposed|${MO}`, (() => {
+             iO.k.unsubscribe(EO), iO.k.unsubscribe(PO), iO.k.unsubscribe(xO), iO.k.unsubscribe(pO), iO.k.unsubscribe(wO), iO.k.unsubscribe(CO)
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8775-L8776` → after: `L8068-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8068-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8068-L8069) · [Before (L8775-L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8775-L8776)

```diff
-         }(II, JI, iI), yI.q_(iI, yI.names.mesh, {
-           JmI: "humanoidMesh" === cI.type ? II => {
+         }(OO, DO, MO), UO.rG(MO, UO.names.mesh, {
+           oSO: "humanoidMesh" === sO.type ? OO => {
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8778` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8071) · [Before (L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8778)

```diff
-             const mI = yI.DgI(iI),
+             const HO = UO.kuO(MO),
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8782` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8075) · [Before (L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8782)

```diff
-               gI = null !== (pI = mI.ridingVehicleEId) && void 0 !== pI ? pI : null;
+               uO = null !== (TO = HO.ridingVehicleEId) && void 0 !== TO ? TO : null;
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8785-L8786` → after: `L8078-L8079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8078-L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8078-L8079) · [Before (L8785-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8785-L8786)

```diff
-               const pI = JI.bloxd.getEntityHeading(null !== gI && void 0 !== gI ? gI : iI, !0);
-               KJ().ye(II, EI, KJ().ZERO, pI)
+               const TO = DO.bloxd.getEntityHeading(null !== uO && void 0 !== uO ? uO : MO, !0);
+               KD().Iz(OO, IO, KD().ZERO, TO)
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8790` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8083) · [Before (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8790)

```diff
-               const mI = II.nC.getState(JI, "animator");
+               const HO = OO.pU.getState(DO, "animator");
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8794` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8087) · [Before (L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8794)

```diff
-                 kU: gI
+                 kF: uO
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8796-L8797` → after: `L8089-L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8089-L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8089-L8090) · [Before (L8796-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8796-L8797)

```diff
-               if ((0, bI.f)(II, JI, gI)) return;
-               const wI = null !== (pI = mI.getDrawnNode(VJ)) && void 0 !== pI ? pI : mI.getDrawnNode(bJ);
+               if ((0, YO.g)(OO, DO, uO)) return;
+               const kO = null !== (TO = HO.getDrawnNode(iD)) && void 0 !== TO ? TO : HO.getDrawnNode(YD);
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8800` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8093) · [Before (L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8800)

```diff
-               null !== MI && (rI.j.TransformNormalFromFloatsToRef(wI.currentPosX, wI.currentPosY, wI.currentPosZ, EI.getNodeWorldMatrix(gI, MI), WJ), iI[0] += WJ.x, iI[1] += WJ.y, iI[2] += WJ.z)
+               null !== aO && (SO.k.TransformNormalFromFloatsToRef(kO.currentPosX, kO.currentPosY, kO.currentPosZ, IO.getNodeWorldMatrix(uO, aO), WD), MO[0] += WD.x, MO[1] += WD.y, MO[2] += WD.z)
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8803-L8804` → after: `L8096-L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8096-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8096-L8097) · [Before (L8803-L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8803-L8804)

```diff
-           kU: CI,
-           aU: FI,
+           kF: RO,
+           dF: jO,
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8806-L8810` → after: `L8099-L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8099-L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8099-L8103) · [Before (L8806-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8806-L8810)

```diff
-           QG: !1,
-           h_: !1
-         }), yI.q_(iI, yI.names.cape);
-       const WI = (0, qI.c)(JI).getFloating((0, EI.c)(iI));
-       yI.q_(iI, "floating", WI ? {
+           dW: !1,
+           JG: !1
+         }), UO.rG(MO, UO.names.cape);
+       const WO = (0, wO.c)(DO).getFloating((0, IO.e)(MO));
+       UO.rG(MO, "floating", WO ? {
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8812` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8105) · [Before (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8812)

```diff
-         rJ: WI.rJ
+         rO: WO.rO
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8814-L8816` → after: `L8107-L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8107-L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8107-L8109) · [Before (L8814-L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8814-L8816)

```diff
-       const GI = yI.HgI(iI).meshEnabledCombinator.getTotalBooleanVal();
-       if (nI.Iy(CI, GI), nI.setEntityId(CI, iI), nI.setPickable(CI, (0, Mi.d)(iI)), ci(II)) {
-         yI.q_(iI, yI.names.meshAttachments);
+       const fO = UO.LuO(MO).meshEnabledCombinator.getTotalBooleanVal();
+       if (AO.eZ(RO, fO), AO.setEntityId(RO, MO), AO.setPickable(RO, (0, kM.g)(MO)), KM(OO)) {
+         UO.rG(MO, UO.names.meshAttachments);
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8819` → after: `L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8112) · [Before (L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8819)

```diff
-           for (const JI of EJ.b) {
+           for (const DO of ID.e) {
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8826` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8119) · [Before (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8826)

```diff
-         }(JI, (0, EI.c)(iI)), "Player" === II) {
+         }(DO, (0, IO.e)(MO)), "Player" === OO) {
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8829` → after: `L8122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8122) · [Before (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8829)

```diff
-           const JI = (0, EI.c)(iI),
+           const DO = (0, IO.e)(MO),
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8833-L8834` → after: `L8126-L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8126-L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8126-L8127) · [Before (L8833-L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8833-L8834)

```diff
-         iI === JI.rG || null !== (jI = (0, eI.e)().client) && void 0 !== jI && jI.isReplayMode() || (yI.q_(iI, "proximityHide"), VI.p.Mx(`otherPlayerTeleported|${iI}`, {
-           pos: JI.nC.wZ(iI)
+         MO === DO.wW || null !== (NO = (0, zO.e)().client) && void 0 !== NO && NO.isReplayMode() || (UO.rG(MO, "proximityHide"), iO.k.kL(`otherPlayerTeleported|${MO}`, {
+           pos: DO.pU.gC(MO)
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8837-L8838` → after: `L8130-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8130-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8130-L8131) · [Before (L8837-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8837-L8838)

```diff
-       yI.getState(iI, yI.names.Yx).size = xJ, yI.q_(iI, "proximityFade", {
-         serverOpacity: null !== (kI = null === (PI = JI.qk[JI.rG][iI]) || void 0 === PI ? void 0 : PI.opacity) && void 0 !== kI ? kI : 1
+       UO.getState(MO, UO.names.lL).size = LD, UO.rG(MO, "proximityFade", {
+         serverOpacity: null !== (gO = null === (EO = DO.Mg[DO.wW][MO]) || void 0 === EO ? void 0 : EO.opacity) && void 0 !== gO ? gO : 1
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8841-L8842` → after: `L8134-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8134-L8135) · [Before (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8841-L8842)

```diff
-       iI === JI.rG && (oI = JI.pG, VI.p.subscribe("initInfoReceived", (() => {
-         oI = JI.pG
+       MO === DO.wW && (lO = DO.pW, iO.k.subscribe("initInfoReceived", (() => {
+         lO = DO.pW
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8844-L8846` → after: `L8137-L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8137-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8137-L8139) · [Before (L8844-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8844-L8846)

```diff
-       const fI = (0, eI.e)().pT(iI);
-       qi[(0, EI.c)(iI)] = fI, YI(JI, iI, II, fI);
-       const sI = VI.p.subscribe("otherEntitySettings|opacity", (II => {
+       const dO = (0, zO.e)().yN(MO);
+       pM[(0, IO.e)(MO)] = dO, FO(DO, MO, OO, dO);
+       const qO = iO.k.subscribe("otherEntitySettings|opacity", (OO => {
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8852` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8145) · [Before (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8852)

```diff
-           const mI = JI.nC.XgI(iI);
+           const HO = DO.pU.QuO(MO);
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8855` → after: `L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8148) · [Before (L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8855)

```diff
-         tI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${iI}|_invincible`, (II => {
+         hO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_invincible`, (OO => {
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8860` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8153) · [Before (L8860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8860)

```diff
-         !II && yI.KrI(iI, "flashingMeshOverlay") && yI.qrI(iI, "flashingMeshOverlay"), II && !yI.KrI(iI, "flashingMeshOverlay") && yI.q_(iI, "flashingMeshOverlay")
+         !OO && UO.zSO(MO, "flashingMeshOverlay") && UO.aSO(MO, "flashingMeshOverlay"), OO && !UO.zSO(MO, "flashingMeshOverlay") && UO.rG(MO, "flashingMeshOverlay")
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8862-L8863` → after: `L8155-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8155-L8156) · [Before (L8862-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8862-L8863)

```diff
-       SI(null === (DI = JI.qk[JI.rG][iI]) || void 0 === DI ? void 0 : DI._invincible);
-       const TI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${iI}|zIndex`, (II => {
+       rO(null === (PO = DO.Mg[DO.wW][MO]) || void 0 === PO ? void 0 : PO._invincible);
+       const cO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|zIndex`, (OO => {
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8866-L8867` → after: `L8159-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8159-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8159-L8160) · [Before (L8866-L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8866-L8867)

```diff
-       nI.setRenderingGroupId(CI, null !== (LI = null === (HI = JI.qk[JI.rG][iI]) || void 0 === HI ? void 0 : HI.zIndex) && void 0 !== LI ? LI : 0);
-       const dI = VI.p.subscribe(`otherEntitySettingsClientifiedEId|${iI}|overlayColour`, (II => {
+       AO.setRenderingGroupId(RO, null !== (xO = null === (pO = DO.Mg[DO.wW][MO]) || void 0 === pO ? void 0 : pO.zIndex) && void 0 !== xO ? xO : 0);
+       const JO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|overlayColour`, (OO => {
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8874` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8167) · [Before (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8874)

```diff
-           const JI = (0, XJ.R)(II);
+           const DO = (0, XD.X)(OO);
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8877` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8170) · [Before (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8877)

```diff
-         JI.nC.egI(iI).overlayColourOverride = rI
+         DO.pU.SuO(MO).overlayColourOverride = SO
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8879-L8881` → after: `L8172-L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8172-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8172-L8174) · [Before (L8879-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8879-L8881)

```diff
-       aI(null !== (hI = null === (KI = JI.qk[JI.rG][iI]) || void 0 === KI ? void 0 : KI.overlayColour) && void 0 !== hI ? hI : null);
-       const OI = VI.p.subscribe(`entityScale|${iI}`, (pI => {
-         qi[(0, EI.c)(iI)] = pI, YI(JI, iI, II, pI)
+       BO(null !== (CO = null === (KO = DO.Mg[DO.wW][MO]) || void 0 === KO ? void 0 : KO.overlayColour) && void 0 !== CO ? CO : null);
+       const mO = iO.k.subscribe(`entityScale|${MO}`, (TO => {
+         pM[(0, IO.e)(MO)] = TO, FO(DO, MO, OO, TO)
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8886-L8887` → after: `L8179-L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8179-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8179-L8180) · [Before (L8886-L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8886-L8887)

```diff
-         const mI = (0, Ei.d)(iI),
-           gI = II.nC.getState((0, EI.c)(JI), mI.meshMetadata.type);
+         const HO = (0, HM.e)(MO),
+           uO = OO.pU.getState((0, IO.e)(DO), HO.meshMetadata.type);
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8890` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8183) · [Before (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8890)

```diff
-           kU: wI
+           kF: kO
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8895` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8188) · [Before (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8895)

```diff
-         } = LJ(pI, iI), uI = II.ox.PU, xI = (0, EI.c)(JI);
+         } = xD(TO, MO), QO = OO.YL.jF, LO = (0, IO.e)(DO);
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8898` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8191) · [Before (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8898)

```diff
-           const II = uI.YG(wI, 0).scale;
+           const OO = QO.fW(kO, 0).scale;
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8901-L8903` → after: `L8194-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8194-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8194-L8196) · [Before (L8901-L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8901-L8903)

```diff
-         const eI = pI * (null !== (rI = mI.modelScale) && void 0 !== rI ? rI : 1);
-         II.nC.getState(xI, "animator").setNodeOwnScale(0, kI[0] * eI, kI[1] * eI, kI[2] * eI);
-         const PI = II.nC.getState(xI, II.nC.names.Yx);
+         const zO = TO * (null !== (SO = HO.modelScale) && void 0 !== SO ? SO : 1);
+         OO.pU.getState(LO, "animator").setNodeOwnScale(0, gO[0] * zO, gO[1] * zO, gO[2] * zO);
+         const EO = OO.pU.getState(LO, OO.pU.names.lL);
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8906-L8907` → after: `L8199-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8199-L8200) · [Before (L8906-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8906-L8907)

```diff
-       const RI = VI.p.subscribe(`lifeformDisposed|${iI}`, (() => {
-         VI.p.unsubscribe(sI), VI.p.unsubscribe(tI), VI.p.unsubscribe(TI), VI.p.unsubscribe(dI), VI.p.unsubscribe(OI), VI.p.unsubscribe(RI), iI !== JI.rG && delete Hi[iI]
+       const tO = iO.k.subscribe(`lifeformDisposed|${MO}`, (() => {
+         iO.k.unsubscribe(qO), iO.k.unsubscribe(hO), iO.k.unsubscribe(cO), iO.k.unsubscribe(JO), iO.k.unsubscribe(mO), iO.k.unsubscribe(tO), MO !== DO.wW && delete XM[MO]
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8909` → after: `L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8202) · [Before (L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8909)

```diff
-       VI.p.Mx(`lifeformSetupFinished|${iI}`)
+       iO.k.kL(`lifeformSetupFinished|${MO}`)
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8918` → after: `L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8211) · [Before (L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8918)

```diff
-       return null !== (JI = null === (iI = Hi[(0, EI.c)(II)]) || void 0 === iI || null === (pI = iI.Helmet) || void 0 === pI ? void 0 : pI.itemName) && void 0 !== JI ? JI : null
+       return null !== (DO = null === (MO = XM[(0, IO.e)(OO)]) || void 0 === MO || null === (TO = MO.Helmet) || void 0 === TO ? void 0 : TO.itemName) && void 0 !== DO ? DO : null
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8924-L8925` → after: `L8217-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8217-L8218) · [Before (L8924-L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8924-L8925)

```diff
-       const mI = (0, eI.h)(),
-         gI = (0, EI.c)(II);
+       const HO = (0, zO.f)(),
+         uO = (0, IO.e)(OO);
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8933-L8934` → after: `L8226-L8227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8226-L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8226-L8227) · [Before (L8933-L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8933-L8934)

```diff
-       const wI = mI.nC.CgI(gI);
-       if (null === (null !== (rI = null === wI || void 0 === wI ? void 0 : wI.kU) && void 0 !== rI ? rI : null) || !ki) return;
+       const kO = HO.pU.wuO(uO);
+       if (null === (null !== (SO = null === kO || void 0 === kO ? void 0 : kO.kF) && void 0 !== SO ? SO : null) || !LM) return;
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8937` → after: `L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8230) · [Before (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8937)

```diff
-       if (!(uI instanceof jJ.d)) return;
+       if (!(QO instanceof ND.b)) return;
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8939` → after: `L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8232) · [Before (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8939)

```diff
-       if (xI) uI.updatePlayerArmour(gI, JI, null, null, null), (0, PI.g)(gI, JI, xI) && (0, DI.h)(mI, gI);
+       if (LO) QO.updatePlayerArmour(uO, DO, null, null, null), (0, EO.g)(uO, DO, LO) && (0, PO.f)(HO, uO);
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8942-L8943` → after: `L8235-L8236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8235-L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8235-L8236) · [Before (L8942-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8942-L8943)

```diff
-         const II = iI ? (0, HJ.j)(iI) : null,
-           rI = iI ? (0, qJ.e)(iI) : null;
+         const OO = MO ? (0, pD.h)(MO) : null,
+           SO = MO ? (0, wD.f)(MO) : null;
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8945` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8238) · [Before (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8945)

```diff
-       }(0, PI.i)(gI)
+       }(0, EO.h)(uO)
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8949` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8242) · [Before (L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8949)

```diff
-       return "Player" === II || "Player" === (0, Ei.d)(II).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === OO || "Player" === (0, HM.e)(OO).meshMetadata.lifeformTypeForModelOverride
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8952-L8954` → after: `L8245-L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8245-L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8245-L8247) · [Before (L8952-L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8952-L8954)

```diff
-         rG: II
-       } = (0, eI.h)();
-       for (const JI of EJ.b) yi(II, JI, null, null);
+         wW: OO
+       } = (0, zO.f)();
+       for (const DO of ID.e) ZM(OO, DO, null, null);
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8958` → after: `L8251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8251) · [Before (L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8958)

```diff
-   45740: (II, JI, iI) => {
+   45201: (OO, DO, MO) => {
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8960` → after: `L8253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8253) · [Before (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8960)

```diff
-       c: () => MI
+       e: () => aO
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8962-L8966` → after: `L8255-L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8255-L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8255-L8259) · [Before (L8962-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8962-L8966)

```diff
-     var pI = iI(44014),
-       rI = iI(3445),
-       mI = iI(45554),
-       EI = iI(44021),
-       gI = iI(45744);
+     var TO = MO(43621),
+       SO = MO(3320),
+       HO = MO(45046),
+       IO = MO(43627),
+       uO = MO(45209);
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8980` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8273) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8980)

```diff
-           if (void 0 !== iI[wI.name]) wI.wrI("aAtlasIdx1", 1), wI.wrI("aArmourTint", 4), wI.wrI("aEnchantmentColour", 3), wI.wrI("aEnchantmentSpeed", 1), wI.rrI.aAtlasIdx1 = 0, wI.rrI.aArmourTint = new pI.e(1, 1, 1, 0), wI.rrI.aEnchantmentColour = new pI.c(0, 0, 0), wI.rrI.aEncha … [truncated]
+           if (void 0 !== MO[kO.name]) kO.tTO("aAtlasIdx1", 1), kO.tTO("aArmourTint", 4), kO.tTO("aEnchantmentColour", 3), kO.tTO("aEnchantmentSpeed", 1), kO.JTO.aAtlasIdx1 = 0, kO.JTO.aArmourTint = new TO.e(1, 1, 1, 0), kO.JTO.aEnchantmentColour = new TO.d(0, 0, 0), kO.JTO.aEncha … [truncated]
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8982-L8984` → after: `L8275-L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8275-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8275-L8277) · [Before (L8982-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8982-L8984)

```diff
-             const II = (0, gI.j)(rI.length);
-             for (let JI = 1; JI <= II; JI++) wI.wrI((0, gI.f)(JI), 4);
-             for (let JI = 1; JI <= II; JI++) wI.rrI[(0, gI.f)(JI)] = EI.k.FromArray(rI, 4 * (JI - 1))
+             const OO = (0, uO.m)(SO.length);
+             for (let DO = 1; DO <= OO; DO++) kO.tTO((0, uO.h)(DO), 4);
+             for (let DO = 1; DO <= OO; DO++) kO.JTO[(0, uO.h)(DO)] = IO.l.FromArray(SO, 4 * (DO - 1))
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8986` → after: `L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8279) · [Before (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8986)

```diff
-           wI.wrI("aOpacity", 1), wI.rrI.aOpacity = 1, wI.wrI("aLightLevels", 4), wI.rrI.aLightLevels = (0, mI.n)()
+           kO.tTO("aOpacity", 1), kO.JTO.aOpacity = 1, kO.tTO("aLightLevels", 4), kO.JTO.aLightLevels = (0, HO.o)()
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8990` → after: `L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8283) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8990)

```diff
-         const iI = (0, rI.h)().ox.PU;
+         const MO = (0, SO.f)().YL.jF;
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8995` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8288) · [Before (L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8995)

```diff
-         (0, rI.h)().ox.PU.setGroupEnabled(II, JI, iI)
+         (0, SO.f)().YL.jF.setGroupEnabled(OO, DO, MO)
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8998-L8999` → after: `L8291-L8292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8291-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8291-L8292) · [Before (L8998-L8999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L8998-L8999)

```diff
-         const iI = (0, rI.h)().ox.PU;
-         iI.set(II, "aOpacity", JI), iI.F_(II, "aOpacity", JI)
+         const MO = (0, SO.f)().YL.jF;
+         MO.set(OO, "aOpacity", DO), MO.vG(OO, "aOpacity", DO)
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9002-L9003` → after: `L8295-L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8295-L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8295-L8296) · [Before (L9002-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9002-L9003)

```diff
-         const iI = (0, rI.h)().ox.PU;
-         iI.set(II, "aLightLevels", JI), iI.F_(II, "aLightLevels", JI)
+         const MO = (0, SO.f)().YL.jF;
+         MO.set(OO, "aLightLevels", DO), MO.vG(OO, "aLightLevels", DO)
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9006` → after: `L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8299) · [Before (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9006)

```diff
-         const iI = (0, rI.h)().ox.PU;
+         const MO = (0, SO.f)().YL.jF;
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9012-L9013` → after: `L8305-L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8305-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8305-L8306) · [Before (L9012-L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9012-L9013)

```diff
-           } = (0, gI.i)(Number(pI));
-           this.playerAtlasVec4s[II][rI - 1][mI] = JI[pI], iI.setGroup(II, "notArmour", `aAtlasIdx${rI}`, this.playerAtlasVec4s[II][rI - 1])
+           } = (0, uO.l)(Number(TO));
+           this.playerAtlasVec4s[OO][SO - 1][HO] = DO[TO], MO.setGroup(OO, "notArmour", `aAtlasIdx${SO}`, this.playerAtlasVec4s[OO][SO - 1])
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9018` → after: `L8311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8311) · [Before (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9018)

```diff
-   45725: (II, JI, iI) => {
+   45190: (OO, DO, MO) => {
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9020` → after: `L8313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8313) · [Before (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9020)

```diff
-       d: () => HI
+       b: () => pO
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9022` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8315) · [Before (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9022)

```diff
-     var pI = iI(485),
+     var TO = MO(398),
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9024-L9035` → after: `L8317-L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8317-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8317-L8328) · [Before (L9024-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9024-L9035)

```diff
-       mI = iI(6216),
-       EI = iI(45731),
-       gI = iI(3366),
-       wI = iI(45740),
-       MI = iI(3445),
-       uI = iI(468),
-       xI = iI(45757),
-       kI = iI(4702),
-       eI = iI(45291),
-       PI = iI(45682),
-       DI = iI(45749),
-       LI = iI(45751);
+       HO = MO(6098),
+       IO = MO(45196),
+       uO = MO(3269),
+       kO = MO(45201),
+       aO = MO(3320),
+       QO = MO(390),
+       LO = MO(45226),
+       gO = MO(4513),
+       zO = MO(44785),
+       EO = MO(45153),
+       PO = MO(45216),
+       xO = MO(45220);
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9037` → after: `L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8330) · [Before (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9037)

```diff
-     class HI extends wI.c {
+     class pO extends kO.e {
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9045` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8338) · [Before (L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9045)

```diff
-           const JI = null === II || rI ? null : (0, MI.h)().nC.CgI(II);
+           const DO = null === OO || SO ? null : (0, aO.f)().pU.wuO(OO);
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9047` → after: `L8340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/127.js#L8340) · [Before (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/127.js#L9047)

```diff
-           if (JI) JI.walk = (0, LI.c)(null !== (mI = pI) && void 0 !== mI ? mI : (0, kI.e)("walk"));
+           if (DO) DO.walk = (0, xO.e)(null !== (HO = TO) && void 0 !== HO ? HO : (0, gO.e)("walk"));
```
