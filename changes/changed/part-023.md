# Changed — Bundle Modifications Report (Part 023 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `23 / 84` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 80. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1377-L1379` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1848-L1849) · [Before (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1377-L1379)

```diff
-       salvageRecipe(FF) {
-         const cF = this.core.yiF(FF);
-         return this.afterCall(), cF
+       seekToPosition(bb) {
+         this.seekToTime(this.timeline.toTime(bb))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1381-L1383` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1851-L1852) · [Before (L1381-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1381-L1383)

```diff
-       craftingView(FF, cF, IF) {
-         const KF = this.core.juF(FF, cF, IF);
-         return this.afterCall(), KF
+       seekBy(bb) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + bb)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1385-L1387` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1854-L1855) · [Before (L1385-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1385-L1387)

```diff
-       directorView() {
-         const FF = this.core.guF();
-         return this.afterCall(), FF
+       stepFrame(bb) {
+         this.clock.pause(), this.seekBy(bb * FQ * 1e3)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1389-L1391` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1857-L1859) · [Before (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1389-L1391)

```diff
-       directorDefaultPose() {
-         const FF = this.core.NuF();
-         return this.afterCall(), FF
+       setSpeed(bb) {
+         var Lb;
+         this.clock.setSpeed(bb), null === (Lb = this.domLayer) || void 0 === Lb || Lb.setSpeed(bb), this.emit()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1393-L1395` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1861-L1862) · [Before (L1393-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1393-L1395)

```diff
-       directorEntity(FF) {
-         const cF = this.core.wuF(FF);
-         return this.afterCall(), cF
+       setSkipInactive(bb) {
+         this.skipInactive = bb, this.emit()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1397-L1399` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1864-L1867) · [Before (L1397-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1397-L1399)

```diff
-       directorPose(FF, cF, IF, KF, sF, AF) {
-         const uF = this.core.EuF(FF, cF, IF, KF, sF, AF);
-         return this.afterCall(), uF
+       goToChapter(bb) {
+         const Lb = this.clock.timeMs(),
+           Qb = 1 === bb ? this.chapters.find((bb => bb.startMs > Lb + 500)) : this.chapters.findLast((bb => bb.startMs < Lb - 2e3));
+         void 0 !== Qb && this.seekToTime(Qb.startMs)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1401-L1403` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1869-L1871) · [Before (L1401-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1401-L1403)

```diff
-       passTimings(FF) {
-         const cF = this.core.RiF(FF);
-         return this.afterCall(), cF
+       destroy() {
+         var bb;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (bb = this.domLayer) || void 0 === bb || bb.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1405-L1407` → after: `L1873-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1873-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1873-L2612) · [Before (L1405-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1405-L1407)

```diff
-       drawCensus() {
-         const FF = this.core.WuF();
-         return this.afterCall(), FF
+       getNotice(bb) {
+         return this.annotations.isHiddenAt(bb) ? "tabHidden" : this.videoLayer.failedAt(bb) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(bb) ? "videoGap" : null : "nothingToShow"
+       }
+       applySkips() {
+         var bb;
+         if (!this.clock.playing) return;
+         const Lb = this.clock.timeMs(),
+           Qb = this.timeline.nextPlayableTime(Lb);
+         if (null === Qb) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const Yb = this.skipInactive ? this.annotations.inactiveRanges.find((bb => Qb >= bb.startMs && Qb < bb.endMs - 500)) : void 0,
+           Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.endMs) && void 0 !== bb ? bb : Qb;
+         Vb !== Lb && this.seekToTime(Vb)
+       }
+       seekToTime(bb) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, bb))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+ ... (724 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L4)

```diff
-   44058: (FF, cF, IF) => {
+   44687: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L6)

```diff
-       d: () => bF,
+       c: () => eS,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L8` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L8)

```diff
-       i: () => uF
+       i: () => pS,
+       m: () => rf
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10-L12` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L12-L40) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L10-L12)

```diff
-     var KF = IF(44060),
-       sF = IF(6506),
-       AF = IF(44067);
+     var Yb, Vb = Object.defineProperty,
+       Hb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Vb(bb, Lb, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qb
+       }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
+       Sb = Object.defineProperty,
+       rb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Sb(bb, Lb, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qb
+       }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
+       fb = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(fb || {});
+     const mb = {
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L15` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L43-L68) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L15)

```diff
-       return FF.payloadKind === sF.bc.Msgpack ? (0, KF.e)(FF.payload) : void 0
+       if (Fb[bb]) return Fb[bb];
+       const Lb = globalThis[bb],
+         Qb = Lb.prototype,
+         Yb = bb in mb ? mb[bb] : void 0,
+         Vb = Boolean(Yb && Yb.every((bb => {
+           var Lb, Yb;
+           return Boolean(null == (Yb = null == (Lb = Object.getOwnPropertyDescriptor(Qb, bb)) ? void 0 : Lb.get) ? void 0 : Yb.toString().includes("[native code]"))
+         }))),
+         Hb = bb in Ab ? Ab[bb] : void 0,
+         Sb = Boolean(Hb && Hb.every((bb => {
+           var Lb;
+           return "function" === typeof Qb[bb] && (null == (Lb = Qb[bb]) ? void 0 : Lb.toString().includes("[native code]"))
+         })));
+       if (Vb && Sb && !globalThis.Zone) return Fb[bb] = Lb.prototype, Lb.prototype;
+       try {
+         const Yb = document.createElement("iframe");
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L18-L19` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L72-L78) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L18-L19)

```diff
-     function iF(FF, cF) {
-       if (cF.payloadKind === sF.bc.Bytes || cF.payloadKind === sF.bc.MsgpackBin) return (0, AF.c)(FF, cF.payload)
+     function Tb(bb, Lb, Qb) {
+       var Yb, Vb;
+       const Hb = null == (Yb = Gb[bb]) ? void 0 : Yb[Qb];
+       if (Hb) return Hb.call(Lb);
+       const Sb = Xb(bb),
+         rb = null == (Vb = Object.getOwnPropertyDescriptor(Sb, Qb)) ? void 0 : Vb.get;
+       return rb ? ((Gb[bb] || (Gb[bb] = {}))[Qb] = rb, rb.call(Lb)) : Lb[Qb]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L22-L23` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L82-L86) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L22-L23)

```diff
-     function bF(FF) {
-       return null !== FF && "object" === typeof FF
+     function ib(bb, Lb, Qb) {
+       const Yb = `${bb}.${String(Qb)}`;
+       if (kb[Yb]) return kb[Yb].bind(Lb);
+       const Vb = Xb(bb)[Qb];
+       return "function" !== typeof Vb ? Lb[Qb] : (kb[Yb] = Vb, Vb.bind(Lb))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L25-L45` → after: `L88-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L88-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L88-L158) · [Before (L25-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L25-L45)

```diff
-   },
-   44073: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => GF,
-       g: () => kF,
-       h: () => QF,
-       l: () => rF,
-       o: () => BF
-     });
-     var KF = IF(6506),
-       sF = IF(39055);
-     const AF = new Map,
-       uF = new Set,
-       iF = new Set;
-     let bF = 0,
-       oF = 0;
- ... (5 more removed lines; see GitHub link above)
+     let ab = Date.now;
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (ab = () => (new Date).getTime());
+     const lb = {
+       ownerDocument: function(bb) {
+         return Tb("Node", bb, "ownerDocument")
+       },
+       childNodes: function(bb) {
+         return Tb("Node", bb, "childNodes")
+       },
+       parentNode: function(bb) {
+         return Tb("Node", bb, "parentNode")
+       },
+       parentElement: function(bb) {
+         return Tb("Node", bb, "parentElement")
+       },
+       textContent: function(bb) {
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L47` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L160) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L47)

```diff
-     }
+     };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L49-L50` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L162-L163) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L49-L50)

```diff
-     function GF() {
-       return 0 !== bF
+     function Nb(bb) {
+       return bb.nodeType === bb.ELEMENT_NODE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L54-L56` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L167-L168) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L54-L56)

```diff
-       return uF.add(FF), () => {
-         uF.delete(FF)
-       }
+       const Lb = bb && "host" in bb && "mode" in bb && lb.host(bb) || null;
+       return Boolean(Lb && "shadowRoot" in Lb && lb.shadowRoot(Lb) === bb)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L60-L62` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L172) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L60-L62)

```diff
-       return iF.add(FF), () => {
-         iF.delete(FF)
-       }
+       return "[object ShadowRoot]" === Object.prototype.toString.call(bb)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L67-L69` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L176-L182) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L67-L69)

```diff
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF;
-       for (const KF of cF) try {
-         KF()
+       try {
+         const Qb = bb.rules || bb.cssRules;
+         if (!Qb) return null;
+         let Yb = bb.href;
+         !Yb && bb.ownerNode && (Yb = bb.ownerNode.baseURI);
+         const Vb = Array.from(Qb, (bb => Pb(bb, Yb))).join("");
+         return (Lb = Vb).includes(" background-clip: text;") && !Lb.includes(" -webkit-background-clip: text;") && (Lb = Lb.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Lb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L71-L90` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L184) · [Before (L71-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L71-L90)

```diff
-         FF ? (0, sF.l)(IF, YF) : console.error(YF, IF)
-       }
-     }
-     const BF = {
-       fire: function(FF) {
-         if ("connection" === FF.type) {
-           const cF = FF.phase === KF.E.Activated && FF.conn !== bF && FF.conn > oF,
-             IF = (FF.phase === KF.E.Left || FF.phase === KF.E.Closed) && FF.conn === bF;
-           return void(cF || IF ? (bF = cF ? FF.conn : 0, zF(!0)) : FF.phase === KF.E.Resumed && 0 !== bF && FF.conn > oF && (bF = FF.conn, zF(!0, iF)))
-         }
-         const cF = AF.get(FF.FG);
-         if (cF && FF.conn === bF && 0 !== bF)
-           for (const KF of cF) try {
-             KF(FF)
-           } catch (IF) {
-             (0, sF.l)(IF, YF)
- ... (4 more removed lines; see GitHub link above)
+         return null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L101-L182` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L189-L204) · [Before (L101-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L101-L182)

```diff
-     function sF(FF) {
-       const cF = new AF(FF),
-         IF = cF.value();
-       if (cF.at !== FF.length) throw new Error(`msgpack: ${FF.length-cF.at} bytes after the value`);
-       return IF
-     }
-     class AF {
-       constructor(FF) {
-         this.bytes = FF, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(FF.buffer, FF.byteOffset, FF.byteLength)
-       }
-       value() {
-         const FF = this.u8();
-         if (FF <= 127) return FF;
-         if (FF >= 224) return FF - 256;
-         if (FF >= 128 && FF <= 143) return this.map(15 & FF);
-         if (FF >= 144 && FF <= 159) return this.array(15 & FF);
- ... (66 more removed lines; see GitHub link above)
+     function Pb(bb, Lb) {
+       if (function(bb) {
+           return "styleSheet" in bb
+         }(bb)) {
+         let Lb;
+         try {
+           Lb = zb(bb.styleSheet) || function(bb) {
+             const {
+               cssText: Lb
+             } = bb;
+             if (Lb.split('"').length < 3) return Lb;
+             const Qb = ["@import", `url(${JSON.stringify(bb.href)})`];
+             return "" === bb.layerName ? Qb.push("layer") : bb.layerName && Qb.push(`layer(${bb.layerName})`), bb.supportsText && Qb.push(`supports(${bb.supportsText})`), bb.media.length && Qb.push(bb.media.mediaText), Qb.join(" ") + ";"
+           }(bb)
+         } catch (Qb) {
+           Lb = bb.cssText
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L185-L188` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L216-L219) · [Before (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L185-L188)

```diff
-       take(FF) {
-         const cF = this.at;
-         if (cF + FF > this.bytes.length) throw new Error(`msgpack: ${FF} bytes past the end at ${cF}`);
-         return this.at = cF + FF, cF
+     }
+     class gb {
+       constructor() {
+         rb(this, "idNodeMap", new Map), rb(this, "nodeMetaMap", new WeakMap)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L190-L191` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L221-L224) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L190-L191)

```diff
-       u8() {
-         return this.view.getUint8(this.take(1))
+       getId(bb) {
+         var Lb;
+         if (!bb) return -1;
+         return (null == (Lb = this.getMeta(bb)) ? void 0 : Lb.id) ?? -1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L193-L194` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L226-L227) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L193-L194)

```diff
-       u16() {
-         return this.view.getUint16(this.take(2), !1)
+       RSb(bb) {
+         return this.idNodeMap.get(bb) || null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L196-L197` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L229-L230) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L196-L197)

```diff
-       u32() {
-         return this.view.getUint32(this.take(4), !1)
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L199-L201` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L232-L233) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L199-L201)

```diff
-       int64(FF) {
-         const cF = this.take(8);
-         return FF ? this.view.getBigInt64(cF, !1) : this.view.getBigUint64(cF, !1)
+       getMeta(bb) {
+         return this.nodeMetaMap.get(bb) || null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L203-L215` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L235-L237) · [Before (L203-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L203-L215)

```diff
-       str(FF) {
-         const cF = this.take(FF),
-           IF = this.bytes;
-         if (FF < 16) {
-           let sF = "";
-           for (let AF = cF; AF < cF + FF; AF++) {
-             const uF = IF[AF];
-             if (uF >= 128) return KF.decode(IF.subarray(cF, cF + FF));
-             sF += String.fromCharCode(uF)
-           }
-           return sF
-         }
-         return KF.decode(IF.subarray(cF, cF + FF))
+       removeNodeFromMap(bb) {
+         const Lb = this.getId(bb);
+         this.idNodeMap.delete(Lb), bb.childNodes && bb.childNodes.forEach((bb => this.removeNodeFromMap(bb)))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L217-L219` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L239-L240) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L217-L219)

```diff
-       bin(FF) {
-         const cF = this.take(FF);
-         return this.bytes.subarray(cF, cF + FF)
+       has(bb) {
+         return this.idNodeMap.has(bb)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L221-L222` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L242-L243) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L221-L222)

```diff
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       hasNode(bb) {
+         return this.nodeMetaMap.has(bb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L224-L228` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L245-L247) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L224-L228)

```diff
-       array(FF) {
-         this.enter();
-         const cF = [];
-         for (let IF = 0; IF < FF; IF++) cF.push(this.value());
-         return this.depth--, cF
+       add(bb, Lb) {
+         const Qb = Lb.id;
+         this.idNodeMap.set(Qb, bb), this.nodeMetaMap.set(bb, Lb)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L230-L236` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L249-L253) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L230-L236)

```diff
-       map(FF) {
-         this.enter();
-         const cF = {};
-         for (let IF = 0; IF < FF; IF++) {
-           const FF = this.value(),
-             IF = this.value();
-           cF["__proto__" === FF ? "__proto_" : String(FF)] = IF
+       replace(bb, Lb) {
+         const Qb = this.RSb(bb);
+         if (Qb) {
+           const bb = this.nodeMetaMap.get(Qb);
+           bb && this.nodeMetaMap.set(Lb, bb)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L238` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L255) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L238)

```diff
-         return this.depth--, cF
+         this.idNodeMap.set(bb, Lb)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L240-L260` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L257-L258) · [Before (L240-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L240-L260)

```diff
-       ext(FF) {
-         const cF = this.view.getInt8(this.take(1)),
-           IF = this.take(FF);
-         if (0 !== cF) {
-           if (-1 === cF) {
-             if (1 === FF) return new Date(NaN);
-             if (4 === FF) return new Date(1e3 * this.view.getUint32(IF, !1));
-             if (8 === FF) {
-               const FF = this.view.getUint32(IF, !1),
-                 cF = FF >>> 2,
-                 KF = 4294967296 * (3 & FF) + this.view.getUint32(IF + 4, !1);
-               return new Date(1e3 * KF + cF / 1e6)
-             }
-             if (12 === FF) {
-               const FF = this.view.getUint32(IF, !1),
-                 cF = 4294967296 * this.view.getInt32(IF + 4, !1) + this.view.getUint32(IF + 8, !1);
- ... (5 more removed lines; see GitHub link above)
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L263-L266` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L261-L264) · [Before (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L263-L266)

```diff
-     const uF = new TextEncoder,
-       iF = -(2n ** 63n),
-       bF = 2n ** 63n - 1n,
-       oF = 2n ** 64n - 1n;
+ 
+     function Jb() {
+       return new gb
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L269-L270` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L267-L276) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L269-L270)

```diff
-       const cF = new GF;
-       return cF.value(FF, 0), cF.bytes()
+       let {
+         element: Lb,
+         maskInputOptions: Qb,
+         tagName: Yb,
+         type: Vb,
+         value: Hb,
+         maskInputFn: Sb
+       } = bb, rb = Hb || "";
+       const fb = Vb && Kb(Vb);
+       return (Qb[Yb.toLowerCase()] || fb && Qb[fb]) && (rb = Sb ? Sb(rb, Lb) : "*".repeat(rb.length)), rb
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L272-L304` → after: `L278-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L278-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L278-L373) · [Before (L272-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L272-L304)

```diff
-     class GF {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
-       }
-       value(FF, cF) {
-         if (cF > 512) throw new Error("msgpack: nested too deep");
-         switch (typeof FF) {
-           case "undefined":
-             return this.u8(212), this.u8(0), void this.u8(0);
-           case "boolean":
-             return void this.u8(FF ? 195 : 194);
-           case "number":
-             return void this.number(FF);
- ... (17 more removed lines; see GitHub link above)
+ 
+     function Kb(bb) {
+       return bb.toLowerCase()
+     }
+     const pb = "__rrweb_original__";
+ 
+     function Mb(bb) {
+       const Lb = bb.type;
+       return bb.hasAttribute("data-rr-is-password") ? "password" : Lb ? Kb(Lb) : null
+     }
+ 
+     function ob(bb, Lb) {
+       let Qb;
+       try {
+         Qb = new URL(bb, Lb ?? window.location.href)
+       } catch (Vb) {
+ ... (80 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L311-L342` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L377-L378) · [Before (L311-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L311-L342)

```diff
-       }
-       number(FF) {
-         Number.isInteger(FF) && FF >= -2147483648 && FF <= 4294967295 ? FF >= 0 ? FF < 128 ? this.u8(FF) : FF < 256 ? (this.u8(204), this.u8(FF)) : FF < 65536 ? (this.u8(205), this.u16(FF)) : (this.u8(206), this.u32(FF)) : FF >= -32 ? this.u8(FF + 256) : FF >= -128 ? (this.u8(208 … [truncated]
-       }
-       bigint(FF) {
-         const cF = FF >= iF && FF <= bF;
-         if (!cF && (FF < 0n || FF > oF)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(cF ? 211 : 207), this.room(8), cF ? this.view.setBigInt64(this.at, FF, !1) : this.view.setBigUint64(this.at, FF, !1), this.at += 8
-       }
-       string(FF) {
-         const cF = uF.encode(FF);
-         this.head(cF.length, 217, 160, 218, 219), this.room(cF.length), this.buf.set(cF, this.at), this.at += cF.length
-       }
-       head(FF, cF, IF, KF, sF) {
-         IF >= 0 && FF < (160 === IF ? 32 : 16) ? this.u8(IF | FF) : cF !== KF && FF < 256 ? (this.u8(cF), this.u8(FF)) : FF < 65536 ? (this.u8(KF), this.u16(FF)) : (this.u8(sF), this.u32(FF))
-       }
- ... (16 more removed lines; see GitHub link above)
+         return Vb.push(bb), Vb
+       }(bb, Lb).join("/* rr_split */")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L344-L389` → after: `L380-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L380-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L380-L415) · [Before (L344-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L344-L389)

```diff
-   },
-   44067: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => uF
-     });
-     var KF = IF(44055);
-     const sF = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class AF {
-       constructor(FF) {
-         this.buf = FF, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
- ... (30 more removed lines; see GitHub link above)
+     let cb = 1;
+     const yb = new RegExp("[^a-z0-9-_:]");
+ 
+     function Wb() {
+       return cb++
+     }
+     let Db, Ub;
+     const Zb = /^[^ \t\n\r\u000c]+/,
+       nb = /^[, \t\n\r\u000c]+/;
+     const vb = new WeakMap;
+ 
+     function Rb(bb, Lb) {
+       return Lb && "" !== Lb.trim() ? bL(bb, Lb) : Lb
+     }
+ 
+     function db(bb) {
+ ... (20 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L407-L418` → after: `L418-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L418-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L418-L440) · [Before (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L407-L418)

```diff
-         for (let IF = this.long(); 0 !== IF; IF = this.long()) {
-           IF = this.block(IF);
-           for (let KF = 0; KF < IF; KF++) cF.push(FF(this))
-         }
-         return cF
-       }
-       map(FF) {
-         const cF = {};
-         for (let IF = this.long(); 0 !== IF; IF = this.long()) {
-           IF = this.block(IF);
-           for (let KF = 0; KF < IF; KF++) {
-             cF[this.str()] = FF(this)
+         for (; Yb(nb), !(Qb >= Lb.length);) {
+           let Hb = Yb(Zb);
+           if ("," === Hb.slice(-1)) Hb = Rb(bb, Hb.substring(0, Hb.length - 1)), Vb.push(Hb);
+           else {
+             let Yb = "";
+             Hb = Rb(bb, Hb);
+             let Sb = !1;
+             for (;;) {
+               const bb = Lb.charAt(Qb);
+               if ("" === bb) {
+                 Vb.push((Hb + Yb).trim());
+                 break
+               }
+               if (Sb) ")" === bb && (Sb = !1);
+               else {
+                 if ("," === bb) {
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L421-L447` → after: `L443-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L443-L456) · [Before (L421-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L421-L447)

```diff
-         return cF
-       }
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
-       }
-       block(FF) {
-         let cF = FF;
-         if (cF < 0 && (cF = -cF, this.long()), cF > this.buf.length - this.at) throw new RangeError(`avro: block of ${cF} items in ${this.buf.length-this.at} bytes`);
-         return cF
-       }
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
-       }
-       size() {
-         const FF = this.long();
-         if (FF < 0) throw new RangeError(`avro: length ${FF}`);
- ... (11 more removed lines; see GitHub link above)
+         return Vb.join(", ")
+       }(bb, Yb) : "style" === Qb ? Bb(Yb, bL(bb)) : "object" === Lb && "data" === Qb ? Rb(bb, Yb) : Yb : Yb
+     }
+ 
+     function QL(bb, Lb, Qb) {
+       return ["video", "audio"].includes(bb) && "autoplay" === Kb(Lb)
+     }
+ 
+     function YL(bb, Lb, Qb) {
+       if (!bb) return !1;
+       if (bb.nodeType !== bb.ELEMENT_NODE) return !!Qb && YL(lb.parentNode(bb), Lb, Qb);
+       for (let Yb = bb.classList.length; Yb--;) {
+         const Qb = bb.classList[Yb];
+         if (Lb.test(Qb)) return !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L451-L454` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L461-L480) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L451-L454)

```diff
-     function uF(FF, cF) {
-       const IF = new AF(cF),
-         sF = (0, KF.gb)(FF, IF);
-       return IF.end(), sF
+     function VL(bb, Lb, Qb, Yb) {
+       let Vb;
+       if (Nb(bb)) {
+         if (Vb = bb, !lb.childNodes(Vb).length) return !1
+       } else {
+         if (null === lb.parentElement(bb)) return !1;
+         Vb = lb.parentElement(bb)
+       }
+       try {
+         if ("string" === typeof Lb) {
+           if (Yb) {
+             if (Vb.closest(`.${Lb}`)) return !0
+           } else if (Vb.classList.contains(Lb)) return !0
+         } else if (YL(Vb, Lb, Yb)) return !0;
+         if (Qb)
+           if (Yb) {
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L513-L581` → after: `L484-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L484-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L484-L555) · [Before (L513-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L513-L581)

```diff
-       switch (FF) {
-         case KF:
-           return function(FF) {
-             return {
-               pF: wF(FF),
-               eF: FF.float(),
-               DF: FF.long()
-             }
-           }(cF);
-         case sF:
-           return function(FF) {
-             return {
-               SF: TF(FF),
-               VF: TF(FF)
-             }
-           }(cF);
- ... (53 more removed lines; see GitHub link above)
+       const {
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         needsMask: Sb,
+         inlineStylesheet: rb,
+         maskInputOptions: mb = {},
+         maskTextFn: Ab,
+         maskInputFn: Fb,
+         dataURLOptions: wb = {},
+         inlineImages: Xb,
+         recordCanvas: Gb,
+         keepIframeSrcFn: Tb,
+         newlyAddedElement: kb = !1,
+         cssCaptured: ib = !1
+ ... (56 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L583-L587` → after: `L557-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L557-L560) · [Before (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L583-L587)

```diff
-           }(cF);
-         case BF:
-           return function(FF) {
-             return {
-               id: TF(FF)
+             if ("link" === kb && Hb) {
+               const Lb = Array.from(Qb.styleSheets).find((Lb => Lb.href === bb.href));
+               let Yb = null;
+               Lb && (Yb = zb(Lb)), Yb && (delete ib.rel, delete ib.href, ib._cssText = Yb)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L589-L606` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L562-L564) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L589-L606)

```diff
-           }(cF);
-         case JF:
-           return function(FF) {
-             return {
-               rA: FF.long(),
-               GA: FF.str(),
-               kA: sc(FF),
-               QA: sc(FF),
-               YA: TF(FF),
-               zA: TF(FF),
-               BA: TF(FF),
-               JA: TF(FF),
-               SA: TF(FF),
-               VA: sc(FF),
-               tA: sc(FF),
-               RA: TF(FF),
- ... (2 more removed lines; see GitHub link above)
+             if ("style" === kb && bb.sheet) {
+               let Lb = zb(bb.sheet);
+               Lb && (bb.childNodes.length > 1 && (Lb = ub(Lb, bb)), ib._cssText = Lb)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L608-L618` → after: `L566-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L566-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L566-L576) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L608-L618)

```diff
-           }(cF);
-         case SF:
-           return cF.str();
-         case VF:
-           return cF.long();
-         case tF:
-           return function(FF) {
-             return {
-               Rs: FF.long(),
-               ps: FF.str(),
-               Ms: FF.float()
+             if (["input", "textarea", "select"].includes(kb)) {
+               const Lb = bb.value,
+                 Qb = bb.checked;
+               "radio" !== ib.type && "checkbox" !== ib.type && "submit" !== ib.type && "button" !== ib.type && Lb ? ib.value = eb({
+                 element: bb,
+                 type: Mb(bb),
+                 tagName: kb,
+                 value: Lb,
+                 maskInputOptions: Sb,
+                 maskInputFn: rb
+               }) : Qb && (ib.checked = Qb)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L620-L631` → after: `L578-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L578-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L578-L596) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L620-L631)

```diff
-           }(cF);
-         case RF:
-           return function(FF) {
-             return {
-               Mc: FF.bool(),
-               Dc: TF(FF),
-               Lc: FF.str(),
-               Cc: Yc(FF),
-               xc: Yc(FF),
-               qc: FF.bool(),
-               Pc: FF.long(),
-               Tc: zc(FF)
+             "option" === kb && (bb.selected && !Sb.select ? ib.selected = !0 : delete ib.selected);
+             "dialog" === kb && bb.open && (ib.rr_open_mode = bb.matches("dialog:modal") ? "modal" : "non-modal");
+             if ("canvas" === kb && Fb)
+               if ("2d" === bb.__context)(function(bb) {
+                 const Lb = bb.getContext("2d");
+                 if (!Lb) return !0;
+                 for (let Qb = 0; Qb < bb.width; Qb += 50)
+                   for (let Yb = 0; Yb < bb.height; Yb += 50) {
+                     const Vb = Lb.getImageData,
+                       Hb = pb in Vb ? Vb[pb] : Vb;
+                     if (new Uint32Array(Hb.call(Lb, Qb, Yb, Math.min(50, bb.width - Qb), Math.min(50, bb.height - Yb)).data.buffer).some((bb => 0 !== bb))) return !1
+                   }
+                 return !0
+               })(bb) || (ib.rr_dataURL = bb.toDataURL(mb.type, mb.quality));
+               else if (!("__context" in bb)) {
+               const Lb = bb.toDataURL(mb.type, mb.quality),
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L633-L637` → after: `L598-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L598-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L598-L613) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L633-L637)

```diff
-           }(cF);
-         case pF:
-           return function(FF) {
-             return {
-               Es: TF(FF)
+             if ("img" === kb && Ab) {
+               Db || (Db = Qb.createElement("canvas"), Ub = Db.getContext("2d"));
+               const Lb = bb,
+                 Yb = Lb.currentSrc || Lb.getAttribute("src") || "<unknown-src>",
+                 Vb = Lb.crossOrigin,
+                 Hb = () => {
+                   Lb.removeEventListener("load", Hb);
+                   try {
+                     Db.width = Lb.naturalWidth, Db.height = Lb.naturalHeight, Ub.drawImage(Lb, 0, 0), ib.rr_dataURL = Db.toDataURL(mb.type, mb.quality)
+                   } catch (bb) {
+                     if ("anonymous" !== Lb.crossOrigin) return Lb.crossOrigin = "anonymous", void(Lb.complete && 0 !== Lb.naturalWidth ? Hb() : Lb.addEventListener("load", Hb));
+                     console.warn(`Cannot inline img src=${Yb}! Error: ${bb}`)
+                   }
+                   "anonymous" === Lb.crossOrigin && (Vb ? ib.crossOrigin = Vb : Lb.removeAttribute("crossorigin"))
+                 };
+               Lb.complete && 0 !== Lb.naturalWidth ? Hb() : Lb.addEventListener("load", Hb)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L639-L648` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L615-L617) · [Before (L639-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L639-L648)

```diff
-           }(cF);
-         case fF:
-           return function(FF) {
-             return {
-               LF: FF.str(),
-               CF: FF.str(),
-               xF: Bc(FF),
-               eA: FF.str(),
-               DA: WF(FF),
-               LA: FF.float()
+             if (["audio", "video"].includes(kb)) {
+               const Lb = ib;
+               Lb.rr_mediaState = bb.paused ? "paused" : "played", Lb.rr_mediaCurrentTime = bb.currentTime, Lb.rr_mediaPlaybackRate = bb.playbackRate, Lb.rr_mediaMuted = bb.muted, Lb.rr_mediaLoop = bb.loop, Lb.rr_mediaVolume = bb.volume
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L650-L656` → after: `L619-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L619-L629) · [Before (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L650-L656)

```diff
-           }(cF);
-         case MF:
-           return function(FF) {
-             return {
-               LF: FF.str(),
-               CF: FF.str(),
-               xF: Bc(FF)
+             Xb || (bb.scrollLeft && (ib.rr_scrollLeft = bb.scrollLeft), bb.scrollTop && (ib.rr_scrollTop = bb.scrollTop));
+             if (Tb) {
+               const {
+                 width: Lb,
+                 height: Qb
+               } = bb.getBoundingClientRect();
+               ib = {
+                 class: ib.class,
+                 rr_width: `${Lb}px`,
+                 rr_height: `${Qb}px`
+               }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L658-L664` → after: `L631-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L631-L635) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L658-L664)

```diff
-           }(cF);
-         case eF:
-           return function(FF) {
-             return FF.pG(Jc)
-           }(cF);
-         case DF:
-           return function(FF) {
+             "iframe" !== kb || wb(ib.src) || (bb.contentDocument || (ib.rr_src = ib.src), delete ib.src);
+             let lb;
+             try {
+               customElements.get(kb) && (lb = !0)
+             } catch (Nb) {}
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L666-L667` → after: `L637-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L637-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L637-L644) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L666-L667)

```diff
-               Jc: Vc(FF),
-               fc: mF(FF)
+               type: fb.Element,
+               tagName: kb,
+               attributes: ib,
+               childNodes: [],
+               isSVG: db(bb) || void 0,
+               needBlock: Tb,
+               rootId: Gb,
+               isCustom: lb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L669-L671` → after: `L646-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L646-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L646-L672) · [Before (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L669-L671)

```diff
-           }(cF);
-         case LF:
-           return function(FF) {
+           }(bb, {
+             doc: Qb,
+             blockClass: Vb,
+             blockSelector: Hb,
+             inlineStylesheet: rb,
+             maskInputOptions: mb,
+             maskInputFn: Fb,
+             dataURLOptions: wb,
+             inlineImages: Xb,
+             recordCanvas: Gb,
+             keepIframeSrcFn: Tb,
+             newlyAddedElement: kb,
+             rootId: ab
+           });
+         case bb.TEXT_NODE:
+           return function(bb, Lb) {
+ ... (11 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L673-L676` → after: `L674-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L674-L676) · [Before (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L673-L676)

```diff
-               tK: FF.bool(),
-               RK: TF(FF),
-               pK: Rc(FF),
-               MK: yc(FF)
+               type: fb.Text,
+               textContent: mb || "",
+               rootId: Vb
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L678` → after: `L678-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L678-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L678-L692) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L678)

```diff
-           }(cF);
+           }(bb, {
+             doc: Qb,
+             needsMask: Sb,
+             maskTextFn: Ab,
+             rootId: ab,
+             cssCaptured: ib
+           });
+         case bb.CDATA_SECTION_NODE:
+           return {
+             type: fb.CDATA, textContent: "", rootId: ab
+           };
+         case bb.COMMENT_NODE:
+           return {
+             type: fb.Comment, textContent: lb.textContent(bb) || "", rootId: ab
+           };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L680-L686` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L694) · [Before (L680-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L680-L686)

```diff
-           throw new Error(`no reader for to-client message ${FF}`)
-       }
-     }
- 
-     function xF(FF) {
-       return {
-         entityName: FF.str()
+           return !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L691-L692` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L699) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L691-L692)

```diff
-       const cF = FF.index(4);
-       return 0 === cF ? FF.str() : 1 === cF ? FF.long() : 2 === cF ? FF.bool() : xF(FF)
+       return void 0 === bb || null === bb ? "" : bb.toLowerCase()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L696-L698` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L703-L715) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L696-L698)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
-         return FF.map(aF)
-       }(FF)
+       return !0 === bb || "all" === bb ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === bb,
+         headMetaDescKeywords: "all" === bb,
+         headTitleMutations: "all" === bb
+       } : bb || {}
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L701-L704` → after: `L718-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L718-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L718-L750) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L701-L704)

```diff
-     function PF(FF) {
-       return {
-         translationKey: FF.str(),
-         params: qF(FF)
+     function fL(bb, Lb) {
+       const {
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         maskTextClass: Sb,
+         maskTextSelector: rb,
+         skipChild: mb = !1,
+         inlineStylesheet: Ab = !0,
+         maskInputOptions: Fb = {},
+         maskTextFn: wb,
+         maskInputFn: Xb,
+         slimDOMOptions: Gb,
+         dataURLOptions: Tb = {},
+         inlineImages: kb = !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L706-L717` → after: `L752-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L752-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L752-L783) · [Before (L706-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L706-L717)

```diff
-     }
- 
-     function TF(FF) {
-       return 0 === FF.index(2) ? null : FF.str()
-     }
- 
-     function dF(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           color: TF(FF),
-           colour: TF(FF),
-           fontSize: TF(FF)
+       const Ib = HL(bb, {
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         needsMask: Mb,
+         inlineStylesheet: Ab,
+         maskInputOptions: Fb,
+         maskTextFn: wb,
+         maskInputFn: Xb,
+         dataURLOptions: Tb,
+         inlineImages: kb,
+         recordCanvas: ib,
+         keepIframeSrcFn: eb,
+         newlyAddedElement: Kb,
+         cssCaptured: pb
+ ... (16 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L719-L725` → after: `L785-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L785-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L785-L796) · [Before (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L719-L725)

```diff
-       }(FF)
-     }
- 
-     function XF(FF) {
-       return {
-         icon: FF.str(),
-         style: dF(FF)
+         return !1
+       }(Ib, Gb) || !jb && Ib.type === fb.Text && !Ib.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Wb();
+       const Ob = Object.assign(Ib, {
+         id: Eb
+       });
+       if (Yb.add(bb, Ob), -2 === Eb) return null;
+       ab && ab(bb);
+       let Bb = !mb;
+       if (Ob.type === fb.Element) {
+         Bb = Bb && !Ob.needBlock, delete Ob.needBlock;
+         const Lb = lb.shadowRoot(bb);
+         Lb && xb(Lb) && (Ob.isShadowHost = !0)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L730-L737` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L962) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L730-L737)

```diff
-       const cF = FF.index(3);
-       return 0 === cF ? {
-         string: FF.str()
-       } : 1 === cF ? {
-         styledEntityName: xF(FF)
-       } : {
-         styledTranslatedText: PF(FF)
-       }
+       return bb && bb.__esModule && Object.prototype.hasOwnProperty.call(bb, "default") ? bb.default : bb
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L741-L742` → after: `L966-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L966-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L966-L7172) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L741-L742)

```diff
-       const cF = FF.index(3);
-       return 0 === cF ? null : 1 === cF ? FF.str() : FF.long()
+       if (bb.__esModule) return bb;
+       var Lb = bb.default;
+       if ("function" == typeof Lb) {
+         var Qb = function bb() {
+           return this instanceof bb ? Reflect.construct(Lb, arguments, this.constructor) : Lb.apply(this, arguments)
+         };
+         Qb.prototype = Lb.prototype
+       } else Qb = {};
+       return Object.defineProperty(Qb, "__esModule", {
+         value: !0
+       }), Object.keys(bb).forEach((function(Lb) {
+         var Yb = Object.getOwnPropertyDescriptor(bb, Lb);
+         Object.defineProperty(Qb, Lb, Yb.get ? Yb : {
+           enumerable: !0,
+           get: function() {
+             return bb[Lb]
+ ... (6191 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L746` → after: `L7176-L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7176-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7176-L7178) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L746)

```diff
-       return 0 === FF.index(2) ? null : FF.float()
+       let Lb, Qb = bb;
+       for (; Lb = zS(Qb);) Qb = Lb;
+       return Qb
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L750-L759` → after: `L7182-L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7182-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7182-L7185) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L750-L759)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           color: TF(FF),
-           colour: TF(FF),
-           fontWeight: lF(FF),
-           fontStyle: TF(FF),
-           fontSize: TF(FF),
-           opacity: HF(FF)
-         }
-       }(FF)
+       const Lb = vH.ownerDocument(bb);
+       if (!Lb) return !1;
+       const Qb = PS(bb);
+       return vH.contains(Lb, Qb)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L763-L766` → after: `L7189-L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7189-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7189-L7445) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L763-L766)

```diff
-       return {
-         str: yF(FF),
-         style: OF(FF),
-         clickableUrl: TF(FF)
+       const Lb = vH.ownerDocument(bb);
+       return !!Lb && (vH.contains(Lb, bb) || gS(bb))
+     }
+     Symbol.toStringTag;
+     var eS = (bb => (bb[bb.DomContentLoaded = 0] = "DomContentLoaded", bb[bb.Load = 1] = "Load", bb[bb.FullSnapshot = 2] = "FullSnapshot", bb[bb.IncrementalSnapshot = 3] = "IncrementalSnapshot", bb[bb.Meta = 4] = "Meta", bb[bb.Custom = 5] = "Custom", bb[bb.Plugin = 6] = "Plugin", … [truncated]
+       KS = (bb => (bb[bb.Mutation = 0] = "Mutation", bb[bb.MouseMove = 1] = "MouseMove", bb[bb.MouseInteraction = 2] = "MouseInteraction", bb[bb.Scroll = 3] = "Scroll", bb[bb.ViewportResize = 4] = "ViewportResize", bb[bb.Input = 5] = "Input", bb[bb.TouchMove = 6] = "TouchMove", b … [truncated]
+       pS = (bb => (bb[bb.MouseUp = 0] = "MouseUp", bb[bb.MouseDown = 1] = "MouseDown", bb[bb.Click = 2] = "Click", bb[bb.ContextMenu = 3] = "ContextMenu", bb[bb.DblClick = 4] = "DblClick", bb[bb.Focus = 5] = "Focus", bb[bb.Blur = 6] = "Blur", bb[bb.TouchStart = 7] = "TouchStart", … [truncated]
+       MS = (bb => (bb[bb.Mouse = 0] = "Mouse", bb[bb.Pen = 1] = "Pen", bb[bb.Touch = 2] = "Touch", bb))(MS || {}),
+       oS = (bb => (bb[bb["2D"] = 0] = "2D", bb[bb.WebGL = 1] = "WebGL", bb[bb.WebGL2 = 2] = "WebGL2", bb))(oS || {}),
+       jS = (bb => (bb[bb.Play = 0] = "Play", bb[bb.Pause = 1] = "Pause", bb[bb.Seeked = 2] = "Seeked", bb[bb.VolumeChange = 3] = "VolumeChange", bb[bb.RateChange = 4] = "RateChange", bb))(jS || {}),
+       IS = (bb => (bb.Start = "start", bb.Pause = "pause", bb.Resume = "resume", bb.Resize = "resize", bb.Finish = "finish", bb.FullsnapshotRebuilded = "fullsnapshot-rebuilded", bb.LoadStylesheetStart = "load-stylesheet-start", bb.LoadStylesheetEnd = "load-stylesheet-end", bb.Ski … [truncated]
+       ES = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(ES || {});
+     const OS = (bb, Lb) => `${bb}@${Lb}`;
+     class BS {
+       constructor() {
+         Hb(this, "frozen", !1), Hb(this, "locked", !1), Hb(this, "texts", []), Hb(this, "attributes", []), Hb(this, "attributeMap", new WeakMap), Hb(this, "removes", []), Hb(this, "mapRemoves", []), Hb(this, "movedMap", {}), Hb(this, "addedSet", new Set), Hb(this, "movedSet", new … [truncated]
+ ... (241 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L770-L771` → after: `L7449-L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7449-L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7449-L7450) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L770-L771)

```diff
-     function hF(FF) {
-       return FF.str()
+     function hS(bb, Lb) {
+       bb.delete(Lb), vH.childNodes(Lb).forEach((Lb => hS(bb, Lb)))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L774-L775` → after: `L7453-L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7453-L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7453-L7454) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L774-L775)

```diff
-     function mF(FF) {
-       return FF.pG(hF)
+     function tS(bb, Lb) {
+       return 0 !== bb.size && CS(bb, Lb)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L778-L779` → after: `L7457-L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7457-L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7457-L7460) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L778-L779)

```diff
-     function nF(FF) {
-       return 0 === FF.index(2) ? null : mF(FF)
+     function CS(bb, Lb) {
+       if (bb.has(Lb)) return !0;
+       const Qb = vH.parentNode(Lb);
+       return !!Qb && CS(bb, Qb)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L783-L790` → after: `L7477-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7477-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7477-L7483) · [Before (L783-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L783-L790)

```diff
-       return {
-         type: FF.str(),
-         progress: FF.float(),
-         width: TF(FF),
-         height: TF(FF),
-         colours: nF(FF),
-         backgroundColour: TF(FF)
-       }
+       try {
+         if ("composedPath" in bb) {
+           const Lb = bb.composedPath();
+           if (Lb.length) return Lb[0]
+         } else if ("path" in bb && bb.path.length) return bb.path[0]
+       } catch {}
+       return bb && bb.target
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L793-L798` → after: `L7486-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7486-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7486-L7497) · [Before (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L793-L798)

```diff
-     function jF(FF) {
-       return {
-         type: FF.str(),
-         action: FF.str(),
-         style: OF(FF)
-       }
+     function WS(bb, Lb) {
+       const Qb = new BS;
+       cS.push(Qb), Qb.init(bb);
+       const [Yb, Vb] = UH(), Hb = new Yb(uS(Qb.processMutations.bind(Qb)));
+       return Hb.observe(Lb, {
+         attributes: !0,
+         attributeOldValue: !0,
+         characterData: !0,
+         characterDataOldValue: !0,
+         childList: !0,
+         subtree: !0
+       }), [Hb, Vb]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L802-L817` → after: `L7501-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7501-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7501-L7563) · [Before (L802-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L802-L817)

```diff
-       const cF = FF.index(7);
-       return 0 === cF ? {
-         string: FF.str()
-       } : 1 === cF ? {
-         entityName: xF(FF)
-       } : 2 === cF ? {
-         translatedText: PF(FF)
-       } : 3 === cF ? {
-         styledIcon: XF(FF)
-       } : 4 === cF ? {
-         fF: UF(FF)
-       } : 5 === cF ? {
-         styledProgressBar: ZF(FF)
-       } : {
-         styledKeyBinding: jF(FF)
-       }
+       let {
+         mouseInteractionCb: Lb,
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         sampling: Sb
+       } = bb;
+       if (!1 === Sb.mouseInteraction) return () => {};
+       const rb = !0 === Sb.mouseInteraction || void 0 === Sb.mouseInteraction ? {} : Sb.mouseInteraction,
+         fb = [];
+       let mb = null;
+       return Object.keys(pS).filter((bb => Number.isNaN(Number(bb)) && !bb.endsWith("_Departed") && !1 !== rb[bb])).forEach((bb => {
+         let Sb = Kb(bb);
+         const rb = (bb => Qb => {
+           const Sb = yS(Qb);
+ ... (47 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L821` → after: `L7567-L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7567-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7567-L7592) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L821)

```diff
-       return FF.pG(NF)
+       let {
+         scrollCb: Lb,
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         sampling: Sb
+       } = bb;
+       const rb = uS(LS(uS((bb => {
+         const Sb = yS(bb);
+         if (!Sb || rS(Sb, Vb, Hb, !0)) return;
+         const rb = Yb.getId(Sb);
+         if (Sb === Qb && Qb.defaultView) {
+           const bb = YS(Qb.defaultView);
+           Lb({
+             id: rb,
+ ... (10 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L823` → after: `L7594-L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7594-L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7594-L7595) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L823)

```diff
-     const EF = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
+     const ZS = ["INPUT", "TEXTAREA", "SELECT"],
+       nS = new WeakMap;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L826` → after: `L7598-L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7598-L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7598-L7608) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L826)

```diff
-       return EF[FF.index(5)]
+       return function bb(Lb, Qb) {
+         if (Lr("CSSGroupingRule") && Lb.parentRule instanceof CSSGroupingRule || Lr("CSSMediaRule") && Lb.parentRule instanceof CSSMediaRule || Lr("CSSSupportsRule") && Lb.parentRule instanceof CSSSupportsRule || Lr("CSSConditionRule") && Lb.parentRule instanceof CSSConditionRule … [truncated]
+           const Yb = Array.from(Lb.parentRule.cssRules).indexOf(Lb);
+           return Qb.unshift(Yb), bb(Lb.parentRule, Qb)
+         }
+         if (Lb.parentStyleSheet) {
+           const bb = Array.from(Lb.parentStyleSheet.cssRules).indexOf(Lb);
+           Qb.unshift(bb)
+         }
+         return Qb
+       }(bb, [])
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L829-L830` → after: `L7611-L7651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7611-L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7611-L7651) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L829-L830)

```diff
-     function WF(FF) {
-       return 0 === FF.index(2) ? null : FF.double()
+     function RS(bb, Lb, Qb) {
+       let Yb, Vb;
+       return bb ? (bb.ownerNode ? Yb = Lb.getId(bb.ownerNode) : Vb = Qb.getId(bb), {
+         styleId: Vb,
+         id: Yb
+       }) : {}
+     }
+ 
+     function dS(bb, Lb) {
+       let {
+         mirror: Qb,
+         stylesheetManager: Yb
+       } = bb;
+       var Vb, Hb, Sb;
+       let rb = null;
+       rb = "#document" === Lb.nodeName ? Qb.getId(Lb) : Qb.getId(vH.host(Lb));
+ ... (25 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L834-L843` → after: `L7655-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7655-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7655-L7700) · [Before (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L834-L843)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           QI: WF(FF),
-           YI: FF.double(),
-           zI: FF.double(),
-           BI: FF.bool(),
-           description: wF(FF),
-           JI: FF.str(),
-           scale: WF(FF),
-           rotation: WF(FF)
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qb = bb.doc.defaultView;
+       if (!Qb) return () => {};
+       let Yb;
+       ! function(bb, Lb) {
+         const {
+           mutationCb: Qb,
+           mousemoveCb: Yb,
+           mouseInteractionCb: Vb,
+           scrollCb: Hb,
+           viewportResizeCb: Sb,
+           inputCb: rb,
+           mediaInteractionCb: fb,
+           styleSheetRuleCb: mb,
+           styleDeclarationCb: Ab,
+           canvasMutationCb: Fb,
+ ... (30 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L845` → after: `L7702-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7702-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L7702-L8156) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L845)

```diff
-       }(FF)
+       }(bb, Lb);
+       let Vb = () => {};
+       bb.recordDOM && ([Yb, Vb] = WS(bb, bb.doc));
+       const Hb = function(bb) {
+           let {
+             mousemoveCb: Lb,
+             sampling: Qb,
+             doc: Yb,
+             mirror: Vb
+           } = bb;
+           if (!1 === Qb.mousemove) return () => {};
+           const Hb = "number" === typeof Qb.mousemove ? Qb.mousemove : 50,
+             Sb = "number" === typeof Qb.mousemoveCallback ? Qb.mousemoveCallback : 500;
+           let rb, fb = [];
+           const mb = LS(uS((bb => {
+               const Qb = Date.now() - rb;
+ ... (439 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L849` → after: `L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L8160) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L849)

```diff
-       return 0 === FF.index(2) ? null : FF.bool()
+       return "undefined" !== typeof window[bb]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L853-L861` → after: `L8164-L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8164-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L8164-L8309) · [Before (L853-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L853-L861)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           VI: FF.double(),
-           icon: FF.str(),
-           label: wF(FF),
-           tI: FF.bool(),
-           scale: WF(FF),
-           rotation: WF(FF),
-           RI: Fc(FF)
+       return Boolean("undefined" !== typeof window[bb] && window[bb].prototype && "insertRule" in window[bb].prototype && "deleteRule" in window[bb].prototype)
+     }
+     class Yr {
+       constructor(bb) {
+         Hb(this, "iframeIdToRemoteIdMap", new WeakMap), Hb(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = bb
+       }
+       getId(bb, Lb, Qb, Yb) {
+         const Vb = Qb || this.getIdToRemoteIdMap(bb),
+           Hb = Yb || this.getRemoteIdToIdMap(bb);
+         let Sb = Vb.get(Lb);
+         return Sb || (Sb = this.generateIdFn(), Vb.set(Lb, Sb), Hb.set(Sb, Lb)), Sb
+       }
+       getIds(bb, Lb) {
+         const Qb = this.getIdToRemoteIdMap(bb),
+           Yb = this.getRemoteIdToIdMap(bb);
+         return Lb.map((Lb => this.getId(bb, Lb, Qb, Yb)))
+ ... (130 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L863` → after: `L8311-L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8311-L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L8311-L8383) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L863)

```diff
-       }(FF)
+         return !1
+       }
+       replace(bb, Lb, Qb, Yb) {
+         for (const Vb of Yb)(Array.isArray(Lb[Vb]) || "number" === typeof Lb[Vb]) && (Array.isArray(Lb[Vb]) ? Lb[Vb] = bb.getIds(Qb, Lb[Vb]) : Lb[Vb] = bb.getId(Qb, Lb[Vb]));
+         return Lb
+       }
+       replaceIds(bb, Lb, Qb) {
+         return this.replace(this.crossOriginIframeMirror, bb, Lb, Qb)
+       }
+       replaceStyleIds(bb, Lb, Qb) {
+         return this.replace(this.crossOriginIframeStyleMirror, bb, Lb, Qb)
+       }
+       replaceIdOnNode(bb, Lb) {
+         this.replaceIds(bb, Lb, ["id", "rootId"]), "childNodes" in bb && bb.childNodes.forEach((bb => {
+           this.replaceIdOnNode(bb, Lb)
+         }))
+ ... (57 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L866-L867` → after: `L8397-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8397-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L8397-L8440) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L866-L867)

```diff
-     function Ic(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
+     function Fr(bb, Lb, Qb) {
+       if (bb instanceof Array) return bb.map((bb => Fr(bb, Lb, Qb)));
+       if (null === bb) return bb;
+       if (bb instanceof Float32Array || bb instanceof Float64Array || bb instanceof Int32Array || bb instanceof Uint32Array || bb instanceof Uint8Array || bb instanceof Uint16Array || bb instanceof Int16Array || bb instanceof Int8Array || bb instanceof Uint8ClampedArray) {
+         return {
+           rr_type: bb.constructor.name,
+           args: [Object.values(bb)]
+         }
+       }
+       if (bb instanceof ArrayBuffer) {
+         return {
+           rr_type: bb.constructor.name,
+           base64: function(bb) {
+             var Lb, Qb = new Uint8Array(bb),
+               Yb = Qb.length,
+               Vb = "";
+ ... (28 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L869-L879` → after: `L8442-L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8442-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L8442-L8524) · [Before (L869-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L869-L879)

```diff
-           QI: WF(FF),
-           fI: FF.double(),
-           MI: FF.double(),
-           eI: FF.double(),
-           gravity: FF.double(),
-           DI: FF.double(),
-           LI: FF.double(),
-           CI: FF.double(),
-           BI: FF.bool(),
-           description: wF(FF),
-           icon: TF(FF)
+           rr_type: bb.constructor.name,
+           args: [Fr(bb.data, Lb, Qb), bb.width, bb.height]
+         }
+       }
+       if (Xr(bb, Lb) || "object" === typeof bb) {
+         return {
+           rr_type: bb.constructor.name,
+           index: Ar(bb, Lb, Qb)
+         }
+       }
+       return bb
+     }
+     const wr = (bb, Lb, Qb) => bb.map((bb => Fr(bb, Lb, Qb))),
+       Xr = (bb, Lb) => {
+         const Qb = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((bb => "function" ===  … [truncated]
+         return Boolean(Qb.find((Qb => bb instanceof Lb[Qb])))
+ ... (67 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L881` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L8526) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L881)

```diff
-       }(FF)
+       return Sb
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L885-L892` → after: `L8534-L9375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8534-L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L8534-L9375) · [Before (L885-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L885-L892)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           speed: FF.double(),
-           aI: FF.double(),
-           label: wF(FF),
-           icon: TF(FF),
-           scale: WF(FF),
-           rotation: WF(FF)
+       let Lb;
+       try {
+         if (Lb = ir && (self.URL || self.webkitURL).createObjectURL(ir), !Lb) throw "";
+         const Qb = new Worker(Lb, {
+           name: null == bb ? void 0 : bb.name
+         });
+         return Qb.addEventListener("error", (() => {
+           (self.URL || self.webkitURL).revokeObjectURL(Lb)
+         })), Qb
+       } catch (Qb) {
+         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(kr), {
+           name: null == bb ? void 0 : bb.name
+         })
+       } finally {
+         Lb && (self.URL || self.webkitURL).revokeObjectURL(Lb)
+       }
+ ... (826 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L894` → after: `L9377-L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9377-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9377-L9424) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L894)

```diff
-       }(FF)
+         Lb && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+       }
+       start() {
+         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       }
+       updateLiveTime() {
+         !0 === this.raf && this.rafCheck()
+       }
+       rafCheck() {
+         const bb = performance.now();
+         for (this.timeOffset += (bb - this.lastTimestamp) * this.speed, this.lastTimestamp = bb; this.actions.length;) {
+           const bb = this.actions[0];
+           if (!(this.timeOffset >= bb.delay)) break;
+           this.actions.shift(), bb.doAction()
+         }
+         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
+ ... (32 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L897-L898` → after: `L9427-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9427-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9427-L9446) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L897-L898)

```diff
-     function sc(FF) {
-       return 0 === FF.index(2) ? null : FF.long()
+     function or(bb, Lb) {
+       var Qb = "function" == typeof Symbol && bb[Symbol.iterator];
+       if (!Qb) return bb;
+       var Yb, Vb, Hb = Qb.call(bb),
+         Sb = [];
+       try {
+         for (;
+           (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
+       } catch (rb) {
+         Vb = {
+           error: rb
+         }
+       } finally {
+         try {
+           Yb && !Yb.done && (Qb = Hb.return) && Qb.call(Hb)
+         } finally {
+ ... (4 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L902-L911` → after: `L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9455) · [Before (L902-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L902-L911)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           TI: FF.long(),
-           dI: FF.double(),
-           XI: FF.double(),
-           yI: sc(FF),
-           label: wF(FF),
-           icon: TF(FF)
-         }
-       }(FF)
+       return void 0 === bb ? [] : [].concat(bb)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L916-L921` → after: `L9460-L9461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9460-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9460-L9461) · [Before (L916-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L916-L921)

```diff
-         type: gF(FF),
-         progressBar: vF(FF),
-         timedClick: cc(FF),
-         gravityBar: Ic(FF),
-         precisionBar: Kc(FF),
-         rhythmClick: Ac(FF)
+         type: "xstate.assign",
+         assignment: bb
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L926-L929` → after: `L9465-L9471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9465-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9465-L9471) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L926-L929)

```diff
-     function bc(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
-         return ic[FF.index(2)]
-       }(FF)
+     function hr(bb, Lb) {
+       return "string" == typeof(bb = "string" == typeof bb && Lb && Lb[bb] ? Lb[bb] : bb) ? {
+         type: bb
+       } : "function" == typeof bb ? {
+         type: bb.name,
+         exec: bb
+       } : bb
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L933` → after: `L9475-L9477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9475-L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9475-L9477) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L933)

```diff
-       return FF.float()
+       return function(Lb) {
+         return bb === Lb
+       }
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L937` → after: `L9481-L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9481-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9481-L9483) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L937)

```diff
-       return FF.pG(oc)
+       return "string" == typeof bb ? {
+         type: bb
+       } : bb
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L940-L941` → after: `L9486-L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9486-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9486-L9493) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L940-L941)

```diff
-     function Gc(FF) {
-       return 0 === FF.index(2) ? null : rc(FF)
+     function qr(bb, Lb) {
+       return {
+         value: bb,
+         context: Lb,
+         actions: [],
+         changed: !1,
+         matches: tr(bb)
+       }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L944-L945` → after: `L9496-L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9496-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9496-L9508) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L944-L945)

```diff
-     function kc(FF) {
-       return 0 === FF.index(2) ? null : wF(FF)
+     function ur(bb, Lb, Qb) {
+       var Yb = Lb,
+         Vb = !1;
+       return [bb.filter((function(bb) {
+         if ("xstate.assign" === bb.type) {
+           Vb = !0;
+           var Lb = Object.assign({}, Yb);
+           return "function" == typeof bb.assignment ? Lb = bb.assignment(Yb, Qb) : Object.keys(bb.assignment).forEach((function(Vb) {
+             Lb[Vb] = "function" == typeof bb.assignment[Vb] ? bb.assignment[Vb](Yb, Qb) : bb.assignment[Vb]
+           })), Yb = Lb, !1
+         }
+         return !0
+       })), Yb, Vb]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L948-L949` → after: `L9511-L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9511-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9511-L9603) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L948-L949)

```diff
-     function Qc(FF) {
-       return FF.long()
+     function cr(bb, Lb) {
+       void 0 === Lb && (Lb = {});
+       var Qb = or(ur(Or(bb.states[bb.initial].entry).map((function(bb) {
+           return hr(bb, Lb.actions)
+         })), bb.context, Er), 2),
+         Yb = Qb[0],
+         Vb = Qb[1],
+         Hb = {
+           config: bb,
+           _options: Lb,
+           initialState: {
+             value: bb.initial,
+             actions: Yb,
+             context: Vb,
+             matches: tr(bb.initial)
+           },
+ ... (77 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L953-L955` → after: `L9613-L9655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9613-L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9613-L9655) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L953-L955)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
-         return FF.pG(Qc)
-       }(FF)
+       var Lb = bb.initialState,
+         Qb = jr.NotStarted,
+         Yb = new Set,
+         Vb = {
+           _machine: bb,
+           send: function(Vb) {
+             Qb === jr.Running && (Lb = bb.transition(Lb, Vb), yr(Lb, Cr(Vb)), Yb.forEach((function(bb) {
+               return bb(Lb)
+             })))
+           },
+           subscribe: function(bb) {
+             return Yb.add(bb), bb(Lb), {
+               unsubscribe: function() {
+                 return Yb.delete(bb)
+               }
+             }
+ ... (27 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L958-L962` → after: `L9658-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9658-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9658-L9720) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L958-L962)

```diff
-     function zc(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           Ac: FF.str(),
-           kc: FF.long()
+     function Dr(bb, Lb) {
+       let {
+         getCastFn: Qb,
+         applyEventsSynchronously: Yb,
+         emitter: Vb
+       } = Lb;
+       return Wr(cr({
+         id: "player",
+         context: bb,
+         initial: "paused",
+         states: {
+           playing: {
+             on: {
+               PAUSE: {
+                 target: "paused",
+                 actions: ["pause"]
+ ... (47 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L964` → after: `L9722-L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9722-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9722-L9814) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L964)

```diff
-       }(FF)
+       }, {
+         actions: {
+           castEvent: Br({
+             lastPlayedEvent: (bb, Lb) => "CAST_EVENT" === Lb.type ? Lb.payload.event : bb.lastPlayedEvent
+           }),
+           recordTimeOffset: Br(((bb, Lb) => {
+             let Qb = bb.timeOffset;
+             return "payload" in Lb && "timeOffset" in Lb.payload && (Qb = Lb.payload.timeOffset), {
+               ...bb,
+               timeOffset: Qb,
+               baselineTime: bb.events[0].timestamp + Qb
+             }
+           })),
+           play(bb) {
+             var Lb;
+             const {
+ ... (77 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L967-L969` → after: `L9818-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9818-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9818-L9820) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L967-L969)

```diff
-     function Bc(FF) {
-       const cF = FF.index(3);
-       return 0 === cF ? null : 1 === cF ? FF.str() : PF(FF)
+     function Zr(bb, Lb) {
+       let Qb = Ur.get(bb);
+       return Qb || (Qb = new Map, Ur.set(bb, Qb)), Qb.has(Lb) || Qb.set(Lb, []), Qb.get(Lb)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L972-L976` → after: `L9823-L9872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9823-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9823-L9872) · [Before (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L972-L976)

```diff
-     function Jc(FF) {
-       return {
-         lI: FF.str(),
-         HI: FF.str(),
-         OI: FF.str()
+     function nr(bb, Lb, Qb) {
+       return async Yb => {
+         if (Yb && "object" === typeof Yb && "rr_type" in Yb) {
+           if (Qb && (Qb.isUnchanged = !1), "ImageBitmap" === Yb.rr_type && "args" in Yb) {
+             const Vb = await nr(bb, Lb, Qb)(Yb.args);
+             return await createImageBitmap.apply(null, Vb)
+           }
+           if ("index" in Yb) {
+             if (Qb || null === Lb) return Yb;
+             const {
+               rr_type: bb,
+               index: Vb
+             } = Yb;
+             return Zr(Lb, bb)[Vb]
+           }
+           if ("args" in Yb) {
+ ... (34 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L979-L985` → after: `L9875-L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9875-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9875-L9906) · [Before (L979-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L979-L985)

```diff
- 
-     function Sc(FF) {
-       return {
-         Sc: FF.str(),
-         Vc: TF(FF),
-         tc: TF(FF),
-         Rc: mF(FF)
+     const vr = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
+     async function Rr(bb) {
+       let {
+         mutation: Lb,
+         target: Qb,
+         type: Yb,
+         imageMap: Vb,
+         errorHandler: Hb
+       } = bb;
+       try {
+         const bb = function(bb, Lb) {
+           try {
+             return Lb === oS.WebGL ? bb.getContext("webgl") || bb.getContext("experimental-webgl") : bb.getContext("webgl2")
+           } catch (Qb) {
+             return null
+           }
+ ... (16 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L988-L998` → after: `L9909-L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9909-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9909-L9963) · [Before (L988-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L988-L998)

```diff
- 
-     function Vc(FF) {
-       return FF.pG(Sc)
-     }
- 
-     function tc(FF) {
-       return {
-         fK: FF.str(),
-         x: FF.long(),
-         y: FF.long(),
-         z: FF.long()
+     async function dr(bb) {
+       let {
+         event: Lb,
+         mutation: Qb,
+         target: Yb,
+         imageMap: Vb,
+         canvasEventMap: Hb,
+         errorHandler: Sb
+       } = bb;
+       try {
+         const bb = Hb.get(Lb) || Qb,
+           rb = "commands" in bb ? bb.commands : [bb];
+         if ([oS.WebGL, oS.WebGL2].includes(Qb.type)) {
+           for (let bb = 0; bb < rb.length; bb++) {
+             const Lb = rb[bb];
+             await Rr({
+ ... (39 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1001-L1007` → after: `L9966-L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9966-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L9966-L10032) · [Before (L1001-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1001-L1007)

```diff
- 
-     function Rc(FF) {
-       return FF.pG(tc)
-     }
- 
-     function pc(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
+     class bf {
+       constructor(bb) {
+         Hb(this, "mediaMap", new Map), Hb(this, "warn"), Hb(this, "service"), Hb(this, "speedService"), Hb(this, "emitter"), Hb(this, "getCurrentTime"), Hb(this, "metadataCallbackMap", new Map), this.warn = bb.warn, this.service = bb.service, this.speedService = bb.speedService,  … [truncated]
+           this.syncAllMediaElements()
+         }))
+       }
+       syncAllMediaElements() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           pause: !1
+         };
+         this.mediaMap.forEach(((Lb, Qb) => {
+           this.syncTargetWithState(Qb), bb.pause && Qb.pause()
+         }))
+       }
+       start() {
+         this.syncAllMediaElements()
+ ... (51 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1009-L1011` → after: `L10034-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10034-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10034-L10040) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1009-L1011)

```diff
-           jK: FF.float(),
-           NK: FF.long(),
-           wK: FF.long()
+           isPlaying: Hb === jS.Play || Hb !== jS.Pause && ((null == Vb ? void 0 : Vb.isPlaying) || null !== Lb.getAttribute("autoplay")),
+           currentTimeAtLastInteraction: rb ?? (null == Vb ? void 0 : Vb.currentTimeAtLastInteraction) ?? 0,
+           lastInteractionTimeOffset: Qb,
+           playbackRate: Sb ?? (null == Vb ? void 0 : Vb.playbackRate) ?? 1,
+           volume: mb ?? (null == Vb ? void 0 : Vb.volume) ?? 1,
+           muted: fb ?? (null == Vb ? void 0 : Vb.muted) ?? null === Lb.getAttribute("muted"),
+           loop: Ab ?? (null == Vb ? void 0 : Vb.loop) ?? null === Lb.getAttribute("loop")
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1027-L1038` → after: `L10043-L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10043-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10043-L10060) · [Before (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1027-L1038)

```diff
-     }
- 
-     function Mc(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
-         return FF.pG(fc)
-       }(FF)
-     }
- 
-     function ec(FF) {
-       return {
-         TK: FF.str(),
-         dK: Mc(FF)
+       syncTargetWithState(bb) {
+         const Lb = this.mediaMap.get(bb);
+         if (!Lb) return;
+         const {
+           muted: Qb,
+           loop: Yb,
+           volume: Vb,
+           isPlaying: Hb
+         } = Lb, Sb = this.service.state.matches("paused"), rb = Lb.playbackRate * this.speedService.state.context.timer.speed;
+         try {
+           this.seekTo({
+             time: this.getCurrentTime(),
+             target: bb,
+             mediaState: Lb
+           }), bb.volume !== Vb && (bb.volume = Vb), bb.muted = Qb, bb.loop = Yb, bb.playbackRate !== rb && (bb.playbackRate = rb), Hb && !Sb ? bb.play() : bb.pause()
+         } catch (fb) {
+ ... (2 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1040-L1045` → after: `L10062-L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10062-L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10062-L10088) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1040-L1045)

```diff
-     }
- 
-     function Dc(FF) {
-       return {
-         blockName: FF.str(),
-         frequency: FF.float()
+       addMediaElements(bb, Lb, Qb) {
+         if (!["AUDIO", "VIDEO"].includes(bb.nodeName)) return;
+         const Yb = bb,
+           Vb = Qb.getMeta(Yb);
+         if (!Vb || !("attributes" in Vb)) return;
+         const Hb = this.service.state.matches("paused"),
+           Sb = Vb.attributes;
+         let rb = !1;
+         rb = Sb.rr_mediaState ? "played" === Sb.rr_mediaState : null !== Yb.getAttribute("autoplay"), rb && Hb && Yb.pause();
+         let fb = 1;
+         "number" === typeof Sb.rr_mediaPlaybackRate && (fb = Sb.rr_mediaPlaybackRate);
+         let mb = !1;
+         mb = "boolean" === typeof Sb.rr_mediaMuted ? Sb.rr_mediaMuted : null !== Yb.getAttribute("muted");
+         let Ab = !1;
+         Ab = "boolean" === typeof Sb.rr_mediaLoop ? Sb.rr_mediaLoop : null !== Yb.getAttribute("loop");
+         let Fb = 1;
+ ... (11 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1047-L1058` → after: `L10090-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10090-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10090-L10100) · [Before (L1047-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1047-L1058)

```diff
-     }
- 
-     function Lc(FF) {
-       return FF.pG(Dc)
-     }
- 
-     function Cc(FF) {
-       return {
-         WK: FF.str(),
-         vK: FF.str(),
-         frequency: FF.float(),
-         Fs: Lc(FF)
+       mediaMutation(bb) {
+         let {
+           target: Lb,
+           timeOffset: Qb,
+           mutation: Yb
+         } = bb;
+         this.mediaMap.set(Lb, this.getMediaStateFromMutation({
+           target: Lb,
+           timeOffset: Qb,
+           mutation: Yb
+         })), this.syncTargetWithState(Lb)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1060-L1073` → after: `L10102-L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10102-L10103) · [Before (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1060-L1073)

```diff
-     }
- 
-     function xc(FF) {
-       return FF.pG(Cc)
-     }
- 
-     function ac(FF) {
-       return {
-         blockName: FF.str(),
-         radius: FF.long(),
-         ss: FF.long(),
-         LK: FF.long(),
-         CK: FF.long(),
-         bs: FF.float()
+       isSupportedMediaElement(bb) {
+         return ["AUDIO", "VIDEO"].includes(bb.nodeName)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1075-L1089` → after: `L10105-L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10105-L10106) · [Before (L1075-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1075-L1089)

```diff
-     }
- 
-     function qc(FF) {
-       return FF.pG(ac)
-     }
- 
-     function Pc(FF) {
-       return {
-         LK: FF.long(),
-         CK: FF.long(),
-         xK: FF.long(),
-         aK: FF.bool(),
-         qK: ec(FF),
-         EK: xc(FF),
-         Is: qc(FF)
+       reset() {
+         this.mediaMap.clear()
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1093-L1094` → after: `L10110-L10118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10110-L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10110-L10118) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1093-L1094)

```diff
-     function Tc(FF) {
-       return FF.pG(Pc)
+     function Lf(bb, Lb) {
+       if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
+       const Qb = bb,
+         Yb = Qb.open,
+         Vb = Yb && Qb.matches("dialog:modal"),
+         Hb = Qb.getAttribute("rr_open_mode"),
+         Sb = "string" === typeof(null == Lb ? void 0 : Lb.attributes.open) || "string" === typeof Qb.getAttribute("open"),
+         rb = "modal" === Hb;
+       Yb && !(Vb && "non-modal" === Hb || !Vb && rb) || (Qb.isConnected ? (Yb && Qb.close(), Sb && (rb ? Qb.showModal() : Qb.show())) : console.warn("dialog is not attached to the dom", Qb))
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1097-L1103` → after: `L10121-L10124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10121-L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10121-L10124) · [Before (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1097-L1103)

```diff
-     function dc(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
-         return {
-           name: FF.str(),
-           ks: TF(FF)
-         }
-       }(FF)
+     function Qf(bb, Lb) {
+       if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
+       const Qb = bb;
+       Qb.isConnected ? null === Lb.attributes.open && (Qb.removeAttribute("open"), Qb.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Qb)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1105-L1107` → after: `L10126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10126) · [Before (L1105-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1105-L1107)

```diff
- 
-     function Xc(FF) {
-       return 0 === FF.index(2) ? null : function(FF) {
+     const Yf = function(bb) {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1109-L1110` → after: `L10128-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10128-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10128-L10144) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1109-L1110)

```diff
-           terrain: dc(FF),
-           Qs: qc(FF)
+           all: bb = bb || new Map,
+           on: function(Lb, Qb) {
+             var Yb = bb.get(Lb);
+             Yb ? Yb.push(Qb) : bb.set(Lb, [Qb])
+           },
+           off: function(Lb, Qb) {
+             var Yb = bb.get(Lb);
+             Yb && (Qb ? Yb.splice(Yb.indexOf(Qb) >>> 0, 1) : bb.set(Lb, []))
+           },
+           emit: function(Lb, Qb) {
+             var Yb = bb.get(Lb);
+             Yb && Yb.slice().map((function(bb) {
+               bb(Qb)
+             })), (Yb = bb.get("*")) && Yb.slice().map((function(bb) {
+               bb(Lb, Qb)
+             }))
+ ... (1 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1112-L1113` → after: `L10146-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10146-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10146-L10153) · [Before (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1112-L1113)

```diff
-       }(FF)
-     }
+       },
+       Vf = "[replayer]",
+       Hf = {
+         duration: 500,
+         lineCap: "round",
+         lineWidth: 3,
+         strokeStyle: "red"
+       };
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1116` → after: `L10156-L10434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10156-L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10156-L10434) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1116)

```diff
-       return 0 === FF.index(2) ? null : function(FF) {
+       return bb.type == eS.IncrementalSnapshot && (bb.data.source == KS.TouchMove || bb.data.source == KS.MouseInteraction && bb.data.type == pS.TouchStart)
+     }
+     class rf {
+       constructor(bb, Lb) {
+         var Qb = this;
+         if (Hb(this, "wrapper"), Hb(this, "iframe"), Hb(this, "UNSAFE_replayCanvas", !1), Hb(this, "service"), Hb(this, "speedService"), Hb(this, "config"), Hb(this, "usingVirtualDom", !1), Hb(this, "virtualDom", new xH), Hb(this, "mouse"), Hb(this, "mouseTail", null), Hb(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const Lb of [this.mouseTail, this.iframe]) Lb && (Lb.setAttribute("width", String(bb.width)), Lb.setAttribute("height", String(bb.height)))
+           })), Hb(this, "applyEventsSynchronously", (bb => {
+             for (const Lb of bb) {
+               switch (Lb.type) {
+                 case eS.DomContentLoaded:
+                 case eS.Load:
+                   continue;
+                 case eS.FullSnapshot:
+                 case eS.Meta:
+ ... (263 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1118-L1119` → after: `L10436-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10436-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10436-L10642) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1118-L1119)

```diff
-           layers: Tc(FF),
-           os: Xc(FF)
+           startTime: bb.timestamp,
+           endTime: Lb.timestamp,
+           totalTime: Lb.timestamp - bb.timestamp
+         }
+       }
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       }
+       getTimeOffset() {
+         const {
+           baselineTime: bb,
+           events: Lb
+         } = this.service.state.context;
+         return bb - Lb[0].timestamp
+       }
+       getMirror() {
+ ... (191 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1121` → after: `L10644-L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L10644-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/334.js#L10644-L11241) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/334.js#L1121)

```diff
-       }(FF)
+       }
+       async preloadAllImages() {
+         const bb = [];
+         for (const Lb of this.service.state.context.events)
+           if (Lb.type === eS.IncrementalSnapshot && Lb.data.source === KS.CanvasMutation) {
+             bb.push(this.deserializeAndPreloadCanvasEvents(Lb.data, Lb));
+             ("commands" in Lb.data ? Lb.data.commands : [Lb.data]).forEach((bb => {
+               this.preloadImages(bb, Lb)
+             }))
+           } return Promise.all(bb)
+       }
+       preloadImages(bb, Lb) {
+         if ("drawImage" === bb.property && "string" === typeof bb.args[0] && !this.imageMap.has(Lb)) {
+           const bb = document.createElement("canvas"),
+             Lb = bb.getContext("2d"),
+             Qb = null == Lb ? void 0 : Lb.createImageData(bb.width, bb.height);
+ ... (582 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L9)

```diff
-   44292: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       AchievementsMenuBody: () => xF,
-       AchievementsTabLabel: () => fF,
-       AchievementsTabShown: () => LF,
-       default: () => eF
+   44689: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => wb,
+       installListedShaderPack: () => Fb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11-L157` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/335.js#L9-L16) · [Before (L11-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/335.js#L11-L157)

```diff
-     IF(39227);
-     var KF = IF(83),
-       sF = IF(440),
-       AF = IF(26),
-       uF = IF(1393),
-       iF = IF(1745),
-       bF = IF(44299),
-       oF = IF(44323),
-       rF = IF(44331),
-       GF = IF(44345),
-       kF = IF(44396),
-       QF = IF(1756),
-       YF = IF(1316);
-     const zF = 6e4;
-     let BF = null;
- 
- ... (131 more removed lines; see GitHub link above)
+     var Yb = Qb(8572),
+       Vb = Qb(4877),
+       Hb = Qb(1484),
+       Sb = Qb(8637),
+       rb = Qb(4869),
+       fb = Qb(4862),
+       mb = Qb(8682),
+       Ab = Qb(8671);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L159-L177` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/335.js#L18-L21) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/335.js#L159-L177)

```diff
-       if (!bF.achievementClientState.setShowcase(FF)) throw new Error("The showcase request wasn't sent")
-     }
- 
-     function xF(FF) {
-       let {
-         snapshot: cF,
-         canChange: IF,
-         saveShowcase: KF = (IF ? CF : null),
-         claims: sF = (IF ? MF : null),
-         friends: AF,
-         openOnKey: iF = null
-       } = FF;
-       const {
-         t: bF
-       } = (0, uF.F)(), QF = {
-         claims: sF,
- ... (3 more removed lines; see GitHub link above)
+       const Lb = await (0, Sb.loadPageShaderPackCompiler)();
+       if (null === Lb) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L179-L221` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/335.js#L23-L26) · [Before (L179-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/335.js#L179-L221)

```diff
-       return (0, RF.jsx)("div", {
-         className: "AchievementsMenu",
-         children: (0, RF.jsxs)("div", {
-           className: "AchievementsMenuInner",
-           children: [(0, RF.jsxs)("div", {
-             className: "AchievementsMenuHeader",
-             children: [(0, RF.jsx)(kF.d, {
-               level: cF.level,
-               wide: !0
-             }), sF && (0, RF.jsx)(GF.c, {
-               snapshot: cF,
-               claims: sF,
-               className: "AchievementsMenuClaimAll",
-               failedClassName: "AchievementsMenuNotice"
-             }), !cF.hasRecord && (0, RF.jsx)("span", {
-               className: "AchievementsMenuNotice",
- ... (27 more removed lines; see GitHub link above)
+       const Qb = await wb(bb, Lb);
+       return "failed" === Qb.kind ? Qb : await (0, mb.saveShaderPack)(Qb.stored, Lb) ? ((0, fb.f)(), Qb) : {
+         kind: "failed",
+         reason: "save"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L224-L230` → after: `L29-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/335.js#L29-L83) · [Before (L224-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/335.js#L224-L230)

```diff
- 
-     function uF() {
-       return sF && performance.now() - sF.atMs < KF ? sF.key : null
-     }
- 
-     function iF() {
-       sF = null
+     async function wb(bb, Lb) {
+       const Qb = await async function(bb) {
+         let {
+           packId: Lb,
+           sourceHash: Qb
+         } = bb;
+         try {
+           const bb = await fetch(`${Hb.clientSideServerUrls.s3Url}/${(0,Yb.U)(Lb,Qb)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!bb.ok) return console.error(`Failed to download shader pack ${Lb} (${bb.status})`), null;
+           const Vb = await bb.json();
+           return "object" !== typeof Vb || null === Vb ? (console.error(`Shader pack ${Lb}'s source isn't an object`), null) : Vb
+         } catch (Vb) {
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/336.js#L5-L24) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L8)

```diff
-   44303: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => AF,
-       d: () => uF,
-       g: () => sF
+   44693: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       FirebaseError: () => Yb.b,
+       SDK_VERSION: () => Yb.d,
+       _DEFAULT_ENTRY_NAME: () => Yb.f,
+       Hrb: () => Yb.i,
+       _addOrOverwriteComponent: () => Yb.k,
+       _apps: () => Yb.l,
+       _clearComponents: () => Yb.o,
+       _components: () => Yb.s,
+       _getProvider: () => Yb.w,
+       _registerComponent: () => Yb.A,
+       _removeServiceInstance: () => Yb.D,
+       deleteApp: () => Yb.F,
+       getApp: () => Yb.J,
+       getApps: () => Yb.I,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L10-L790` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/336.js#L26-L27) · [Before (L10-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/336.js#L10-L790)

```diff
-     var KF = IF(39293);
- 
-     function sF(FF) {
-       const cF = new Map;
-       for (const KF of FF) {
-         var IF;
-         if (KF) cF.set(KF.currency, (null !== (IF = cF.get(KF.currency)) && void 0 !== IF ? IF : 0) + KF.amount)
-       }
-       return [...cF].map((FF => {
-         let [cF, IF] = FF;
-         return {
-           currency: cF,
-           amount: IF
-         }
-       }))
-     }
- ... (765 more removed lines; see GitHub link above)
+     var Yb = Qb(44695);
+     (0, Yb.U)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L4)

```diff
-   44331: (FF, cF, IF) => {
+   44707: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L7-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L7-L30) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L6)

```diff
-       d: () => Sc
+       $: () => ib,
+       B: () => Fb,
+       D: () => Ab,
+       F: () => wb,
+       H: () => Cb,
+       L: () => Gb,
+       P: () => kb,
+       T: () => gb,
+       X: () => ab,
+       Y: () => lb,
+       Z: () => Tb,
+       bb: () => pb,
+       cb: () => Kb,
+       db: () => Nb,
+       e: () => Xb,
+       h: () => zb,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L46` → after: `L32-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L32-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L32-L48) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L46)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF),
-       uF = IF(39266),
-       iF = IF(1393),
-       bF = IF(1625),
-       oF = IF(5901),
-       rF = IF(44334),
-       GF = IF(39237),
-       kF = IF(39262),
-       QF = IF(1490);
- 
-     function YF(FF) {
-       let {
-         badge: cF,
-         rarities: IF,
- ... (23 more removed lines; see GitHub link above)
+     const Yb = function(bb) {
+         const Lb = [];
+         let Qb = 0;
+         for (let Yb = 0; Yb < bb.length; Yb++) {
+           let Vb = bb.charCodeAt(Yb);
+           Vb < 128 ? Lb[Qb++] = Vb : Vb < 2048 ? (Lb[Qb++] = Vb >> 6 | 192, Lb[Qb++] = 63 & Vb | 128) : 55296 === (64512 & Vb) && Yb + 1 < bb.length && 56320 === (64512 & bb.charCodeAt(Yb + 1)) ? (Vb = 65536 + ((1023 & Vb) << 10) + (1023 & bb.charCodeAt(++Yb)), Lb[Qb++] = Vb >> 1 … [truncated]
+         }
+         return Lb
+       },
+       Vb = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L48-L76` → after: `L50-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L50-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L50-L195) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L48-L76)

```diff
-         children: [(0, QF.jsxs)("span", {
-           className: "AchievementCabinetBadgeTile",
-           children: [(0, QF.jsx)(GF.d, {
-             scope: BF.scope,
-             id: BF.id,
-             locked: null === BF.unlockedAt,
-             hidden: BF.hidden,
-             lockBadge: !1
-           }), VF && (0, QF.jsx)("span", {
-             className: AF()("AchievementCabinetBadgeClaim", {
-               Here: VF.here
-             })
-           }), bF && (0, QF.jsx)("span", {
-             className: "AchievementCabinetBadgeEndsIn",
-             children: (0, kF.z)(YF, zF.code, bF)
-           }), JF && (0, QF.jsx)("span", {
- ... (13 more removed lines; see GitHub link above)
+         get ENCODED_VALS_WEBSAFE() {
+           return this.ENCODED_VALS_BASE + "-_."
+         },
+         HAS_NATIVE_SUPPORT: "function" === typeof atob,
+         encodeByteArray(bb, Lb) {
+           if (!Array.isArray(bb)) throw Error("encodeByteArray takes an array as a parameter");
+           this.init_();
+           const Qb = Lb ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
+             Yb = [];
+           for (let Vb = 0; Vb < bb.length; Vb += 3) {
+             const Lb = bb[Vb],
+               Hb = Vb + 1 < bb.length,
+               Sb = Hb ? bb[Vb + 1] : 0,
+               rb = Vb + 2 < bb.length,
+               fb = rb ? bb[Vb + 2] : 0,
+               mb = Lb >> 2,
+ ... (130 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L88-L108` → after: `L198-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L198-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L198-L243) · [Before (L88-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L88-L108)

```diff
-     function MF(FF) {
-       let {
-         friends: cF,
-         achievementKey: IF,
-         companion: KF
-       } = FF;
-       const {
-         t: sF,
-         selectedLanguage: AF
-       } = (0, iF.F)(), uF = function(FF, cF, IF) {
-         const KF = (0, tF.d)(FF.achHeld, cF);
-         if (!KF) return null;
-         const sF = KF.achNamed.map((cF => FF.achFriends[cF]));
-         null !== KF.achWith && (sF.push(FF.achFriends[KF.achWith]), sF.sort(((FF, cF) => FF.achName.localeCompare(cF.achName))));
-         const AF = FF => null !== IF && FF.achName.toLowerCase() === IF.toLowerCase(),
-           uF = sF.some(AF),
- ... (5 more removed lines; see GitHub link above)
+     function Gb() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     }
+ 
+     function Tb() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Gb())
+     }
+ 
+     function kb() {
+       const bb = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof bb && void 0 !== bb.id
+     }
+ 
+     function ib() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L110-L130` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L245) · [Before (L110-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L110-L130)

```diff
-       }(cF, IF, KF);
-       if (!uF) return null;
-       const oF = uF.count - uF.named.length;
-       return (0, QF.jsxs)("div", {
-         className: "AchievementFriendsLine",
-         children: [(0, QF.jsxs)("span", {
-           className: "AchievementFriendsLineCount",
-           children: [(0, QF.jsx)(bF.b, {
-             name: "user-group"
-           }), eF(sF, uF.count.toLocaleString(AF.code), 1 === uF.count, uF.others)]
-         }), uF.named.length > 0 && (0, QF.jsxs)("span", {
-           className: "AchievementFriendsLineNames",
-           children: [uF.named.map((FF => (0, QF.jsx)(DF, {
-             friend: FF
-           }, FF.achName))), oF > 0 && (0, QF.jsx)("span", {
-             children: sF("achievements:friendsMore", {
- ... (5 more removed lines; see GitHub link above)
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L133-L138` → after: `L248-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L248-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L248-L272) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L133-L138)

```diff
-     function eF(FF, cF, IF, KF) {
-       return KF ? IF ? FF("achievements:otherFriendsHaveOne") : FF("achievements:otherFriendsHaveMany", {
-         count: cF
-       }) : IF ? FF("achievements:friendsHaveOne") : FF("achievements:friendsHaveMany", {
-         count: cF
-       })
+     function sb() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
+     }
+     class xb extends Error {
+       constructor(bb, Lb, Qb) {
+         super(Lb), this.code = bb, this.customData = Qb, this.name = "FirebaseError", Object.setPrototypeOf(this, xb.prototype), Error.captureStackTrace && Error.captureStackTrace(this, zb.prototype.create)
+       }
+     }
+     class zb {
+       constructor(bb, Lb, Qb) {
+         this.service = bb, this.serviceName = Lb, this.errors = Qb
+       }
+       create(bb) {
+         const Lb = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           Qb = `${this.service}/${bb}`,
+           Yb = this.errors[bb],
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L142-L163` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L277-L279) · [Before (L142-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L142-L163)

```diff
-       let {
-         friend: cF
-       } = FF;
-       const IF = (0, KF.useRef)(null);
-       return (0, KF.useEffect)((() => () => {
-         fF.c.release(IF)
-       }), []), (0, QF.jsx)("button", {
-         ref: IF,
-         type: "button",
-         className: "AchievementFriendName",
-         [fF.g]: !0,
-         onClick: () => {
-           const FF = (0, pF.b)(cF.achName);
-           fF.c.toggle(IF, {
-             playerSocialPreview: null !== FF && void 0 !== FF ? FF : LF(cF),
-             isFriend: !0,
- ... (6 more removed lines; see GitHub link above)
+       for (const Lb in bb)
+         if (Object.prototype.hasOwnProperty.call(bb, Lb)) return !1;
+       return !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L166-L176` → after: `L282-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L282-L292) · [Before (L166-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L166-L176)

```diff
-     function LF(FF) {
-       return {
-         isError: !1,
-         name: FF.achName,
-         urlId: FF.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: VF.e,
-         location: {
-           status: "offline"
-         }
+     function Jb(bb, Lb) {
+       if (bb === Lb) return !0;
+       const Qb = Object.keys(bb),
+         Yb = Object.keys(Lb);
+       for (const Vb of Qb) {
+         if (!Yb.includes(Vb)) return !1;
+         const Qb = bb[Vb],
+           Hb = Lb[Vb];
+         if (eb(Qb) && eb(Hb)) {
+           if (!Jb(Qb, Hb)) return !1
+         } else if (Qb !== Hb) return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L186-L296` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L300) · [Before (L186-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L186-L296)

```diff
-       let {
-         badge: cF,
-         snapshot: IF,
-         context: sF,
-         shownKey: uF,
-         onShowTier: YF,
-         onClose: BF,
-         nowMs: VF
-       } = FF;
-       const {
-         t: tF,
-         selectedLanguage: RF
-       } = (0, iF.F)(), pF = (0, rF.C)(cF, uF), fF = (0, rF.y)(cF, pF), eF = null === pF.unlockedAt, DF = (0, kF.g)(tF, pF), LF = sF.rarities.get(pF.key), xF = eF || pF.toClaim ? (0, kF.H)(tF, RF.code, pF.xp) : null, aF = (0, CF.k)(tF, RF.code, pF, VF), TF = (0, KF.useRef)(null),  … [truncated]
-         after: HF
-       } = (0, oF.f)(TF, "y", pF.key);
-       return (0, KF.useEffect)((() => {
- ... (95 more removed lines; see GitHub link above)
+       return null !== bb && "object" === typeof bb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L300-L318` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L304-L308) · [Before (L300-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L300-L318)

```diff
-       let {
-         view: cF
-       } = FF;
-       const {
-         t: IF,
-         selectedLanguage: KF
-       } = (0, iF.F)();
-       return null !== cF.unlockedAt ? (0, QF.jsx)("span", {
-         className: "AchievementCabinetDetailDate",
-         children: cF.undated ? IF("achievements:earned") : IF("achievements:unlockedOn", {
-           date: (0, kF.c)(KF.code, cF.unlockedAt)
-         })
-       }) : cF.hidden ? (0, QF.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: IF("achievements:secretProgress")
-       }) : cF.progress && (0, QF.jsx)(aF.b, {
- ... (3 more removed lines; see GitHub link above)
+       const Lb = [];
+       for (const [Qb, Yb] of Object.entries(bb)) Array.isArray(Yb) ? Yb.forEach((bb => {
+         Lb.push(encodeURIComponent(Qb) + "=" + encodeURIComponent(bb))
+       })) : Lb.push(encodeURIComponent(Qb) + "=" + encodeURIComponent(Yb));
+       return Lb.length ? "&" + Lb.join("&") : ""
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L322-L374` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L312-L318) · [Before (L322-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L322-L374)

```diff
-       let {
-         view: cF,
-         next: IF,
-         onPick: KF
-       } = FF;
-       const {
-         t: sF,
-         selectedLanguage: uF
-       } = (0, iF.F)(), bF = null === cF.unlockedAt, oF = bF ? (0, kF.H)(sF, uF.code, cF.xp) : cF.undated ? sF("achievements:earned") : (0, kF.c)(uF.code, cF.unlockedAt);
-       return (0, QF.jsxs)("button", {
-         type: "button",
-         className: AF()("AchievementCabinetTier", (0, SF.g)(cF.difficulty), {
-           Locked: bF,
-           Next: IF
-         }),
-         onClick: KF,
- ... (37 more removed lines; see GitHub link above)
+       const Lb = {};
+       return bb.replace(/^\?/, "").split("&").forEach((bb => {
+         if (bb) {
+           const [Qb, Yb] = bb.split("=");
+           Lb[decodeURIComponent(Qb)] = decodeURIComponent(Yb)
+         }
+       })), Lb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L378-L410` → after: `L322-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L322-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L322-L395) · [Before (L378-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L378-L410)

```diff
-       let {
-         badge: cF,
-         snapshot: IF,
-         save: sF
-       } = FF;
-       const {
-         t: AF
-       } = (0, iF.F)(), [oF, GF] = (0, KF.useState)(!1), kF = (0, xF.g)(), [YF, JF] = (0, KF.useState)(null), SF = FF => (0, rF.d)(cF, FF), VF = IF.showcase.some(SF), tF = !VF && IF.showcase.length >= uF.g;
-       return (0, QF.jsxs)(QF.Fragment, {
-         children: [(0, QF.jsx)(BF.h, {
-           tooltipInner: AF("achievements:showcaseFull"),
-           hideTooltip: !tF,
-           children: (0, QF.jsxs)(zF.T, {
-             className: "AchievementCabinetDetailAction",
-             active: VF,
-             disabled: tF || oF || kF,
- ... (17 more removed lines; see GitHub link above)
+       const Lb = bb.indexOf("?");
+       if (!Lb) return "";
+       const Qb = bb.indexOf("#", Lb);
+       return bb.substring(Lb, Qb > 0 ? Qb : void 0)
+     }
+ 
+     function ob(bb, Lb) {
+       const Qb = new jb(bb, Lb);
+       return Qb.subscribe.bind(Qb)
+     }
+     class jb {
+       constructor(bb, Lb) {
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Lb, this.task.then((() => {
+           bb(this)
+         })).catch((bb => {
+           this.error(bb)
+ ... (58 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L414-L461` → after: `L405-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L405-L408) · [Before (L414-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L414-L461)

```diff
-       let {
-         groups: cF,
-         rarities: IF,
-         picked: KF,
-         onPick: sF,
-         dragProps: AF
-       } = FF;
-       const {
-         t: uF,
-         selectedLanguage: bF
-       } = (0, iF.F)();
-       return (0, QF.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, QF.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, QF.jsx)("span", {
- ... (32 more removed lines; see GitHub link above)
+       let Lb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ob;
+       const Qb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eb) * Math.pow(Lb, bb),
+         Yb = Math.round(hb * Qb * (Math.random() - .5) * 2);
+       return Math.min(Bb, Qb + Yb)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L468-L528` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L412) · [Before (L468-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L468-L528)

```diff
-       let {
-         snapshot: cF,
-         sets: IF,
-         onPick: sF,
-         onCreatorGames: uF
-       } = FF;
-       const {
-         t: bF
-       } = (0, iF.F)(), rF = (0, UF.h)(cF), GF = (0, KF.useRef)(null), YF = `${IF.map((FF=>FF.scope)).join()}/${rF.length>0}`, {
-         before: zF,
-         after: BF
-       } = (0, oF.f)(GF, "x", YF), JF = (FF, cF) => {
-         const IF = GF.current,
-           KF = FF * IF.clientWidth * .75,
-           sF = (0, oF.e)(IF, "x", IF.scrollLeft + KF),
-           AF = FF < 0 ? IF.firstElementChild : IF.lastElementChild;
- ... (45 more removed lines; see GitHub link above)
+       return bb && bb._delegate ? bb._delegate : bb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L532-L550` → after: `L459-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L459-L469) · [Before (L532-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L532-L550)

```diff
-       let {
-         direction: cF,
-         onClick: IF
-       } = FF;
-       const {
-         t: KF
-       } = (0, iF.F)();
-       return (0, QF.jsx)("button", {
-         type: "button",
-         className: AF()("AchievementSetPickerArrow", cF < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": KF(cF < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: FF => {
-           IF(cF, FF.currentTarget)
-         },
-         children: (0, QF.jsx)(bF.b, {
- ... (3 more removed lines; see GitHub link above)
+       return bb !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (rb || (rb = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(bb) ? function() {
+         for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
+         return bb.apply(ib(this), Qb), kb(fb.get(this))
+       } : function() {
+         for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
+         return kb(bb.apply(ib(this), Qb))
+       } : function(Lb) {
+         for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
+         const Hb = bb.call(ib(this), Lb, ...Yb);
+         return Ab.set(Hb, Lb.sort ? Lb.sort() : [Lb]), kb(Hb)
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L554-L587` → after: `L473-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L473-L489) · [Before (L554-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L554-L587)

```diff
-       let {
-         name: cF,
-         count: IF,
-         toClaim: KF = 0,
-         mastered: sF,
-         onClick: uF
-       } = FF;
-       const {
-         t: bF,
-         selectedLanguage: oF
-       } = (0, iF.F)(), rF = bF("achievements:toClaim", {
-         count: KF.toLocaleString(oF.code)
-       });
-       return (0, QF.jsxs)("div", {
-         ...(0, zF.Y)({
-           focusOnClick: !1
- ... (18 more removed lines; see GitHub link above)
+       return "function" === typeof bb ? Gb(bb) : (bb instanceof IDBTransaction && function(bb) {
+         if (mb.has(bb)) return;
+         const Lb = new Promise(((Lb, Qb) => {
+           const Yb = () => {
+               bb.removeEventListener("complete", Vb), bb.removeEventListener("error", Hb), bb.removeEventListener("abort", Hb)
+             },
+             Vb = () => {
+               Lb(), Yb()
+             },
+             Hb = () => {
+               Qb(bb.error || new DOMException("AbortError", "AbortError")), Yb()
+             };
+           bb.addEventListener("complete", Vb), bb.addEventListener("error", Hb), bb.addEventListener("abort", Hb)
+         }));
+         mb.set(bb, Lb)
+       }(bb), Lb = bb, (Sb || (Sb = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((bb => Lb instanceof bb)) ? new Proxy(bb, Xb) : bb);
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L590-L592` → after: `L492-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L492-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L492-L512) · [Before (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L590-L592)

```diff
-     function ZF(FF, cF, IF) {
-       const KF = [...FF];
-       return IF < KF.length ? [KF[cF], KF[IF]] = [KF[IF], KF[cF]] : KF.push(...KF.splice(cF, 1)), KF
+     function kb(bb) {
+       if (bb instanceof IDBRequest) return function(bb) {
+         const Lb = new Promise(((Lb, Qb) => {
+           const Yb = () => {
+               bb.removeEventListener("success", Vb), bb.removeEventListener("error", Hb)
+             },
+             Vb = () => {
+               Lb(kb(bb.result)), Yb()
+             },
+             Hb = () => {
+               Qb(bb.error), Yb()
+             };
+           bb.addEventListener("success", Vb), bb.addEventListener("error", Hb)
+         }));
+         return Lb.then((Lb => {
+           Lb instanceof IDBCursor && fb.set(Lb, bb)
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L595-L609` → after: `L519-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L519-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L519-L553) · [Before (L595-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L595-L609)

```diff
-     function jF(FF, cF, IF) {
-       let KF;
-       if ("shelf" === cF.from) {
-         if (null === cF.badge.face.unlockedAt || "off" === IF) return null;
-         KF = function(FF, cF, IF) {
-           const KF = FF.findIndex((FF => (0, rF.d)(cF, FF))),
-             sF = [...FF];
-           return -1 !== KF ? (sF[KF] = cF.face.key, ZF(sF, KF, IF)) : (IF < sF.length ? sF[IF] = cF.face.key : sF.push(cF.face.key), sF)
-         }(FF, cF.badge, IF)
-       } else {
-         if (cF.index < 0 || cF.index >= FF.length) return null;
-         const {
-           index: sF
-         } = cF;
-         KF = "off" === IF ? FF.filter(((FF, cF) => cF !== sF)) : ZF(FF, sF, IF)
+     function sb(bb, Lb) {
+       if (!(bb instanceof IDBDatabase) || Lb in bb || "string" !== typeof Lb) return;
+       if (Nb.get(Lb)) return Nb.get(Lb);
+       const Qb = Lb.replace(/FromIndex$/, ""),
+         Yb = Lb !== Qb,
+         Vb = lb.includes(Qb);
+       if (!(Qb in (Yb ? IDBIndex : IDBObjectStore).prototype) || !Vb && !ab.includes(Qb)) return;
+       const Hb = async function(bb) {
+         const Lb = this.transaction(bb, Vb ? "readwrite" : "readonly");
+         let Hb = Lb.store;
+         for (var Sb = arguments.length, rb = new Array(Sb > 1 ? Sb - 1 : 0), fb = 1; fb < Sb; fb++) rb[fb - 1] = arguments[fb];
+         return Yb && (Hb = Hb.index(rb.shift())), (await Promise.all([Hb[Qb](...rb), Vb && Lb.done]))[0]
+       };
+       return Nb.set(Lb, Hb), Hb
+     }
+     Xb = (bb => ({
+ ... (19 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L613-L619` → after: `L556-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L556-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L556-L583) · [Before (L613-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L613-L619)

```diff
-     const NF = 400,
-       wF = 8,
-       EF = 24,
-       gF = 48,
-       WF = .84,
-       vF = 50,
-       Fc = "data-achievement-drop",
+     const zb = "@firebase/app",
+       Pb = "0.9.13",
+       gb = new Vb.f("@firebase/app"),
+       Jb = "@firebase/app-compat",
+       eb = "@firebase/analytics-compat",
+       Kb = "@firebase/analytics",
+       pb = "@firebase/app-check-compat",
+       Mb = "@firebase/app-check",
+       ob = "@firebase/auth",
+       jb = "@firebase/auth-compat",
+       Ib = "@firebase/database",
+       Eb = "@firebase/database-compat",
+       Ob = "@firebase/functions",
+       Bb = "@firebase/functions-compat",
+       hb = "@firebase/installations",
+       tb = "@firebase/installations-compat",
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L621` → after: `L585-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L585-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L585-L610) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L621)

```diff
-         phase: "idle"
+         [zb]: "fire-core",
+         [Jb]: "fire-core-compat",
+         [Kb]: "fire-analytics",
+         [eb]: "fire-analytics-compat",
+         [Mb]: "fire-app-check",
+         [pb]: "fire-app-check-compat",
+         [ob]: "fire-auth",
+         [jb]: "fire-auth-compat",
+         [Ib]: "fire-rtdb",
+         [Eb]: "fire-rtdb-compat",
+         [Ob]: "fire-fn",
+         [Bb]: "fire-fn-compat",
+         [hb]: "fire-iid",
+         [tb]: "fire-iid-compat",
+         [Cb]: "fire-fcm",
+         [qb]: "fire-fcm-compat",
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L623-L625` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L612-L613) · [Before (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L623-L625)

```diff
-       Ic = {
-         type: "none"
-       };
+       bL = new Map,
+       LL = new Map;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L628-L630` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L616-L619) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L628-L630)

```diff
-       return {
-         state: FF,
-         effect: cF
+       try {
+         bb.container.R_(Lb)
+       } catch (Qb) {
+         gb.debug(`Component ${Lb.name} failed to register with FirebaseApp ${bb.name}`, Qb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L634-L639` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L623-L624) · [Before (L634-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L634-L639)

```diff
-     function sc(FF) {
-       return Kc(cc, "dragging" === FF.phase ? {
-         type: "cancel"
-       } : "pending" === FF.phase ? {
-         type: "release"
-       } : Ic)
+     function YL(bb, Lb) {
+       bb.container.addOrOverwriteComponent(Lb)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L642-L643` → after: `L627-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L627-L632) · [Before (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L642-L643)

```diff
-     function Ac(FF, cF, IF) {
-       return Math.hypot(cF - FF.startX, IF - FF.startY) > wF
+     function VL(bb) {
+       const Lb = bb.name;
+       if (LL.has(Lb)) return gb.debug(`There were multiple attempts to register component ${Lb}.`), !1;
+       LL.set(Lb, bb);
+       for (const Qb of bL.values()) QL(Qb, bb);
+       return !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L646-L647` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L635-L639) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L646-L647)

```diff
-     function uc(FF) {
-       return String(FF)
+     function HL(bb, Lb) {
+       const Qb = bb.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return Qb && Qb.triggerHeartbeat(), bb.container.getProvider(Lb)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L654-L655` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L643-L644) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L654-L655)

```diff
-       var IF, KF, sF;
-       return "off" === (sF = null === (IF = document.elementFromPoint(FF, cF)) || void 0 === IF || null === (KF = IF.closest(`[${Fc}]`)) || void 0 === KF ? void 0 : KF.getAttribute(Fc)) || "row" === sF ? sF : null !== sF && void 0 !== sF && /^\d+$/.test(sF) ? Number(sF) : null
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rb;
+       HL(bb, Lb).clearInstance(Qb)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L658-L667` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L647-L648) · [Before (L658-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L658-L667)

```diff
-     function Gc(FF) {
-       const cF = new AbortController;
-       window.addEventListener("click", (IF => {
-         IF.target instanceof Node && FF.contains(IF.target) && (IF.preventDefault(), IF.stopPropagation()), cF.abort()
-       }), {
-         capture: !0,
-         signal: cF.signal
-       }), setTimeout((() => {
-         cF.abort()
-       }), bc)
+     function rL() {
+       LL.clear()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L670-L674` → after: `L700-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L700-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L700-L703) · [Before (L670-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L670-L674)

```diff
-     function kc(FF, cF, IF, KF, sF, AF, uF) {
-       let iF, bF = cc,
-         oF = 0,
-         rF = 0,
-         GF = null,
+     function wL(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qb = bb;
+       if ("object" !== typeof Lb) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L676-L685` → after: `L705-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L705-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L705-L714) · [Before (L676-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L676-L685)

```diff
-           x: FF.clientX,
-           y: FF.clientY
-         },
-         QF = !1,
-         YF = !1;
-       const zF = new AbortController,
-         BF = FF.target instanceof Node && FF.target !== cF ? FF.target : null;
-       null === BF || void 0 === BF || BF.addEventListener("touchmove", sF, {
-         passive: !1,
-         signal: zF.signal
+           name: Lb
+         }
+       }
+       const Vb = Object.assign({
+           name: Rb,
+           automaticDataCollectionEnabled: !1
+         }, Lb),
+         Sb = Vb.name;
+       if ("string" !== typeof Sb || !Sb) throw mL.create("bad-app-name", {
+         appName: String(Sb)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L687-L891` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L716-L721) · [Before (L687-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L687-L891)

```diff
-       const JF = () => {
-           if (null === GF) return null;
-           const FF = (cF = kF.x, IF = kF.y, KF = GF.height, {
-             x: cF,
-             y: IF - EF - KF / 2
-           });
-           var cF, IF, KF;
-           GF.moveTo(FF.x, FF.y);
-           const sF = rc(FF.x, FF.y);
-           return YF = "number" === typeof sF || "row" === sF, "row" === sF ? null : sF
-         },
-         SF = (FF, cF) => {
-           kF = {
-             x: FF,
-             y: cF
-           }, AF().over(IF, JF())
- ... (189 more removed lines; see GitHub link above)
+       if (Qb || (Qb = (0, Hb.B)()), !Qb) throw mL.create("no-options");
+       const rb = bL.get(Sb);
+       if (rb) {
+         if ((0, Hb.x)(Qb, rb.options) && (0, Hb.x)(Vb, rb.config)) return rb;
+         throw mL.create("duplicate-app", {
+           appName: Sb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L907-L1051` → after: `L749-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L749-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L749-L756) · [Before (L907-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L907-L1051)

```diff
-       const [sF, AF] = (0, KF.useState)(null), [uF, iF] = (0, KF.useState)(null), [bF, oF] = (0, KF.useState)((() => window.matchMedia("(pointer: fine)").matches)), rF = (0, KF.useRef)(void 0), GF = () => {
-         clearTimeout(rF.current), AF(null), iF(null)
-       }, kF = function(FF, cF) {
-         const IF = (0, KF.useRef)(cF);
-         IF.current = cF;
-         const sF = (0, KF.useRef)(null),
-           AF = (0, KF.useCallback)((() => {
-             var FF;
-             null === (FF = sF.current) || void 0 === FF || FF.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, KF.useEffect)((() => AF), [AF]);
-         const uF = (0, KF.useRef)({
-           swiped: !1,
-           lastScrollAt: -1 / 0
- ... (129 more removed lines; see GitHub link above)
+       var Vb;
+       let Hb = null !== (Vb = db[bb]) && void 0 !== Vb ? Vb : bb;
+       Qb && (Hb += `-${Qb}`);
+       const Sb = Hb.match(/\s|\//),
+         rb = Lb.match(/\s|\//);
+       if (Sb || rb) {
+         const bb = [`Unable to register library "${Hb}" with version "${Lb}":`];
+         return Sb && bb.push(`library name "${Hb}" contains illegal characters (whitespace or "/")`), Sb && rb && bb.push("and"), rb && bb.push(`version name "${Lb}" contains illegal characters (whitespace or "/")`), void gb.warn(bb.join(" "))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1059` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L765-L766) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1059)

```diff
-       return cF.offsetHeight + (parseFloat(getComputedStyle(FF).rowGap) || 0)
+       if (null !== bb && "function" !== typeof bb) throw mL.create("invalid-log-argument");
+       (0, Vb.i)(bb, Lb)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1063-L1305` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L770) · [Before (L1063-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1063-L1305)

```diff
-       let {
-         snapshot: cF,
-         context: IF,
-         openOnKey: sF = null
-       } = FF;
-       const {
-         t: zF,
-         selectedLanguage: BF
-       } = (0, iF.F)(), [JF, SF] = (0, KF.useState)(null), [VF, tF] = (0, KF.useState)(null), RF = (0, KF.useRef)(new Map), pF = (0, KF.useRef)(null), fF = (0, KF.useRef)(null), MF = (0, KF.useRef)(null), eF = (0, KF.useRef)(null), DF = (0, KF.useRef)(null), LF = (0, CF.s)(cF.show … [truncated]
-         const [IF, sF] = (0, KF.useState)(null), AF = cF && !1 !== IF, {
-           cabinet: uF,
-           column: iF,
-           showcase: bF,
-           shelves: oF
-         } = FF;
-         (0, KF.useLayoutEffect)((() => {
- ... (227 more removed lines; see GitHub link above)
+       (0, Vb.h)(bb)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1307-L1319` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L772-L773) · [Before (L1307-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1307-L1319)

```diff
-   },
-   44345: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => GF,
-       e: () => rF,
-       h: () => oF
-     });
-     var KF = IF(83),
-       sF = IF(1393),
-       AF = IF(1714),
-       uF = IF(44334),
-       iF = IF(39262),
-       bF = IF(1490);
+     const lL = "firebase-heartbeat-store";
+     let NL = null;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1321-L1331` → after: `L775-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L775-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L775-L811) · [Before (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1321-L1331)

```diff
-     function oF(FF) {
-       const [cF, IF] = (0, KF.useState)(null), [sF, AF] = (0, KF.useState)(null);
-       return {
-         claiming: cF === FF,
-         failed: sF === FF,
-         send: cF => {
-           IF(FF), AF(null), cF().catch((cF => {
-             console.warn("Couldn't claim achievements", cF), AF(FF)
-           })).finally((() => {
-             IF((cF => cF === FF ? null : cF))
-           }))
+     function sL() {
+       return NL || (NL = function(bb, Lb) {
+         let {
+           blocked: Qb,
+           upgrade: Yb,
+           blocking: Vb,
+           terminated: Hb
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Sb = indexedDB.open(bb, Lb),
+           rb = kb(Sb);
+         return Yb && Sb.addEventListener("upgradeneeded", (bb => {
+           Yb(kb(Sb.result), bb.oldVersion, bb.newVersion, kb(Sb.transaction), bb)
+         })), Qb && Sb.addEventListener("blocked", (bb => Qb(bb.oldVersion, bb.newVersion, bb))), rb.then((bb => {
+           Hb && bb.addEventListener("close", (() => Hb())), Vb && bb.addEventListener("versionchange", (bb => Vb(bb.oldVersion, bb.newVersion, bb)))
+         })).catch((() => {})), rb
+       }("firebase-heartbeat-database", 1, {
+ ... (21 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1337-L1365` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L817) · [Before (L1337-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1337-L1365)

```diff
-       let {
-         badge: cF,
-         claims: IF,
-         className: KF,
-         failedClassName: rF
-       } = FF;
-       const {
-         t: GF,
-         selectedLanguage: kF
-       } = (0, sF.F)(), QF = oF(cF.key), YF = (0, uF.n)(cF);
-       return YF ? YF.here ? (0, bF.jsxs)(bF.Fragment, {
-         children: [(0, bF.jsx)(AF.m, {
-           className: KF,
-           disabled: QF.claiming,
-           onClick: () => {
-             QF.send((() => IF.claim(YF.keys)))
- ... (13 more removed lines; see GitHub link above)
+       return `${bb.name}!${bb.options.appId}`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1367-L1397` → after: `L819-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L819-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L819-L872) · [Before (L1367-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1367-L1397)

```diff
- 
-     function GF(FF) {
-       let {
-         snapshot: cF,
-         claims: IF,
-         className: KF,
-         failedClassName: uF
-       } = FF;
-       const {
-         t: iF,
-         selectedLanguage: rF
-       } = (0, sF.F)(), GF = oF("all"), kF = cF.claimable.length;
-       return 0 === kF ? null : (0, bF.jsxs)(bF.Fragment, {
-         children: [(0, bF.jsx)(AF.m, {
-           className: KF,
-           disabled: GF.claiming,
- ... (15 more removed lines; see GitHub link above)
+     class PL {
+       constructor(bb) {
+         this.container = bb, this._heartbeatsCache = null;
+         const Lb = this.container.getProvider("app").getImmediate();
+         this.kT = new JL(Lb), this._heartbeatsCachePromise = this.kT.read().then((bb => (this._heartbeatsCache = bb, bb)))
+       }
+       async triggerHeartbeat() {
+         const bb = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           Lb = gL();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== Lb && !this._heartbeatsCache.heartbeats.some((bb => bb.date === Lb))) return this._heartbeatsCache.heartbeats.push({
+           date: Lb,
+           agent: bb
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((bb => {
+           const Lb = new Date(bb.date).valueOf();
+           return Date.now() - Lb <= 2592e6
+         })), this.kT.overwrite(this._heartbeatsCache)
+ ... (38 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1416-L1423` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L876) · [Before (L1416-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1416-L1423)

```diff
-       const {
-         t: FF
-       } = (0, AF.F)();
-       return (0, rF.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: FF("achievements:unverifiedHint"),
-         children: FF("achievements:unverified")
-       })
+       return (new Date).toISOString().substring(0, 10)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1425-L1479` → after: `L878-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L878-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L878-L927) · [Before (L1425-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1425-L1479)

```diff
- 
-     function kF(FF) {
-       let {
-         snapshot: cF
-       } = FF;
-       const {
-         t: IF,
-         selectedLanguage: KF
-       } = (0, AF.F)(), uF = KF.code, iF = (0, oF.h)(cF);
-       return (0, rF.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, rF.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === iF.length ? IF("achievements:creatorGamesEmpty") : IF("achievements:creatorGamesNotice")
-         }), iF.map((FF => (0, rF.jsxs)("section", {
-           className: sF()("AchievementCreatorGame", {
- ... (39 more removed lines; see GitHub link above)
+     class JL {
+       constructor(bb) {
+         this.app = bb, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, Hb.Y)() && (0, Hb.db)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(bb) {
+             try {
+               const Lb = await sL();
+               return await Lb.transaction(lL).objectStore(lL).get(zL(bb))
+             } catch (Lb) {
+               if (Lb instanceof Hb.i) gb.warn(Lb.message);
+               else {
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1483-L1519` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L931-L934) · [Before (L1483-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1483-L1519)

```diff
-       let {
-         view: cF
-       } = FF;
-       const {
-         t: IF,
-         selectedLanguage: KF
-       } = (0, AF.F)(), oF = null === cF.unlockedAt;
-       return (0, rF.jsxs)("div", {
-         className: sF()("AchievementRow", {
-           Locked: oF
-         }),
-         children: [(0, rF.jsx)(uF.d, {
-           className: "AchievementRowIcon",
-           scope: cF.scope,
-           id: cF.id,
-           locked: oF
- ... (21 more removed lines; see GitHub link above)
+       return (0, Hb.t)(JSON.stringify({
+         version: 2,
+         heartbeats: bb
+       })).length
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1522` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L939) · [Before (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1522)

```diff
-   44396: (FF, cF, IF) => {
+   44702: (bb, Lb, Qb) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1524` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L941-L942) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1524)

```diff
-       d: () => rF
+       e: () => rb,
+       f: () => Vb
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1526-L1580` → after: `L944-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L944-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L944-L960) · [Before (L1526-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1526-L1580)

```diff
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(39293),
-       uF = IF(1393),
-       iF = IF(1625),
-       bF = IF(39262),
-       oF = IF(1490);
- 
-     function rF(FF) {
-       let {
-         level: cF,
-         totalXp: IF,
-         wide: KF = !1
-       } = FF;
-       const {
-         t: rF,
- ... (39 more removed lines; see GitHub link above)
+     var Yb = Qb(44707);
+     class Vb {
+       constructor(bb, Lb, Qb) {
+         this.name = bb, this.instanceFactory = Lb, this.type = Qb, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(bb) {
+         return this.instantiationMode = bb, this
+       }
+       setMultipleInstances(bb) {
+         return this.multipleInstances = bb, this
+       }
+       setServiceProps(bb) {
+         return this.serviceProps = bb, this
+       }
+       setInstanceCreatedCallback(bb) {
+         return this.onInstanceCreated = bb, this
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1582-L1601` → after: `L962-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L962-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L962-L973) · [Before (L1582-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1582-L1601)

```diff
-   },
-   44405: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => bF
-     });
-     const KF = 64;
-     var sF = IF(1756),
-       AF = IF(1322),
-       uF = IF(5414),
-       iF = IF(39278);
-     async function bF(FF) {
-       const cF = await AF.userContextManager.getCurrentUserContext(),
-         IF = [];
-       try {
-         for (let AF = 0; AF < FF.length; AF += KF) {
-           const iF = {
- ... (4 more removed lines; see GitHub link above)
+     const Hb = "[DEFAULT]";
+     class Sb {
+       constructor(bb, Lb) {
+         this.name = bb, this.container = Lb, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       }
+       get(bb) {
+         const Lb = this.normalizeInstanceIdentifier(bb);
+         if (!this.instancesDeferred.has(Lb)) {
+           const bb = new Yb.e;
+           if (this.instancesDeferred.set(Lb, bb), this.isInitialized(Lb) || this.shouldAutoInitialize()) try {
+             const Qb = this.getOrInitializeService({
+               instanceIdentifier: Lb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1603-L1609` → after: `L975-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L975-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L975-L1018) · [Before (L1603-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1603-L1609)

```diff
-           if (IF.push(...bF.achClaimed), bF.achPass) {
-             const {
-               achPassSeasonId: FF,
-               achPassXp: IF,
-               achPassGainedXp: KF
-             } = bF.achPass;
-             uF.e.noteClaimedXp(cF, FF, IF, KF)
+             Qb && bb.resolve(Qb)
+           } catch (Qb) {}
+         }
+         return this.instancesDeferred.get(Lb).promise
+       }
+       getImmediate(bb) {
+         var Lb;
+         const Qb = this.normalizeInstanceIdentifier(null === bb || void 0 === bb ? void 0 : bb.identifier),
+           Yb = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.optional) && void 0 !== Lb && Lb;
+         if (!this.isInitialized(Qb) && !this.shouldAutoInitialize()) {
+           if (Yb) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: Qb
+ ... (28 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1615-L1641` → after: `L1022-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1022-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1022-L1063) · [Before (L1615-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1615-L1641)

```diff
-       return IF
-     }
-   },
-   44370: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => GF,
-       g: () => rF
-     });
-     var KF = IF(83),
-       sF = IF(1756),
-       AF = IF(1322),
-       uF = IF(39278);
-     let iF = 0;
-     const bF = new Set;
- 
-     function oF(FF) {
- ... (11 more removed lines; see GitHub link above)
+       clearInstance() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hb;
+         this.instancesDeferred.delete(bb), this.instancesOptions.delete(bb), this.instances.delete(bb)
+       }
+       async delete() {
+         const bb = Array.from(this.instances.values());
+         await Promise.all([...bb.filter((bb => "INTERNAL" in bb)).map((bb => bb.INTERNAL.delete())), ...bb.filter((bb => "_delete" in bb)).map((bb => bb._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hb;
+         return this.instances.has(bb)
+       }
+       getOptions() {
+ ... (26 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1659-L1670` → after: `L1067-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1067-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1067-L1084) · [Before (L1659-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1659-L1670)

```diff
-     }
-   },
-   44394: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF,
-       h: () => AF
-     });
-     var KF = IF(39251);
- 
-     function sF(FF, cF) {
-       let IF = 0;
-       for (const AF in FF.unlocks) {
+       invokeOnInitCallbacks(bb, Lb) {
+         const Qb = this.onInitCallbacks.get(Lb);
+         if (Qb)
+           for (const Vb of Qb) try {
+             Vb(bb, Lb)
+           } catch (Yb) {}
+       }
+       getOrInitializeService(bb) {
+         let {
+           instanceIdentifier: Lb,
+           options: Qb = {}
+         } = bb, Yb = this.instances.get(Lb);
+         if (!Yb && this.component && (Yb = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (Vb = Lb, Vb === Hb ? void 0 : Vb),
+             options: Qb
+           }), this.instances.set(Lb, Yb), this.instancesOptions.set(Lb, Qb), this.invokeOnInitCallbacks(Yb, Lb), this.component.onInstanceCreated)) try {
+ ... (2 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1672` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1086) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1672)

```diff
-         (null === (sF = (0, KF.l)(AF)) || void 0 === sF ? void 0 : sF.scope) === cF && IF++
+         return Yb || null
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1674-L1709` → after: `L1088-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1088-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1088-L1093) · [Before (L1674-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1674-L1709)

```diff
-       return IF
-     }
- 
-     function AF(FF) {
-       const {
-         creatorSet: cF
-       } = FF, IF = [];
-       if (cF) {
-         const {
-           scope: AF,
-           name: uF
-         } = cF.game, iF = cF.achievements.map((cF => {
-           const IF = (0, KF.d)(AF, cF.id),
-             sF = Object.hasOwn(FF.unlocks, IF) ? FF.unlocks[IF] : null,
-             uF = Object.hasOwn(FF.counters, IF) ? FF.counters[IF] : 0;
-           return {
- ... (20 more removed lines; see GitHub link above)
+       normalizeInstanceIdentifier() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hb;
+         return this.component ? this.component.multipleInstances ? bb : Hb : bb
+       }
+       shouldAutoInitialize() {
+         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1721-L1729` → after: `L1096-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1096-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1096-L1115) · [Before (L1721-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1721-L1729)

```diff
- 
-     function uF(FF, cF) {
-       const IF = (0, KF.l)(cF);
-       if (!IF || !(0, KF.h)(IF.scope)) return null;
-       const [sF] = AF(FF), uF = null !== sF && void 0 !== sF && sF.current && sF.scope === IF.scope ? sF.achievements.find((FF => FF.key === cF)) : void 0;
-       return uF ? {
-         ...uF,
-         gameName: sF.name
-       } : null
+     class rb {
+       constructor(bb) {
+         this.name = bb, this.providers = new Map
+       }
+       R_(bb) {
+         const Lb = this.getProvider(bb.name);
+         if (Lb.isComponentSet()) throw new Error(`Component ${bb.name} has already been registered with ${this.name}`);
+         Lb.setComponent(bb)
+       }
+       addOrOverwriteComponent(bb) {
+         this.getProvider(bb.name).isComponentSet() && this.providers.delete(bb.name), this.R_(bb)
+       }
+       getProvider(bb) {
+         if (this.providers.has(bb)) return this.providers.get(bb);
+         const Lb = new Sb(bb, this);
+         return this.providers.set(bb, Lb), Lb
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1732` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1118) · [Before (L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1732)

```diff
-   44400: (FF, cF, IF) => {
+   44713: (bb, Lb, Qb) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1734-L1736` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1120-L1123) · [Before (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1734-L1736)

```diff
-       e: () => oF,
-       i: () => rF,
-       k: () => GF
+       b: () => Vb,
+       f: () => mb,
+       h: () => Ab,
+       i: () => Fb
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1738-L1743` → after: `L1125-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1125-L1129) · [Before (L1738-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1738-L1743)

```diff
-     var KF = IF(83),
-       sF = IF(39247),
-       AF = IF(44305),
-       uF = IF(44405),
-       iF = IF(44370),
-       bF = IF(44340);
+     const Yb = [];
+     var Vb;
+     ! function(bb) {
+       bb[bb.DEBUG = 0] = "DEBUG", bb[bb.VERBOSE = 1] = "VERBOSE", bb[bb.INFO = 2] = "INFO", bb[bb.WARN = 3] = "WARN", bb[bb.ERROR = 4] = "ERROR", bb[bb.SILENT = 5] = "SILENT"
+     }(Vb || (Vb = {}));
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1745-L1746` → after: `L1131-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1131-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1131-L1136) · [Before (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1745-L1746)

```diff
-         saveShowcase: iF.c,
-         claim: uF.c
+         debug: Vb.DEBUG,
+         verbose: Vb.VERBOSE,
+         info: Vb.INFO,
+         warn: Vb.WARN,
+         error: Vb.ERROR,
+         silent: Vb.SILENT
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1749` → after: `L1140-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1140-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1140-L1152) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1749)

```diff
-         achAll: !0
+         [Vb.DEBUG]: "log",
+         [Vb.VERBOSE]: "log",
+         [Vb.INFO]: "info",
+         [Vb.WARN]: "warn",
+         [Vb.ERROR]: "error"
+       },
+       fb = function(bb, Lb) {
+         if (Lb < bb.logLevel) return;
+         const Qb = (new Date).toISOString(),
+           Yb = rb[Lb];
+         if (!Yb) throw new Error(`Attempted to log a message with an invalid logType (value: ${Lb})`);
+         for (var Vb = arguments.length, Hb = new Array(Vb > 2 ? Vb - 2 : 0), Sb = 2; Sb < Vb; Sb++) Hb[Sb - 2] = arguments[Sb];
+         console[Yb](`[${Qb}]  ${bb.name}:`, ...Hb)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1753-L1796` → after: `L1210-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1210-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1210-L1222) · [Before (L1753-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1753-L1796)

```diff
-       const [IF, uF] = (0, KF.useState)(null), iF = (0, KF.useRef)(FF);
-       (0, KF.useEffect)((() => {
-         iF.current = FF
-       }), [FF]);
-       const oF = (0, KF.useMemo)((() => {
-         var cF;
-         if (null === FF || void 0 === FF || !FF.achView || !FF.achAll) return null;
-         const KF = (null === IF || void 0 === IF ? void 0 : IF.over) === FF ? IF : null,
-           uF = null === (cF = FF.achOwnClaimable) || void 0 === cF ? void 0 : cF.filter((FF => !(null !== KF && void 0 !== KF && KF.claimed.includes(FF))));
-         let iF;
-         if (uF && FF.achOwnAll) iF = function(FF, cF, IF) {
-           var KF;
-           const sF = {
-             ...cF.achClaims
-           };
-           for (const AF of Object.keys(cF.achUnlocks)) Object.hasOwn(sF, AF) || IF.includes(AF) || (sF[AF] = 0);
- ... (28 more removed lines; see GitHub link above)
+       for (const Qb of Yb) {
+         let Yb = null;
+         Lb && Lb.level && (Yb = Hb[Lb.level]), Qb.userLogHandler = null === bb ? null : function(Lb, Qb) {
+           for (var Hb = arguments.length, Sb = new Array(Hb > 2 ? Hb - 2 : 0), rb = 2; rb < Hb; rb++) Sb[rb - 2] = arguments[rb];
+           const fb = Sb.map((bb => {
+             if (null == bb) return null;
+             if ("string" === typeof bb) return bb;
+             if ("number" === typeof bb || "boolean" === typeof bb) return bb.toString();
+             if (bb instanceof Error) return bb.message;
+             try {
+               return JSON.stringify(bb)
+             } catch (Lb) {
+               return null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1798-L1841` → after: `L1224-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1224-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/337.js#L1224-L1230) · [Before (L1798-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/337.js#L1798-L1841)

```diff
-           }(cF, uF) : cF
-         }
-         return null !== KF && void 0 !== KF && KF.showcase ? {
-           ...iF,
-           showcase: KF.showcase
-         } : iF
-       }), [FF, IF]);
-       if (!cF) return {
-         snapshot: oF,
-         saveShowcase: null,
-         claims: null
-       };
-       const rF = FF => {
-           const cF = iF.current;
-           cF && uF((IF => FF((null === IF || void 0 === IF ? void 0 : IF.over) === cF ? IF : {
-             over: cF,
- ... (28 more removed lines; see GitHub link above)
+           })).filter((bb => bb)).join(" ");
+           Qb >= (null !== Yb && void 0 !== Yb ? Yb : Lb.logLevel) && bb({
+             level: Vb[Qb].toLowerCase(),
+             message: fb,
+             args: Sb,
+             type: Lb.name
+           })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L4)

```diff
-   44419: (FF, cF, IF) => {
+   44720: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L7-L18) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L6)

```diff
-       BloxdInformation: () => QF
+       getAnalytics: () => DL,
+       getGoogleAnalyticsClientId: () => vL,
+       initializeAnalytics: () => UL,
+       isSupported: () => ZL,
+       logEvent: () => QQ,
+       setAnalyticsCollectionEnabled: () => bQ,
+       setConsent: () => YQ,
+       setCurrentScreen: () => nL,
+       setDefaultEventParameters: () => LQ,
+       setUserId: () => RL,
+       setUserProperties: () => dL,
+       settings: () => yL
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8-L16` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L20-L41) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L8-L16)

```diff
-     var KF = IF(1393),
-       sF = IF(83),
-       AF = IF(120),
-       uF = IF(1714),
-       iF = IF(810),
-       bF = IF(1625),
-       oF = IF(1490);
-     const rF = (0, sF.lazy)((() => Promise.all([IF.e(145), IF.e(746)]).then((() => IF(8348))))),
-       GF = (0, sF.lazy)((() => IF.e(148).then((() => IF(8359)))));
+     var Yb = Qb(44695),
+       Vb = Qb(44713),
+       Hb = Qb(44707),
+       Sb = Qb(44702);
+     let rb, fb;
+     const mb = new WeakMap,
+       Ab = new WeakMap,
+       Fb = new WeakMap,
+       wb = new WeakMap,
+       Xb = new WeakMap;
+     let Gb = {
+       get(bb, Lb, Qb) {
+         if (bb instanceof IDBTransaction) {
+           if ("done" === Lb) return Ab.get(bb);
+           if ("objectStoreNames" === Lb) return bb.objectStoreNames || Fb.get(bb);
+           if ("store" === Lb) return Qb.objectStoreNames[1] ? void 0 : Qb.objectStore(Qb.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L18-L79` → after: `L43-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L43-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L43-L177) · [Before (L18-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L18-L79)

```diff
-     function kF() {
-       return (0, oF.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, oF.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, oF.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, oF.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, oF.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, oF.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
- ... (46 more removed lines; see GitHub link above)
+     function Tb(bb) {
+       return bb !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (fb || (fb = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(bb) ? function() {
+         for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
+         return bb.apply(ab(this), Qb), ib(mb.get(this))
+       } : function() {
+         for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
+         return ib(bb.apply(ab(this), Qb))
+       } : function(Lb) {
+         for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
+         const Hb = bb.call(ab(this), Lb, ...Yb);
+         return Fb.set(Hb, Lb.sort ? Lb.sort() : [Lb]), ib(Hb)
+       }
+     }
+ 
+     function kb(bb) {
+       return "function" === typeof bb ? Tb(bb) : (bb instanceof IDBTransaction && function(bb) {
+ ... (119 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L84-L110` → after: `L203-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L203-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L203-L438) · [Before (L84-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L84-L110)

```diff
-       const {
-         t: FF
-       } = (0, KF.F)(), [cF, IF] = (0, sF.useState)("partnersAndCredits"), QF = {
-         partnersAndCredits: {
-           title: AF.featureFlags.usePartnerLinks ? FF("homePage:partnersAndCredits") : FF("homePage:credits"),
-           content: (0, oF.jsxs)(oF.Fragment, {
-             children: [(0, oF.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: AF.featureFlags.usePartnerLinks ? FF("homePage:partnersAndCredits") : FF("homePage:credits")
-             }), AF.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: FF("homePage:bloxdIngameRules"),
-           content: (0, oF.jsxs)(oF.Fragment, {
-             children: [(0, oF.jsx)("div", {
- ... (11 more removed lines; see GitHub link above)
+       try {
+         const bb = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(bb), bb[0] = 112 + bb[0] % 16;
+         const Lb = function(bb) {
+           const Lb = (Qb = bb, btoa(String.fromCharCode(...Qb)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var Qb;
+           return Lb.substr(0, 22)
+         }(bb);
+         return Cb.test(Lb) ? Lb : ""
+       } catch (bb) {
+         return ""
+       }
+     }
+ 
+     function ub(bb) {
+       return `${bb.appName}!${bb.appId}`
+ ... (220 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L112-L117` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L440-L443) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L112-L117)

```diff
-         termsOfService: {
-           title: FF("homePage:termsOfService"),
-           content: (0, oF.jsx)(sF.Suspense, {
-             fallback: null,
-             children: (0, oF.jsx)(GF, {})
-           })
+         fb = {
+           method: "POST",
+           headers: Hb,
+           body: JSON.stringify(rb)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L119-L121` → after: `L445-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L445-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L445-L571) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L119-L121)

```diff
-         securityExploitBounties: {
-           title: FF("homePage:securityExploitBounties"),
-           content: (0, oF.jsx)(kF, {})
+         mb = await hb((() => fetch(Vb, fb)));
+       if (mb.ok) {
+         return Ib(await mb.json())
+       }
+       throw await Eb("Generate Auth Token", mb)
+     }
+     async function rL(bb) {
+       let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Yb = await LL(bb.appConfig, (Yb => {
+         if (!mL(Yb)) throw Mb.create("not-registered");
+         const Vb = Yb.authToken;
+         if (!Qb && function(bb) {
+             return 2 === bb.requestStatus && ! function(bb) {
+               const Lb = Date.now();
+               return Lb < bb.creationTime || bb.creationTime + bb.expiresIn < Lb + Kb
+             }(bb)
+ ... (111 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L124-L141` → after: `L574-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L574-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L574-L778) · [Before (L124-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L124-L141)

```diff
-       return (0, oF.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, oF.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(QF).map((KF => (0, oF.jsx)(uF.T, {
-             active: cF === KF,
-             onClick: () => {
-               IF(KF)
-             },
-             children: FF(QF[KF].title)
-           }, KF))), AF.featureFlags.usePartnerLinks && (0, oF.jsx)(oF.Fragment, {
-             children: (0, oF.jsxs)(uF.T, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
-               children: [(0, oF.jsx)(bF.b, {
- ... (2 more removed lines; see GitHub link above)
+     (0, Yb.A)(new Sb.f(wL, XL, "PUBLIC")), (0, Yb.A)(new Sb.f("installations-internal", GL, "PRIVATE")), (0, Yb.U)(zb, Pb), (0, Yb.U)(zb, Pb, "esm2017");
+     const TL = "analytics",
+       kL = "https://www.googletagmanager.com/gtag/js",
+       iL = new Vb.f("@firebase/analytics"),
+       aL = {
+         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
+         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
+         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
+         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
+         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
+         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
+         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
+         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
+         "no-client-id": 'The "client_id" field is empty.',
+ ... (189 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L143-L150` → after: `L780-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L780-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/338.js#L780-L933) · [Before (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/338.js#L143-L150)

```diff
-           })]
-         }), (0, oF.jsx)("div", {
-           className: "BloxdInformationContentWrapper",
-           children: QF[cF].content
-         }), (0, oF.jsxs)("div", {
-           className: "BloxdInformationText",
-           children: ["SiteUsed: ", iF.siteUsed, " | SubSiteUsed: ", iF.subsiteUsed]
-         })]
+           }
+           return Sb.json()
+         }(bb);
+         return Sb.deleteThrottleMetadata(fb), Lb
+       } catch (Ab) {
+         const Lb = Ab;
+         if (! function(bb) {
+             if (!(bb instanceof Hb.i) || !bb.customData) return !1;
+             const Lb = Number(bb.customData.httpStatus);
+             return 429 === Lb || 500 === Lb || 503 === Lb || 504 === Lb
+           }(Lb)) {
+           if (Sb.deleteThrottleMetadata(fb), mb) return iL.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${mb} provided in the "measurementId" field in the local Firebase config. [${null===Lb||void 0===Lb?void 0:Lb.me … [truncated]
+             appId: fb,
+             measurementId: mb
+           };
+           throw Ab
+ ... (138 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L29` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L4026) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L29)

```diff
-   44432: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       blankPhotoCode: () => bF,
-       reportBlankPhoto: () => oF
-     });
-     var KF = IF(2065),
-       sF = IF(1509),
-       AF = IF(120),
-       uF = IF(949),
-       iF = IF(5697);
- 
-     function bF(FF, cF, IF, KF, sF) {
-       return `${FF}-${cF}-${null===IF?"noloss":IF>=KF?"loss_photo":`loss_${(0,iF.g)(KF-IF)}`}-${sF}`
-     }
- 
-     function oF(FF, cF, IF, iF) {
- ... (10 more removed lines; see GitHub link above)
+     44728: (bb, Lb, Qb) => {
+         Qb.r(Lb), Qb.d(Lb, {
+           ActionCodeOperation: () => wb,
+           ActionCodeURL: () => vL,
+           AuthCredential: () => hL,
+           AuthErrorCodes: () => ib,
+           EmailAuthCredential: () => WL,
+           EmailAuthProvider: () => dL,
+           FacebookAuthProvider: () => YQ,
+           FactorId: () => fb,
+           GithubAuthProvider: () => HQ,
+           GoogleAuthProvider: () => VQ,
+           OAuthCredential: () => UL,
+           OAuthProvider: () => QQ,
+           OperationType: () => Fb,
+           PhoneAuthCredential: () => nL,
+ ... (4006 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L4)

```diff
-   44468: (FF, cF, IF) => {
+   44771: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6` → after: `L6-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L6-L79) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L6)

```diff
-       d: () => VF,
+       $b: () => Rb,
+       $d: () => CL,
+       A: () => DL,
+       Ab: () => QQ,
+       Af: () => pQ,
+       Bb: () => LQ,
+       Bc: () => AL,
+       Be: () => sQ,
+       Bf: () => eQ,
+       Cc: () => mb,
+       Cg: () => GQ,
+       D: () => wb,
+       Dd: () => Ib,
+       E: () => VL,
+       Ec: () => yL,
+       Ef: () => JQ,
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8` → after: `L81-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L81-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L81-L95) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L8)

```diff
-       f: () => BF,
+       eb: () => RL,
+       ec: () => LL,
+       ed: () => QL,
+       ee: () => db,
+       ef: () => tQ,
+       ff: () => MQ,
+       g: () => Sb,
+       gd: () => gb,
+       gg: () => BQ,
+       hb: () => Ub,
+       hc: () => TL,
+       he: () => ub,
+       hf: () => uQ,
+       i: () => zb,
+       ig: () => hQ,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11-L13` → after: `L104-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L104-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L104-L143) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L11-L13)

```diff
-       m: () => zF,
-       p: () => YF,
-       r: () => QF
+       lb: () => nL,
+       le: () => Fb,
+       md: () => Pb,
+       mg: () => TQ,
+       nc: () => ob,
+       ne: () => fQ,
+       ng: () => OQ,
+       o: () => rQ,
+       ob: () => hb,
+       of: () => CQ,
+       og: () => zQ,
+       pg: () => NQ,
+       qc: () => HL,
+       qd: () => SL,
+       qf: () => SY,
+       qg: () => DQ,
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L15-L33` → after: `L145-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L145-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L145-L799) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L15-L33)

```diff
-     var KF = IF(40071),
-       sF = IF(40184),
-       AF = IF(40104),
-       uF = IF(44473),
-       iF = IF(43675),
-       bF = IF(43478),
-       oF = IF(43511),
-       rF = IF(43481),
-       GF = IF(40111);
-     const kF = Object.freeze(new KF.h(0, 0, 0, 0)),
-       QF = Object.freeze(KF.o.Zero()),
-       YF = Object.freeze(KF.n.Zero()),
-       zF = Object.freeze(bF.b.Zero()),
-       BF = Object.freeze(sF.d.Black()),
-       JF = Object.freeze(new sF.e(0, 0, 0, 0)),
-       SF = {
- ... (3 more removed lines; see GitHub link above)
+     const Yb = -2147483648,
+       Vb = 12,
+       Hb = 12,
+       Sb = 4095,
+       rb = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       fb = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (639 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L35-L358` → after: `L801-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L801-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L801-L856) · [Before (L35-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L35-L358)

```diff
-     class VF {
-       static _PrepareAnimation(FF, cF, IF, AF, uF, iF, oF, rF) {
-         let GF;
-         if (!isNaN(parseFloat(uF)) && isFinite(uF) ? GF = VF.ANIMATIONTYPE_FLOAT : uF instanceof KF.h ? GF = VF.ANIMATIONTYPE_QUATERNION : uF instanceof KF.o ? GF = VF.ANIMATIONTYPE_VECTOR3 : uF instanceof KF.n ? GF = VF.ANIMATIONTYPE_VECTOR2 : uF instanceof sF.d ? GF = VF.ANIMAT … [truncated]
-         const kF = new VF(FF, cF, IF, GF, oF),
-           QF = [{
-             frame: 0,
-             value: uF
-           }, {
-             frame: AF,
-             value: iF
-           }];
-         return kF.setKeys(QF), void 0 !== rF && kF.setEasingFunction(rF), kF
-       }
-       get runtimeAnimations() {
-         return this._runtimeAnimations
- ... (308 more removed lines; see GitHub link above)
+ 
+     function fQ(bb, Lb, Qb, Yb, Vb) {
+       var Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb;
+       switch (bb) {
+         case 32:
+           return 4 === Yb && (null === (Hb = Vb.tickEnd) || void 0 === Hb || Hb.call(Vb, iL.pF(Lb, Qb)), !0);
+         case 33:
+           return 12 === Yb && (null === (Sb = Vb.entitySpawned) || void 0 === Sb || Sb.call(Vb, aL.serverId(Lb, Qb), aL.index(Lb, Qb), aL.kind(Lb, Qb)), !0);
+         case 34:
+           return 12 === Yb && (null === (rb = Vb.entityDespawned) || void 0 === rb || rb.call(Vb, aL.serverId(Lb, Qb), aL.index(Lb, Qb), aL.kind(Lb, Qb)), !0);
+         case 39:
+           return !(Yb < 20) && (null === (fb = Vb.changeBlockFail) || void 0 === fb || fb.call(Vb, lL.pos(Lb, Qb, 0), lL.pos(Lb, Qb, 1), lL.pos(Lb, Qb, 2), lL.actual(Lb, Qb), lL.dataLen(Lb, Qb), Qb + 20, Yb - 20), !0);
+         case 46:
+           return 0 === Yb && (null === (mb = Vb.changeBlockFailEnd) || void 0 === mb || mb.call(Vb), !0);
+         case 48:
+           return 20 === Yb && (null === (Ab = Vb.inventoryEvent) || void 0 === Ab || Ab.call(Vb, NL.what(Lb, Qb), NL.value(Lb, Qb), NL.pos(Lb, Qb, 0), NL.pos(Lb, Qb, 1), NL.pos(Lb, Qb, 2), NL.block(Lb, Qb)), !0);
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L363-L443` → after: `L920-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L920-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L920-L934) · [Before (L363-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L363-L443)

```diff
-       let sF;
-       sF = "object" === typeof cF ? cF : {
-         referenceFrame: cF ?? 0,
-         range: IF,
-         cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
-       };
-       let AF = FF;
-       sF.cloneOriginalAnimation && (AF = FF.clone(), AF.name = sF.clonedAnimationName || AF.name);
-       const uF = AF.getKeys();
-       if (!uF.length) return AF;
-       const iF = sF.referenceFrame && sF.referenceFrame >= 0 ? sF.referenceFrame : 0;
-       let bF = 0;
-       const oF = uF[0];
-       let rF = uF.length - 1;
-       const GF = uF[rF],
- ... (65 more removed lines; see GitHub link above)
+       const Yb = bb.NF(66, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setUint8(Yb + 0, Qb), !0
+     }
+ 
+     function XQ(bb, Lb, Qb) {
+       const Yb = bb.NF(67, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     }
+ 
+     function GQ(bb, Lb, Qb) {
+       const Yb = bb.NF(68, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setUint8(Yb + 0, Qb), !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L447-L448` → after: `L938-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L938-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L938-L948) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L447-L448)

```diff
-       const sF = new VF(FF + "Animation", FF, IF, cF, VF.ANIMATIONLOOPMODE_CONSTANT);
-       return sF.setEasingFunction(KF), sF
+       const Vb = bb.NF(69, Lb, 4 + Yb.length);
+       if (Vb < 0) return !1;
+       const Hb = bb.view;
+       return Hb.setUint8(Vb + 0, Qb), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
+     }
+ 
+     function kQ(bb, Lb, Qb, Yb, Vb) {
+       const Hb = bb.NF(128, Lb, 4 + Vb.length);
+       if (Hb < 0) return !1;
+       const Sb = bb.view;
+       return Sb.setUint8(Hb + 0, Qb), Sb.setUint16(Hb + 2, Yb, !0), FQ(Sb).set(Vb, Sb.byteOffset + Hb + 4), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L451-L453` → after: `L951-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L951-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L951-L954) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L451-L453)

```diff
-     function pF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
-       const GF = VF._PrepareAnimation(FF, IF, KF, sF, AF, uF, iF, bF);
-       return GF ? (cF.vN && (rF = cF.vN()), rF ? rF.beginDirectAnimation(cF, [GF], 0, sF, GF.bF !== VF.ANIMATIONLOOPMODE_CONSTANT, 1, oF) : null) : null
+     function iQ(bb, Lb, Qb) {
+       const Yb = bb.NF(131, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setInt32(Yb + 0, Qb, !0), !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L456-L459` → after: `L957-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L957-L960) · [Before (L456-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L456-L459)

```diff
-     function fF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
-       const GF = VF._PrepareAnimation(FF, KF, sF, AF, uF, iF, bF, oF);
-       if (!GF) return null;
-       return cF.vN().beginDirectHierarchyAnimation(cF, IF, [GF], 0, AF, 1 === GF.bF, 1, rF)
+     function aQ(bb, Lb, Qb) {
+       const Yb = bb.NF(132, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setUint32(Yb + 0, Qb, !0), !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L462-L464` → after: `L963-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L963-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L963-L1012) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L462-L464)

```diff
-     function MF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
-       const rF = VF._PrepareAnimation(FF, IF, KF, sF, AF, uF, iF, bF);
-       return rF ? (cF.animations.push(rF), cF.vN().beginAnimation(cF, 0, sF, 1 === rF.bF, 1, oF)) : null
+     function lQ(bb, Lb, Qb) {
+       const Yb = bb.NF(133, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     }
+ 
+     function NQ(bb, Lb, Qb) {
+       const Yb = bb.NF(144, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setUint8(Yb + 0, Qb), !0
+     }
+ 
+     function sQ(bb, Lb, Qb, Yb, Vb) {
+       const Hb = bb.NF(145, Lb, 12);
+       if (Hb < 0) return !1;
+       const Sb = bb.view;
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L468-L480` → after: `L1016-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1016-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L1016-L1037) · [Before (L468-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L468-L480)

```diff
-       let iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         bF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-         oF = arguments.length > 9 ? arguments[9] : void 0;
-       if (uF <= 0) return IF[FF] = cF, iF && iF(), null;
-       const rF = sF * (uF / 1e3);
-       AF.setKeys(oF ?? [{
-         frame: 0,
-         value: IF[FF].clone ? IF[FF].clone() : IF[FF]
-       }, {
-         frame: rF,
-         value: cF
-       }]), IF.animations || (IF.animations = []), IF.animations.push(AF);
-       return KF.beginAnimation(IF, 0, rF, !1, 1, iF ?? void 0, void 0, bF)
+       const rb = bb.NF(322, Lb, 44 + Sb.length);
+       if (rb < 0) return !1;
+       const fb = bb.view;
+       fb.setUint32(rb + 0, Qb, !0), fb.setUint32(rb + 4, Yb, !0);
+       for (let mb = 0; mb < 3; mb++) fb.setFloat64(rb + 8 + 8 * mb, Vb[mb], !0);
+       for (let mb = 0; mb < 3; mb++) fb.setFloat32(rb + 32 + 4 * mb, Hb[mb], !0);
+       return FQ(fb).set(Sb, fb.byteOffset + rb + 44), !0
+     }
+ 
+     function eQ(bb, Lb, Qb) {
+       const Yb = bb.NF(323, Lb, 4);
+       if (Yb < 0) return !1;
+       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     }
+ 
+     function KQ(bb, Lb, Qb, Yb, Vb, Hb) {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L484` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L1041) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L484)

```diff
-       rF.b.AppendSerializedAnimations(FF, cF)
+       return !(bb.NF(325, Lb, 0) < 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L487-L584` → after: `L1044-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1044-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L1044-L1260) · [Before (L487-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L487-L584)

```diff
-     function LF(FF) {
-       const cF = new VF(FF.name, FF.property, FF.framePerSecond, FF.dataType, FF.loopBehavior),
-         IF = FF.dataType,
-         AF = [];
-       let uF, iF;
-       for (FF.enableBlending && (cF.enableBlending = FF.enableBlending), FF.blendingSpeed && (cF.blendingSpeed = FF.blendingSpeed), iF = 0; iF < FF.keys.length; iF++) {
-         const cF = FF.keys[iF];
-         let bF, oF, rF;
-         switch (IF) {
-           case VF.ANIMATIONTYPE_FLOAT:
-             uF = cF.values[0], cF.values.length >= 2 && (bF = cF.values[1]), cF.values.length >= 3 && (oF = cF.values[2]), cF.values.length >= 4 && (rF = cF.values[3]);
-             break;
-           case VF.ANIMATIONTYPE_QUATERNION:
-             if (uF = KF.h.FromArray(cF.values), cF.values.length >= 8) {
-               const FF = KF.h.FromArray(cF.values.slice(4, 8));
-               FF.equals(KF.h.Zero()) || (bF = FF)
- ... (82 more removed lines; see GitHub link above)
+     function MQ(bb, Lb, Qb, Yb, Vb, Hb) {
+       const Sb = bb.NF(384, Lb, 16);
+       if (Sb < 0) return !1;
+       const rb = bb.view;
+       return rb.setUint32(Sb + 0, Qb, !0), rb.setUint32(Sb + 4, Yb, !0), rb.setFloat32(Sb + 8, Vb, !0), rb.setFloat32(Sb + 12, Hb, !0), !0
+     }
+ 
+     function oQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       const rb = bb.NF(385, Lb, 36 + Sb.length);
+       if (rb < 0) return !1;
+       const fb = bb.view;
+       fb.setUint32(rb + 0, Qb, !0), fb.setUint32(rb + 4, Yb, !0);
+       for (let mb = 0; mb < 3; mb++) fb.setFloat64(rb + 8 + 8 * mb, Vb[mb], !0);
+       return fb.setUint32(rb + 32, Hb, !0), FQ(fb).set(Sb, fb.byteOffset + rb + 36), !0
+     }
+ 
+ ... (201 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L586-L587` → after: `L1262-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1262-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L1262-L1327) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L586-L587)

```diff
-       constructor(FF, cF, IF) {
-         this.name = FF, this.from = cF, this.to = IF
+       constructor(bb, Lb) {
+         this.core = bb, this.afterCall = Lb
+       }
+       canModify(bb, Lb, Qb) {
+         const Yb = this.core.Qfb(bb, Lb, Qb);
+         return this.afterCall(), Yb
+       }
+       terrainBlocked(bb, Lb, Qb, Yb, Vb) {
+         const Hb = this.core.xmb(bb, Lb, Qb, Yb, Vb);
+         return this.afterCall(), Hb
+       }
+       Dk(bb, Lb, Qb, Yb) {
+         const Vb = this.core.iX(bb, Lb, Qb, Yb);
+         return this.afterCall(), Vb
+       }
+       blockData(bb, Lb, Qb) {
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L589-L590` → after: `L1329-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1329-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/340.js#L1329-L1407) · [Before (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/340.js#L589-L590)

```diff
-       clone() {
-         return new KF(this.name, this.from, this.to)
+       invMove(bb, Lb, Qb) {
+         const Yb = this.core.gfb(bb, Lb, Qb);
+         return this.afterCall(), Yb
+       }
+       invQuickMove(bb, Lb, Qb, Yb) {
+         const Vb = this.core.Jfb(bb, Lb, Qb, Yb);
+         return this.afterCall(), Vb
+       }
+       invRemove(bb, Lb, Qb) {
+         const Yb = this.core.efb(bb, Lb, Qb);
+         return this.afterCall(), Yb
+       }
+       invEnchant(bb, Lb, Qb, Yb, Vb) {
+         const Hb = this.core.Pfb(bb, Lb, Qb, Yb, Vb);
+         return this.afterCall(), Hb
+       }
+ ... (63 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L6)

```diff
-   53856: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => KF
+   44801: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => fb,
+       g: () => rb,
+       j: () => Sb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L9-L63` → after: `L75-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L75-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/341.js#L75-L1121) · [Before (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/341.js#L9-L63)

```diff
-       welcome: IF.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: IF.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: IF.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: IF.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: IF.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: IF.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: IF.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: IF.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: IF.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: IF.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: IF.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: IF.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: IF.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: IF.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: IF.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: IF.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+       fire: function(bb) {
+         if ("connection" === bb.type) {
+           const Lb = bb.phase === Yb.A.Activated && bb.conn !== fb && bb.conn > mb,
+             Qb = (bb.phase === Yb.A.Left || bb.phase === Yb.A.Closed) && bb.conn === fb;
+           return void(Lb || Qb ? (fb = Lb ? bb.conn : 0, Tb(!0)) : bb.phase === Yb.A.Resumed && 0 !== fb && bb.conn > mb && (fb = bb.conn, Tb(!0, rb)))
+         }
+         const Lb = Hb.get(bb.Nm);
+         if (Lb && bb.conn === fb && 0 !== fb)
+           for (const Yb of Lb) try {
+             Yb(bb)
+           } catch (Qb) {
+             (0, Vb.l)(Qb, Gb)
+           }
+       },
+       close: function(bb) {
+         mb = Math.max(mb, bb, fb), 0 !== fb && (fb = 0, Tb(!1))
+ ... (1031 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L5` → after: `L4-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L124) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L5)

```diff
-   54150: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   44916: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb,
+       e: () => Hb
+     });
+     let Yb = Number.NEGATIVE_INFINITY;
+ 
+     function Vb() {
+       Yb = performance.now()
+     }
+ 
+     function Hb(bb, Lb) {
+       return Lb - Yb <= bb
+     }
+   },
+   44894: (bb, Lb, Qb) => {
+ ... (105 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L5` → after: `L4-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L197) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L5)

```diff
-   54154: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   45024: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AchievementsMenuBody: () => gb,
+       AchievementsTabLabel: () => lb,
+       AchievementsTabShown: () => zb,
+       default: () => sb
+     });
+     Qb(39640);
+     var Yb = Qb(73),
+       Vb = Qb(430),
+       Hb = Qb(23),
+       Sb = Qb(1477),
+       rb = Qb(1852),
+       fb = Qb(45032),
+       mb = Qb(45064),
+       Ab = Qb(45068),
+ ... (178 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L5` → after: `L4-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L790) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L5)

```diff
-   54157: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   45034: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Hb,
+       f: () => Sb,
+       g: () => Vb
+     });
+     var Yb = Qb(39705);
+ 
+     function Vb(bb) {
+       const Lb = new Map;
+       for (const Yb of bb) {
+         var Qb;
+         if (Yb) Lb.set(Yb.currency, (null !== (Qb = Lb.get(Yb.currency)) && void 0 !== Qb ? Qb : 0) + Yb.amount)
+       }
+       return [...Lb].map((bb => {
+         let [Lb, Qb] = bb;
+ ... (771 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L5` → after: `L4-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L1959) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L5)

```diff
-   54162: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   45068: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => xL
+     });
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(39673),
+       rb = Qb(1477),
+       fb = Qb(1729),
+       mb = Qb(6157),
+       Ab = Qb(45074),
+       Fb = Qb(39645),
+       wb = Qb(39669),
+       Xb = Qb(1569);
+ 
+ ... (1940 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L5` → after: `L4-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L152) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L5)

```diff
-   54168: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   45160: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       BloxdInformation: () => Xb
+     });
+     var Yb = Qb(1477),
+       Vb = Qb(73),
+       Hb = Qb(111),
+       Sb = Qb(1811),
+       rb = Qb(810),
+       fb = Qb(1729),
+       mb = Qb(1569);
+     const Ab = (0, Vb.lazy)((() => Promise.all([Qb.e(150), Qb.e(754)]).then((() => Qb(8528))))),
+       Fb = (0, Vb.lazy)((() => Qb.e(153).then((() => Qb(8543)))));
+ 
+     function wb() {
+       return (0, mb.jsxs)("div", {
+ ... (133 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L5)

```diff
-   54171: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   45166: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       blankPhotoCode: () => fb,
+       reportBlankPhoto: () => mb
+     });
+     var Yb = Qb(2219),
+       Vb = Qb(1589),
+       Hb = Qb(111),
+       Sb = Qb(981),
+       rb = Qb(5944);
+ 
+     function fb(bb, Lb, Qb, Yb, Vb) {
+       return `${bb}-${Lb}-${null===Qb?"noloss":Qb>=Yb?"loss_photo":`loss_${(0,rb.k)(Yb-Qb)}`}-${Vb}`
+     }
+ 
+     function mb(bb, Lb, Qb, rb) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L5` → after: `L4-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L628) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L5)

```diff
-   54178: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   45199: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => lb,
+       h: () => jb,
+       l: () => kb,
+       m: () => ib,
+       q: () => wb,
+       r: () => Tb,
+       s: () => Gb,
+       w: () => Xb
+     });
+     var Yb = Qb(40628),
+       Vb = Qb(40749),
+       Hb = Qb(40659),
+       Sb = Qb(45207),
+       rb = Qb(44415),
+ ... (609 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L5` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L64) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L5)

```diff
-   54187: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   54661: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Yb
+     });
+     const Yb = {
+       welcome: Qb.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Qb.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Qb.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Qb.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Qb.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Qb.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Qb.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Qb.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Qb.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Qb.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Qb.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L5)

```diff
-   54191: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   54994: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L5)

```diff
-   54195: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   55003: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L5)

```diff
-   54200: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   55012: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L5)

```diff
-   54203: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   55021: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L5)

```diff
-   54208: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   55028: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L5)

```diff
-   54213: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   55032: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L5)

```diff
-   54215: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   55037: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L5)

```diff
-   54220: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   55046: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L5)

```diff
-   54224: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   55049: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L5)

```diff
-   54229: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   55055: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L5)

```diff
-   54233: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   55061: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L5)

```diff
-   54236: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   55066: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L5)

```diff
-   54244: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   55074: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L5)

```diff
-   54249: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   55083: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L5)

```diff
-   54255: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   55090: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L5)

```diff
-   54257: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   55092: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L5)

```diff
-   54264: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   55095: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L5)

```diff
-   54270: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   55097: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L5)

```diff
-   54277: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   55105: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L5)

```diff
-   54286: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   55108: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L5)

```diff
-   54295: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   55117: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L5)

```diff
-   54304: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   55122: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L5)

```diff
-   54311: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   55129: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L5)

```diff
-   54320: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   55137: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L5)

```diff
-   54325: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   55146: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L5)

```diff
-   54331: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   55155: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L5)

```diff
-   54338: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
+   55158: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/377.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/377.js#L4-L5)

```diff
-   54341: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
+   55160: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L5)

```diff
-   54347: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
+   55163: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L5)

```diff
-   54356: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
+   55171: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/380.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/380.js#L4-L5)

```diff
-   54364: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
+   55178: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/381.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/381.js#L4-L5)

```diff
-   54371: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
+   55181: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/382.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/382.js#L4-L5)

```diff
-   54373: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
+   55185: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/383.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/383.js#L4-L5)

```diff
-   54378: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
+   55189: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/384.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/384.js#L4-L5)

```diff
-   54381: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
+   55194: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L5)

```diff
-   54386: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
+   55203: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L5)

```diff
-   54393: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   55212: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L5)

```diff
-   54398: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
+   55221: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/388.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/388.js#L4-L5)

```diff
-   54406: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
+   55230: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/389.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/389.js#L4-L5)

```diff
-   54411: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
+   55235: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/390.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/390.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/390.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/390.js#L4-L5)

```diff
-   54420: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
+   55237: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/391.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/391.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/391.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/391.js#L4-L5)

```diff
-   54426: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   55245: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/392.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/392.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610)

#### 1. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/392.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/392.js#L4-L5)

```diff
-   54432: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
+   55248: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/393.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/393.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/393.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/393.js#L4-L5)

```diff
-   54441: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB2SURBVCiRtZAxDsAgDANNVj6DEC9jZ+rel1Won2FNOoEghYqlt0RKbNkKAMCnID4FQcdr56KXr2m0mwuDLCEf13Brgt6t4weqqIeW6l9EwO6fKvo/0ziyBBe9kB1bmOokS … [truncated]
+   55255: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/394.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/394.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50)

#### 1. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/394.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/394.js#L4-L5)

```diff
-   54448: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   55257: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/395.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/395.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/395.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/395.js#L4-L5)

```diff
-   54456: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   55264: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/396.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/396.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/396.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/396.js#L4-L5)

```diff
-   54462: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   55268: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/397.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/397.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/397.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/397.js#L4-L5)

```diff
-   54470: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF4AAABrCAYAAAD+ZTVwAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAT+SURBVHic7Zw/iBVHHMd/m6ze5faKiF0gBznUJojYSERISJAcoga1D6lsU4igTVKYJo2NqeRKwTJIjMiFEDhFBJsgQqqgIIeFIF5xu3on3rPYN8/d2T8zszszv9+8/X3g8 … [truncated]
+   55276: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/398.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/398.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384)

#### 1. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/398.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/398.js#L4-L5)

```diff
-   54474: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAeCAYAAABJ/8wUAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEjSURBVFiFY9w0Iek/AwnAr2Ae49lLt3DqMdZTYyTHTCZSNCCDm3cekKsVK2CBMb58/YFXIQ83BwpfXUUBp1q/gnmMZDuEFKChitsRDAwMDLCoM9ZTY9w/N+M/AwMDw+fPv … [truncated]
+   55284: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/399.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/399.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/399.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/399.js#L4-L5)

```diff
-   54481: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD4AAAA+CAYAAABzwahEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAG3SURBVGiB7dixTsJAGAfw+0jjZCQNEVYjL4Abq2Fy8A1kcyMObjpoJF3YXOgTsDmy8Ai4yeDiUBYnNQZ9gnOitsfZa88vgr3/b6N3/eBPr98VSGhc3L/K5OvLUT81Xg1D0 … [truncated]
+   55287: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/400.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/400.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/400.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/400.js#L4-L5)

```diff
-   54488: FF => {
-     FF.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
+   55292: bb => {
+     bb.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
```
