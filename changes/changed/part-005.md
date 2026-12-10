# Changed — Bundle Modifications Report (Part 005 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `5 / 168` (**328** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (5002 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 1614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12833` → after: `L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12762) · [Before (L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12833)

```diff
-         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.Z2 === this.Qd.cW && this.Qd.camera.ENN <= 1 && !rN.e.isCameraDetachedFromPlayer(this.Qd)
+         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.lX === this.YZ.FY && this.YZ.camera.uws <= 1 && !Us.e.isCameraDetachedFromPlayer(this.YZ)
```

#### 1615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12836` → after: `L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12765) · [Before (L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12836)

```diff
-         return this.isFirstPersonLocalPlayer() || this.heldItemState.Z2 === this.Qd.cW && rN.e.isCameraDetachedFromPlayer(this.Qd)
+         return this.isFirstPersonLocalPlayer() || this.heldItemState.lX === this.YZ.FY && Us.e.isCameraDetachedFromPlayer(this.YZ)
```

#### 1616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12838-L12839` → after: `L12767-L12768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12767-L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12767-L12768) · [Before (L12838-L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12838-L12839)

```diff
-       duN() {
-         return JN.clearSecondaryDownFireTimeout(), this.Qd.pG.aON(this.heldItemState.Z2).setArmsAreSwinging(), {
+       SEs() {
+         return rs.clearSecondaryDownFireTimeout(), this.YZ.JF.Ucs(this.heldItemState.lX).setArmsAreSwinging(), {
```

#### 1617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12847` → after: `L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12776) · [Before (L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12847)

```diff
-       HuN() {
+       HEs() {
```

#### 1618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12853` → after: `L12782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12782) · [Before (L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12853)

```diff
-       zdN() {
+       AUs() {
```

#### 1619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12859` → after: `L12788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12788) · [Before (L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12859)

```diff
-               this.WdN().once || nN()
+               this.XUs().once || ws()
```

#### 1620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12863` → after: `L12792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12792) · [Before (L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12863)

```diff
-         const eN = this.WdN();
+         const Gs = this.XUs();
```

#### 1621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12866` → after: `L12795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12795) · [Before (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12866)

```diff
-       WdN() {
+       XUs() {
```

#### 1622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12869` → after: `L12798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12798) · [Before (L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12869)

```diff
-       KuN() {
+       BEs() {
```

#### 1623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12878-L12880` → after: `L12807-L12809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12807-L12809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12807-L12809) · [Before (L12878-L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12878-L12880)

```diff
-           Qd: eN
-         } = this, VN = eN.RJ.canUseDevCreativeItems, uN = null === (nN = this.bloxd.getItemStat(eN.cW, NN, "showInCreativeInven")) || void 0 === nN || nN;
-         return !(0, tN.h)(NN, (0, ON.E)((0, BN.b)().lobbyName), uN, VN)
+           YZ: Gs
+         } = this, cs = Gs.Um.canUseDevCreativeItems, Es = null === (ws = this.bloxd.getItemStat(Gs.FY, ss, "showInCreativeInven")) || void 0 === ws || ws;
+         return !(0, us.h)(ss, (0, ns.C)((0, qs.b)().lobbyName), Es, cs)
```

#### 1624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12882` → after: `L12811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12811) · [Before (L12882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12882)

```diff
-       NLN() {
+       sPs() {
```

#### 1625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12885` → after: `L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12814) · [Before (L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12885)

```diff
-           Qd: NN
+           YZ: ss
```

#### 1626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12887-L12889` → after: `L12816-L12818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12816-L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12816-L12818) · [Before (L12887-L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12887-L12889)

```diff
-         if (NN.RJ.creative && NN.RJ.canPickBlocks && NN.pG.uON(NN.cW, "inventory") && null !== NN.atN) {
-           const eN = NN.atN.EnN,
-             ON = (0, VN.i)(eN) ? uN.s : this.bloxd.getMetaInfo(eN).rootName,
+         if (ss.Um.creative && ss.Um.canPickBlocks && ss.JF.gns(ss.FY, "inventory") && null !== ss.Kns) {
+           const Gs = ss.Kns.nGs,
+             ns = (0, cs.h)(Gs) ? Es.m : this.bloxd.getMetaInfo(Gs).rootName,
```

#### 1627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12892` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12821) · [Before (L12892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12892)

```diff
-             const eN = NN.pG.mON(NN.cW),
+             const Gs = ss.JF.kcs(ss.FY),
```

#### 1628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12894` → after: `L12823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12823) · [Before (L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12894)

```diff
-               VN = this.Qd.pG.PON(this.Qd.cW);
+               cs = this.YZ.JF.xcs(this.YZ.FY);
```

#### 1629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12899` → after: `L12828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12828) · [Before (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12899)

```diff
-               if ((null === (nN = uN[NN]) || void 0 === nN ? void 0 : nN.name) === ON) return dN.k.dr("setSelectedInventorySlotI", NN, !0), !0
+               if ((null === (ws = Es[ss]) || void 0 === ws ? void 0 : ws.name) === ns) return Ps.j.bo("setSelectedInventorySlotI", ss, !0), !0
```

#### 1630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12901` → after: `L12830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12830) · [Before (L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12901)

```diff
-             return jN.d.swapPosClient(eN, eN.playerInventory.getSelectedSlotIndex(), tN), !0
+             return ks.e.swapPosClient(Gs, Gs.playerInventory.getSelectedSlotIndex(), us), !0
```

#### 1631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12910` → after: `L12839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12839) · [Before (L12910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12910)

```diff
-       LuN() {
+       tEs() {
```

#### 1632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12912` → after: `L12841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12841) · [Before (L12912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12912)

```diff
-         return this.Qd.pG.aON(this.heldItemState.Z2).setArmsAreSwinging(), NN
+         return this.YZ.JF.Ucs(this.heldItemState.lX).setArmsAreSwinging(), ss
```

#### 1633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12915-L12916` → after: `L12844-L12845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12844-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12844-L12845) · [Before (L12915-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12915-L12916)

```diff
-         const NN = this.OuN();
-         return NN.tookAction && this.Qd.pG.aON(this.heldItemState.Z2).setArmsAreSwinging(), NN
+         const ss = this.OEs();
+         return ss.tookAction && this.YZ.JF.Ucs(this.heldItemState.lX).setArmsAreSwinging(), ss
```

#### 1634. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12919-L12920` → after: `L12848-L12849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12848-L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12848-L12849) · [Before (L12919-L12920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12919-L12920)

```diff
-         const NN = this.Qd.pG.PON(this.Qd.cW);
-         if (!NN || !this.Qd.RJ.canAltAction) return {
+         const ss = this.YZ.JF.xcs(this.YZ.FY);
+         if (!ss || !this.YZ.Um.canAltAction) return {
```

#### 1635. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12924-L12925` → after: `L12853-L12854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12853-L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12853-L12854) · [Before (L12924-L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12924-L12925)

```diff
-         const nN = this.Qd.atN;
-         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Qd.cW, null === nN || void 0 === nN ? void 0 : nN.position[0], null === nN || void 0 === nN ? void 0 : nN.position[1], null === nN || void 0 === nN ? void 0 : nN.position[2], nN … [truncated]
+         const ws = this.YZ.Kns;
+         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.YZ.FY, null === ws || void 0 === ws ? void 0 : ws.position[0], null === ws || void 0 === ws ? void 0 : ws.position[1], null === ws || void 0 === ws ? void 0 : ws.position[2], ws … [truncated]
```

#### 1636. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12930` → after: `L12859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12859) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12930)

```diff
-         return eN.tookAction && this.Qd.pG.aON(this.heldItemState.Z2).setArmsAreSwinging(), eN
+         return Gs.tookAction && this.YZ.JF.Ucs(this.heldItemState.lX).setArmsAreSwinging(), Gs
```

#### 1637. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12934-L12936` → after: `L12863-L12865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12863-L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12863-L12865) · [Before (L12934-L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12934-L12936)

```diff
-         if (!this.Qd.atN) return !1;
-         const nN = this.Qd.atN.EnN;
-         return null !== (NN = KN.j[nN].canBePlacedOver) && void 0 !== NN && NN
+         if (!this.YZ.Kns) return !1;
+         const ws = this.YZ.Kns.nGs;
+         return null !== (ss = Ks.i[ws].canBePlacedOver) && void 0 !== ss && ss
```

#### 1638. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12938` → after: `L12867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12867) · [Before (L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12938)

```diff
-       OuN() {
+       OEs() {
```

#### 1639. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12940-L12941` → after: `L12869-L12870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12869-L12870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12869-L12870) · [Before (L12940-L12941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12940-L12941)

```diff
-         const tN = this.Qd.pG.PON(this.Qd.cW);
-         if (!tN || !this.Qd.RJ.canAltAction) return {
+         const us = this.YZ.JF.xcs(this.YZ.FY);
+         if (!us || !this.YZ.Um.canAltAction) return {
```

#### 1640. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12945` → after: `L12874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12874) · [Before (L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12945)

```diff
-         if (tN.opWrapper.yN) return dN.k.dr("toggleMenu", "inventory"), {
+         if (us.opWrapper.Ss) return Ps.j.bo("toggleMenu", "inventory"), {
```

#### 1641. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12951` → after: `L12880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12880) · [Before (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12951)

```diff
-         if ((0, YN.g)(null === ON || void 0 === ON ? void 0 : ON.typeObj.type) && this.Qd.pG.aON(this.heldItemState.Z2).crouching) return {
+         if ((0, ms.d)(null === ns || void 0 === ns ? void 0 : ns.typeObj.type) && this.YZ.JF.Ucs(this.heldItemState.lX).crouching) return {
```

#### 1642. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12955` → after: `L12884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12884) · [Before (L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12955)

```diff
-         const VN = null !== (NN = this.Qd.fON) && void 0 !== NN ? NN : this.Qd.camera.inN(),
+         const cs = null !== (ss = this.YZ.yns) && void 0 !== ss ? ss : this.YZ.camera.Iws(),
```

#### 1643. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12960` → after: `L12889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12889) · [Before (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12960)

```diff
-             Y5: LN,
+             I9: xs,
```

#### 1644. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12962-L12966` → after: `L12891-L12895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12891-L12895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12891-L12895) · [Before (L12962-L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12962-L12966)

```diff
-           } = this.pickActionHelper.doPickAction(VN, HN.d.entityInteractReach),
-           jN = null === (nN = this.Qd.atN) || void 0 === nN ? void 0 : nN.EnN,
-           TN = null === (eN = this.Qd.atN) || void 0 === eN ? void 0 : eN.position,
-           hN = null !== uN && void 0 !== uN ? uN : null,
-           RN = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Qd.cW, null === TN || void 0 === TN ? void 0 : TN[0], null === TN || void 0 === TN ? void 0 : TN[1], null === TN || void 0 === TN ? void 0 : TN[2], jN ? (0, KN.h)(jN) : "Air", hN);
+           } = this.pickActionHelper.doPickAction(cs, bs.i.entityInteractReach),
+           ks = null === (ws = this.YZ.Kns) || void 0 === ws ? void 0 : ws.nGs,
+           Qs = null === (Gs = this.YZ.Kns) || void 0 === Gs ? void 0 : Gs.position,
+           Ms = null !== Es && void 0 !== Es ? Es : null,
+           ls = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.YZ.FY, null === Qs || void 0 === Qs ? void 0 : Qs[0], null === Qs || void 0 === Qs ? void 0 : Qs[1], null === Qs || void 0 === Qs ? void 0 : Qs[2], ks ? (0, Ks.e)(ks) : "Air", Ms);
```

#### 1645. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12978` → after: `L12907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12907) · [Before (L12978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12978)

```diff
-       FuN() {
+       TEs() {
```

#### 1646. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12987` → after: `L12916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12916) · [Before (L12987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L12987)

```diff
-         nN <= 1.2 && NN > 1.2 ? (this.Qd.camera.mNN = 0, this.Qd.camera.ENN = 0, this.itemZoomer.forceXyOffsetToZero(), this.EdN()) : 0 === nN && (this.itemZoomer.forceXyOffsetToZero(), this.EdN()), nN > .001 && NN < .001 && (this.Qd.camera.mNN = 1.2, this.EdN())
+         ws <= 1.2 && ss > 1.2 ? (this.YZ.camera.nws = 0, this.YZ.camera.uws = 0, this.itemZoomer.forceXyOffsetToZero(), this.aUs()) : 0 === ws && (this.itemZoomer.forceXyOffsetToZero(), this.aUs()), ws > .001 && ss < .001 && (this.YZ.camera.nws = 1.2, this.aUs())
```

#### 1647. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13003` → after: `L12932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12932) · [Before (L13003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13003)

```diff
-         dN.k.unsubscribe(this._modelLoadedSub), this.heldItemState.Z2 === this.Qd.cW && JN.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.Qd.pG.SON(this.heldItemState.Z2)
+         Ps.j.unsubscribe(this._modelLoadedSub), this.heldItemState.lX === this.YZ.FY && rs.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.YZ.JF.Jcs(this.heldItemState.lX)
```

#### 1648. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13006` → after: `L12935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12935) · [Before (L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13006)

```diff
-         dN.k.unsubscribe(this._newBloxdSub)
+         Ps.j.unsubscribe(this._newBloxdSub)
```

#### 1649. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13009` → after: `L12938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12938) · [Before (L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13009)

```diff
-         if (this.mdN(), this._doneFirstMeshSetup) return;
+         if (this.fUs(), this._doneFirstMeshSetup) return;
```

#### 1650. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13011-L13013` → after: `L12940-L12942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12940-L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12940-L12942) · [Before (L13011-L13013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13011-L13013)

```diff
-         const NN = this.heldItemState.Z2;
-         this.Qd.pG.SON(NN) || (this._modelLoadedSub = dN.k.subscribe(`lifeformSetupFinished|${NN}`, (() => {
-           this.mdN()
+         const ss = this.heldItemState.lX;
+         this.YZ.JF.Jcs(ss) || (this._modelLoadedSub = Ps.j.subscribe(`lifeformSetupFinished|${ss}`, (() => {
+           this.fUs()
```

#### 1651. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13024` → after: `L12953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12953) · [Before (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13024)

```diff
-         return null === NN || this.Qd.Ir.Fq.has(NN) ? NN : (this.thirdPersonThinObjectId = null, null)
+         return null === ss || this.YZ.Vo.lN.has(ss) ? ss : (this.thirdPersonThinObjectId = null, null)
```

#### 1652. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13028-L13031` → after: `L12957-L12960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12957-L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12957-L12960) · [Before (L13028-L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13028-L13031)

```diff
-           pr: nN
-         } = this.thirdPersonPose, eN = nN.x * this.heldPoseScaleY() * nN.z < 0, tN = NN.thinInstMgr.getNodeWorldMatrix(NN.Yq, NN.nodeIndex).determinant() < 0, ON = (0, TN.f)(eN, tN);
-         if (this.thirdPersonFlippedWinding === ON && this.thirdPersonAttachedToId === NN.Yq && this.thirdPersonAttachedToNode === NN.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
-         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = ON, this.thirdPersonAttachedToId = NN.Yq, this.thirdPersonAttachedToNode = NN.nodeIndex;
+           Ro: ws
+         } = this.thirdPersonPose, Gs = ws.x * this.heldPoseScaleY() * ws.z < 0, us = ss.thinInstMgr.getNodeWorldMatrix(ss.mN, ss.nodeIndex).determinant() < 0, ns = (0, Qs.f)(Gs, us);
+         if (this.thirdPersonFlippedWinding === ns && this.thirdPersonAttachedToId === ss.mN && this.thirdPersonAttachedToNode === ss.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
+         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = ns, this.thirdPersonAttachedToId = ss.mN, this.thirdPersonAttachedToNode = ss.nodeIndex;
```

#### 1653. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13037-L13038` → after: `L12966-L12967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12966-L12967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12966-L12967) · [Before (L13037-L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13037-L13038)

```diff
-           const eN = this.Qd.Ir.Fq;
-           VN === this.thirdPersonRequestId && eN.has(NN.Yq) ? (this.thirdPersonThinObjectId = nN, eN.attachThinObject(nN, NN.Yq, NN.nodeIndex), eN.set(nN, "aOpacity", (0, hN.holderAttachmentOpacity)(this.Qd, this.heldItemState.Z2)), (0, hN.invalidateAttachmentProximityFade)(this. … [truncated]
+           const Gs = this.YZ.Vo.lN;
+           cs === this.thirdPersonRequestId && Gs.has(ss.mN) ? (this.thirdPersonThinObjectId = ws, Gs.attachThinObject(ws, ss.mN, ss.nodeIndex), Gs.set(ws, "aOpacity", (0, Ms.holderAttachmentOpacity)(this.YZ, this.heldItemState.lX)), (0, Ms.invalidateAttachmentProximityFade)(this. … [truncated]
```

#### 1654. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13042` → after: `L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12971) · [Before (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13042)

```diff
-         return TN.e * this.thirdPersonPose.pr.y
+         return Qs.e * this.thirdPersonPose.Ro.y
```

#### 1655. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13048` → after: `L12977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12977) · [Before (L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13048)

```diff
-         const nN = this.Qd.Ir.Fq,
+         const ws = this.YZ.Vo.lN,
```

#### 1656. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13052` → after: `L12981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12981) · [Before (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13052)

```diff
-             pr: ON,
+             Ro: ns,
```

#### 1657. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13061` → after: `L12990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12990) · [Before (L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13061)

```diff
-           } = (0, RN.d)(eN, uN ? VN : tN, KN, this.typeObj.heldModelOffsetY());
+           } = (0, ls.e)(Gs, Es ? cs : us, Ks, this.typeObj.heldModelOffsetY());
```

#### 1658. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13067` → after: `L12996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R12996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L12996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L12996) · [Before (L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13067)

```diff
-         null !== NN && (this.Qd.Ir.Fq.delete(NN), this.thirdPersonThinObjectId = null)
+         null !== ss && (this.YZ.Vo.lN.delete(ss), this.thirdPersonThinObjectId = null)
```

#### 1659. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13071` → after: `L13000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13000) · [Before (L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13071)

```diff
-           Qd: NN,
+           YZ: ss,
```

#### 1660. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13074-L13076` → after: `L13003-L13005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13003-L13005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13003-L13005) · [Before (L13074-L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13074-L13076)

```diff
-         if (!NN.pG.uON(nN.Z2, "humanoidMesh")) return null;
-         const eN = NN.pG.RVN(nN.Z2),
-           tN = NN.Ir.Fq,
+         if (!ss.JF.gns(ws.lX, "humanoidMesh")) return null;
+         const Gs = ss.JF.vcs(ws.lX),
+           us = ss.Vo.lN,
```

#### 1661. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13078` → after: `L13007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13007) · [Before (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13078)

```diff
-             Yq: ON
+             mN: ns
```

#### 1662. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13085` → after: `L13014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13014) · [Before (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13085)

```diff
-           Yq: ON,
+           mN: ns,
```

#### 1663. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13094` → after: `L13023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13023) · [Before (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13094)

```diff
-           Yq: NN.Yq,
+           mN: ss.mN,
```

#### 1664. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13099` → after: `L13028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13028) · [Before (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13099)

```diff
-           Qd: nN,
+           YZ: ws,
```

#### 1665. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13102-L13104` → after: `L13031-L13033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13031-L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13031-L13033) · [Before (L13102-L13104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13102-L13104)

```diff
-         if (!nN.pG.uON(eN.Z2, "fourLeggedMesh")) return null;
-         const tN = nN.pG.XVN(eN.Z2),
-           ON = nN.Ir.Fq,
+         if (!ws.JF.gns(Gs.lX, "fourLeggedMesh")) return null;
+         const us = ws.JF.Ycs(Gs.lX),
+           ns = ws.Vo.lN,
```

#### 1666. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13106` → after: `L13035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13035) · [Before (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13106)

```diff
-             Yq: VN
+             mN: cs
```

#### 1667. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13113` → after: `L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13042) · [Before (L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13113)

```diff
-           Yq: VN,
+           mN: cs,
```

#### 1668. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13119` → after: `L13048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13048) · [Before (L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13119)

```diff
-         if (!this.Qd.Ir.NT) return;
+         if (!this.YZ.Vo.Jq) return;
```

#### 1669. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13121` → after: `L13050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13050) · [Before (L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13121)

```diff
-         if (null !== NN) return void this.Qd.Ir.Fq.set(NN, "aLightLevels", this.heldItemLightLevels());
+         if (null !== ss) return void this.YZ.Vo.lN.set(ss, "aLightLevels", this.heldItemLightLevels());
```

#### 1670. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13124-L13126` → after: `L13053-L13055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13053-L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13053-L13055) · [Before (L13124-L13126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13124-L13126)

```diff
-         if (this.lightTargetsForMesh !== nN && (this.lightTargetsForMesh = nN, this.pfN = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
-           const NN = (0, FN.l)(nN);
-           for (const nN of NN) nN.r_ && "aLightLevels" in nN.r_ && this.pfN.push(nN);
+         if (this.lightTargetsForMesh !== ws && (this.lightTargetsForMesh = ws, this.Fos = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
+           const ss = (0, os.i)(ws);
+           for (const ws of ss) ws.U_ && "aLightLevels" in ws.U_ && this.Fos.push(ws);
```

#### 1671. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13129` → after: `L13058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13058) · [Before (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13129)

```diff
-         if (0 === this.pfN.length) return;
+         if (0 === this.Fos.length) return;
```

#### 1672. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13131` → after: `L13060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13060) · [Before (L13131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13131)

```diff
-         for (const tN of this.pfN)(0, FN.s)(tN, eN)
+         for (const us of this.Fos)(0, os.m)(us, Gs)
```

#### 1673. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13134` → after: `L13063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13063) · [Before (L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13134)

```diff
-         return this.Qd.pG.HVN(this.heldItemState.Z2)._lightLevels
+         return this.YZ.JF.Tcs(this.heldItemState.lX)._lightLevels
```

#### 1674. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13138` → after: `L13067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13067) · [Before (L13138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13138)

```diff
-   42577: (NN, nN, eN) => {
+   42339: (ss, ws, Gs) => {
```

#### 1675. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13143` → after: `L13071-L13072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13071-L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13071-L13072) · [Before (L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13143)

```diff
-       g: () => uN
+       i: () => xs,
+       m: () => Es
```

#### 1676. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13145-L13147` → after: `L13074-L13076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13074-L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13074-L13076) · [Before (L13145-L13147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13145-L13147)

```diff
-     var tN = eN(41252),
-       ON = eN(41688),
-       VN = eN(6433);
+     var us = Gs(41090),
+       ns = Gs(41487),
+       cs = Gs(6285);
```

#### 1677. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13151-L13153` → after: `L13080-L13082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13080-L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13080-L13082) · [Before (L13151-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13151-L13153)

```diff
-         position: new tN.AB,
-         rotation: new tN.AB,
-         pr: new tN.AB,
+         position: new us.AP,
+         rotation: new us.AP,
+         Ro: new us.AP,
```

#### 1678. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13158-L13160` → after: `L13087-L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13087-L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13087-L13089) · [Before (L13158-L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13158-L13160)

```diff
-     const KN = new tN.AB(-.18, -.66, .48),
-       HN = new tN.AB(.4, 1.25, Math.PI + .9),
-       FN = new tN.AB(-.12, .12, .12),
+     const Ks = new us.AP(-.18, -.66, .48),
+       bs = new us.AP(.4, 1.25, Math.PI + .9),
+       os = new us.AP(-.12, .12, .12),
```

#### 1679. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13166` → after: `L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13095) · [Before (L13166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13166)

```diff
-       return tN.Matrix.RotationYawPitchRollToRef(NN.y, NN.x, NN.z, fN), tN.Matrix.RotationYawPitchRollToRef(nN[1], nN[0], nN[2], rN), ON.e.matMulToRef(rN, fN, dN), tN.Quaternion.FromRotationMatrixToRef(dN, eN)
+       return us.Matrix.RotationYawPitchRollToRef(ss.y, ss.x, ss.z, Zs), us.Matrix.RotationYawPitchRollToRef(ws[1], ws[0], ws[2], Us), ns.b.matMulToRef(Us, Zs, Ps), us.Quaternion.FromRotationMatrixToRef(Ps, Gs)
```

#### 1680. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13178` → after: `L13107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13107) · [Before (L13178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13178)

```diff
-         pr: uN
+         Ro: Es
```

#### 1681. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13180-L13182` → after: `L13109-L13111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13109-L13111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13109-L13111) · [Before (L13180-L13182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13180-L13182)

```diff
-       if (eN.usesQuaternion = !1, "Gun" === NN.type) return tN.bS(KN), ON.bS(HN), void uN.bS(FN);
-       const [fN, rN, dN] = null !== nN && void 0 !== nN ? nN : [0, 0, 0], LN = (0, VN.c)(NN.type), jN = LN ? 2.25 : 1.35, TN = LN ? 0 : .08;
-       if ("TwoDTool" === NN.type || NN.holdAsAiming) tN.RtN(fN, -.48 + rN, .24 + dN + TN), uN.RtN(.19 * jN, -.19 * jN, .19 * jN), NN.holdAsAiming ? ON.RtN(.4 + Math.PI, 1.25, Math.PI / 2) : ON.RtN(Math.PI, Math.PI / 2, .35 * Math.PI);
+       if (Gs.usesQuaternion = !1, "Gun" === ss.type) return us.iW(Ks), ns.iW(bs), void Es.iW(os);
+       const [Zs, Us, Ps] = null !== ws && void 0 !== ws ? ws : [0, 0, 0], xs = (0, cs.c)(ss.type), ks = xs ? 2.25 : 1.35, Qs = xs ? 0 : .08;
+       if ("TwoDTool" === ss.type || ss.holdAsAiming) us.Hus(Zs, -.48 + Us, .24 + Ps + Qs), Es.Hus(.19 * ks, -.19 * ks, .19 * ks), ss.holdAsAiming ? ns.Hus(.4 + Math.PI, 1.25, Math.PI / 2) : ns.Hus(Math.PI, Math.PI / 2, .35 * Math.PI);
```

#### 1682. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13184` → after: `L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13113) · [Before (L13184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13184)

```diff
-         tN.RtN(fN, -.72 + rN, .18 + dN + TN);
+         us.Hus(Zs, -.72 + Us, .18 + Ps + Qs);
```

#### 1683. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13186` → after: `L13115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13115) · [Before (L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13186)

```diff
-         uN.RtN(NN, NN, NN), ON.RtN(LN ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
+         Es.Hus(ss, ss, ss), ns.Hus(xs ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
```

#### 1684. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13191` → after: `L13120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13120) · [Before (L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13191)

```diff
-   42575: (NN, nN, eN) => {
+   42337: (ss, ws, Gs) => {
```

#### 1685. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13193` → after: `L13122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13122) · [Before (L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13193)

```diff
-       d: () => uN
+       e: () => Es
```

#### 1686. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13195` → after: `L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13124) · [Before (L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13195)

```diff
-     var tN = eN(41252);
+     var us = Gs(41090);
```

#### 1687. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13197` → after: `L13126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13126) · [Before (L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13197)

```diff
-       VN = new tN.AB;
+       cs = new us.AP;
```

#### 1688. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13201` → after: `L13130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13130) · [Before (L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13201)

```diff
-       const KN = nN instanceof tN.Quaternion ? nN : tN.Quaternion.RotationYawPitchRollToRef(nN.y, nN.x, nN.z, ON);
+       const Ks = ws instanceof us.Quaternion ? ws : us.Quaternion.RotationYawPitchRollToRef(ws.y, ws.x, ws.z, ns);
```

#### 1689. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13205` → after: `L13134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13134) · [Before (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13205)

```diff
-   41246: (NN, nN, eN) => {
+   41076: (ss, ws, Gs) => {
```

#### 1690. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13215-L13219` → after: `L13144-L13148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13144-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13144-L13148) · [Before (L13215-L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13215-L13219)

```diff
-     var tN = eN(41249),
-       ON = eN(3125),
-       VN = eN(742),
-       uN = eN(423),
-       KN = eN(27);
+     var us = Gs(41084),
+       ns = Gs(2998),
+       cs = Gs(701),
+       Es = Gs(394),
+       Ks = Gs(25);
```

#### 1691. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13234` → after: `L13163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13163) · [Before (L13234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13234)

```diff
-         if (null !== ON.Yq)
+         if (null !== ns.mN)
```

#### 1692. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13243` → after: `L13172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13172) · [Before (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13243)

```diff
-         if (null === ON.Yq || null === (tN = ON.hideOnArmourPartsEquip) || void 0 === tN || !tN.length) continue;
+         if (null === ns.mN || null === (us = ns.hideOnArmourPartsEquip) || void 0 === us || !us.length) continue;
```

#### 1693. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13245-L13256` → after: `L13174-L13185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13174-L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13174-L13185) · [Before (L13245-L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13245-L13256)

```diff
-         NN.setVisibility(ON.Yq, !VN)
-       }
-     }
-     var rN = eN(41672),
-       dN = eN(3064),
-       LN = eN(448),
-       BN = eN(41325),
-       jN = eN(41506),
-       TN = eN(41711),
-       hN = eN(41782),
-       RN = eN(41786),
-       XN = eN(1546);
+         ss.setVisibility(ns.mN, !cs)
+       }
+     }
+     var Us = Gs(41472),
+       Ps = Gs(2930),
+       xs = Gs(418),
+       qs = Gs(41159),
+       ks = Gs(41295),
+       Qs = Gs(41510),
+       Ms = Gs(41570),
+       ls = Gs(41572),
+       Cs = Gs(1510);
```

#### 1694. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13261` → after: `L13190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13190) · [Before (L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13261)

```diff
-         jr: !1
+         Uo: !1
```

#### 1695. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13266` → after: `L13195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13195) · [Before (L13266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13266)

```diff
-         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.Z2 = void 0
+         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.lX = void 0
```

#### 1696. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13274` → after: `L13203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13203) · [Before (L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13274)

```diff
-       } = tN, uN = (0, jN.n)(ON, VN);
+       } = us, Es = (0, ks.l)(ns, cs);
```

#### 1697. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13276` → after: `L13205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13205) · [Before (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13276)

```diff
-       const KN = (0, BN.l)(ON, VN);
+       const Ks = (0, qs.j)(ns, cs);
```

#### 1698. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13281` → after: `L13210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13210) · [Before (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13281)

```diff
-       (0, jN.k)(NN, nN, eN, tN).then((NN => {
+       (0, ks.j)(ss, ws, Gs, us).then((ss => {
```

#### 1699. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13283-L13285` → after: `L13212-L13214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13212-L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13212-L13214) · [Before (L13283-L13285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13283-L13285)

```diff
-           const tN = (0, ON.g)(),
-             VN = tN.Ir.Fq,
-             uN = tN.pG.Aq(tN.pG.names.meshAttachments);
+           const us = (0, ns.i)(),
+             cs = us.Vo.lN,
+             Es = us.JF.iN(us.JF.names.meshAttachments);
```

#### 1700. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13288` → after: `L13217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13217) · [Before (L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13288)

```diff
-             const uN = null !== (KN = null === (HN = tN.pG.SON(ON.Z2)) || void 0 === HN ? void 0 : HN.Yq) && void 0 !== KN ? KN : null;
+             const Es = null !== (Ks = null === (bs = us.JF.Jcs(ns.lX)) || void 0 === bs ? void 0 : bs.mN) && void 0 !== Ks ? Ks : null;
```

#### 1701. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13290` → after: `L13219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13219) · [Before (L13290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13290)

```diff
-               for (const tN of ON.attachments) tN.modelGlb === nN && tN.texture === eN && null === tN.Yq && GN(ON, uN, NN, tN);
+               for (const us of ns.attachments) us.modelGlb === ws && us.texture === Gs && null === us.mN && Os(ns, Es, ss, us);
```

#### 1702. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13292` → after: `L13221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13221) · [Before (L13292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13292)

```diff
-             } else console.error(`Loaded ${(0,BN.l)(nN,eN)} but theres no thinObjectId ${uN} for parent entity ${ON.Z2}`)
+             } else console.error(`Loaded ${(0,qs.j)(ws,Gs)} but theres no thinObjectId ${Es} for parent entity ${ns.lX}`)
```

#### 1703. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13298` → after: `L13227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13227) · [Before (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13298)

```diff
-         if (void 0 !== KN) return console.warn(`Failed to load ${nN}, trying again in ${KN} ms:`, ON), void setTimeout((() => {
+         if (void 0 !== Ks) return console.warn(`Failed to load ${ws}, trying again in ${Ks} ms:`, ns), void setTimeout((() => {
```

#### 1704. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13301-L13302` → after: `L13230-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13230-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13230-L13231) · [Before (L13301-L13302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13301-L13302)

```diff
-         console.error(`Failed to load ${nN}:`, ON);
-         const HN = uN ? "jr" : "retried";
+         console.error(`Failed to load ${ws}:`, ns);
+         const bs = Es ? "Uo" : "retried";
```

#### 1705. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13306` → after: `L13235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13235) · [Before (L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13306)

```diff
-           texture: null !== eN && void 0 !== eN ? eN : "",
+           texture: null !== Gs && void 0 !== Gs ? Gs : "",
```

#### 1706. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13310` → after: `L13239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13239) · [Before (L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13310)

```diff
-         console.error(`Failed to attach ${nN}:`, NN)
+         console.error(`Failed to attach ${ws}:`, ss)
```

#### 1707. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13316-L13318` → after: `L13245-L13247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13245-L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13245-L13247) · [Before (L13316-L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13316-L13318)

```diff
-       const KN = (0, ON.g)(),
-         HN = KN.Ir.Fq,
-         FN = `${(0,BN.l)(tN.modelGlb,tN.texture)}|${tN.modelNode}`;
+       const Ks = (0, ns.i)(),
+         bs = Ks.Vo.lN,
+         os = `${(0,qs.j)(us.modelGlb,us.texture)}|${us.modelNode}`;
```

#### 1708. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13321` → after: `L13250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13250) · [Before (L13321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13321)

```diff
-         if (!NN) return void console.error(`Node ${tN.modelNode} not found in container ${tN.modelGlb}`);
+         if (!ss) return void console.error(`Node ${us.modelNode} not found in container ${us.modelGlb}`);
```

#### 1709. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13332-L13333` → after: `L13261-L13262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13261-L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13261-L13262) · [Before (L13332-L13333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13332-L13333)

```diff
-         }), (0, dN.u)(tN) && (0, BN.r)(eN), HN.setPickableForType(FN, !0);
-         for (const nN of [NN, ...NN.getChildMeshes()]) nN.material && KN.Ir.mq(nN)
+         }), (0, Ps.v)(us) && (0, qs.t)(Gs), bs.setPickableForType(os, !0);
+         for (const ws of [ss, ...ss.getChildMeshes()]) ws.material && Ks.Vo.dN(ws)
```

#### 1710. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13340-L13342` → after: `L13269-L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13269-L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13269-L13271) · [Before (L13340-L13342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13340-L13342)

```diff
-       const YN = KN.WT[KN.cW][XN];
-       if (HN.setRenderingGroupId(fN, null !== (VN = null === YN || void 0 === YN ? void 0 : YN.zIndex) && void 0 !== VN ? VN : 0), null !== YN && void 0 !== YN && YN.overlayColour) {
-         const [NN, nN, eN] = (0, LN.ab)(YN.overlayColour);
+       const ms = Ks.Kk[Ks.FY][Cs];
+       if (bs.setRenderingGroupId(Zs, null !== (cs = null === ms || void 0 === ms ? void 0 : ms.zIndex) && void 0 !== cs ? cs : 0), null !== ms && void 0 !== ms && ms.overlayColour) {
+         const [ss, ws, Gs] = (0, xs.U)(ms.overlayColour);
```

#### 1711. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13345-L13346` → after: `L13274-L13275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13274-L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13274-L13275) · [Before (L13345-L13346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13345-L13346)

```diff
-       const gN = KN.pG.HVN(XN);
-       if (HN.set(fN, "aLightLevels", null !== (uN = null === gN || void 0 === gN ? void 0 : gN._lightLevels) && void 0 !== uN ? uN : rN.e), tN.overlayColour) {
+       const gs = Ks.JF.Tcs(Cs);
+       if (bs.set(Zs, "aLightLevels", null !== (Es = null === gs || void 0 === gs ? void 0 : gs._lightLevels) && void 0 !== Es ? Es : Us.c), us.overlayColour) {
```

#### 1712. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13350` → after: `L13279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13279) · [Before (L13350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13350)

```diff
-       if (tN.Yq = fN, void 0 !== tN.animation) {
+       if (us.mN = Zs, void 0 !== us.animation) {
```

#### 1713. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13352` → after: `L13281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13281) · [Before (L13352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13352)

```diff
-         void 0 === nN && (nN = TN.c.fromRests(HN, FN, tN.animation, (0, TN.o)(HN, fN)), iN.set(FN, nN)), tN.clipPose = nN, null !== nN && NN.animatedAttachments.push(tN)
+         void 0 === ws && (ws = Qs.d.fromRests(bs, os, us.animation, (0, Qs.o)(bs, Zs)), Ds.set(os, ws)), us.clipPose = ws, null !== ws && ss.animatedAttachments.push(us)
```

#### 1714. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13357` → after: `L13286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13286) · [Before (L13357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13357)

```diff
-       const tN = NN.pG.getState(nN, NN.pG.names.meshAttachments);
+       const us = ss.JF.getState(ws, ss.JF.names.meshAttachments);
```

#### 1715. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13359` → after: `L13288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13288) · [Before (L13359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13359)

```diff
-         for (const ON of tN.attachments) null !== ON.Yq && NN.Ir.Fq.setPickable(ON.Yq, eN)
+         for (const ns of us.attachments) null !== ns.mN && ss.Vo.lN.setPickable(ns.mN, Gs)
```

#### 1716. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13367-L13369` → after: `L13296-L13298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13296-L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13296-L13298) · [Before (L13367-L13369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13367-L13369)

```diff
-         sG: function(nN, eN) {
-           eN.zIndexSub = KN.k.subscribe(`otherEntitySettingsClientifiedEId|${nN}|zIndex`, (nN => {
-             for (const tN of eN.attachments) null !== tN.Yq && NN.Ir.Fq.setRenderingGroupId(tN.Yq, nN)
+         uF: function(ws, Gs) {
+           Gs.zIndexSub = Ks.j.subscribe(`otherEntitySettingsClientifiedEId|${ws}|zIndex`, (ws => {
+             for (const us of Gs.attachments) null !== us.mN && ss.Vo.lN.setRenderingGroupId(us.mN, ws)
```

#### 1717. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13372-L13374` → after: `L13301-L13303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13301-L13303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13301-L13303) · [Before (L13372-L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13372-L13374)

```diff
-         FQ: function(nN, eN) {
-           KN.k.unsubscribe(eN.zIndexSub);
-           const tN = NN.Ir.Fq;
+         uL: function(ws, Gs) {
+           Ks.j.unsubscribe(Gs.zIndexSub);
+           const us = ss.Vo.lN;
```

#### 1718. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13376-L13377` → after: `L13305-L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13305-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13305-L13306) · [Before (L13376-L13377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13376-L13377)

```diff
-             if (null !== NN.Yq && tN.has(NN.Yq)) try {
-               tN.delete(NN.Yq)
+             if (null !== ss.mN && us.has(ss.mN)) try {
+               us.delete(ss.mN)
```

#### 1719. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13379` → after: `L13308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13308) · [Before (L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13379)

```diff
-               console.error(`Failed to cleanup attachment ${NN.Yq} of entity ${nN}:`, ON.stack)
+               console.error(`Failed to cleanup attachment ${ss.mN} of entity ${ws}:`, ns.stack)
```

#### 1720. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13383` → after: `L13312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13312) · [Before (L13383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13383)

```diff
-         vG: function(nN, eN) {
+         jF: function(ws, Gs) {
```

#### 1721. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13387-L13388` → after: `L13316-L13317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13316-L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13316-L13317) · [Before (L13387-L13388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13387-L13388)

```diff
-             const nN = null !== (ON = null === (VN = NN.pG.SON(uN.Z2)) || void 0 === VN ? void 0 : VN.Yq) && void 0 !== ON ? ON : null;
-             null === nN || (0, tN.pausesOutOfView)(NN, uN.Z2, nN) || yN(NN, uN)
+             const ws = null !== (ns = null === (cs = ss.JF.Jcs(Es.lX)) || void 0 === cs ? void 0 : cs.mN) && void 0 !== ns ? ns : null;
+             null === ws || (0, us.pausesOutOfView)(ss, Es.lX, ws) || Hs(ss, Es)
```

#### 1722. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13395` → after: `L13324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13324) · [Before (L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13395)

```diff
-       const eN = NN.pG.getState(nN, NN.pG.names.meshAttachments);
+       const Gs = ss.JF.getState(ws, ss.JF.names.meshAttachments);
```

#### 1723. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13400-L13402` → after: `L13329-L13331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13329-L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13329-L13331) · [Before (L13400-L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13400-L13402)

```diff
-       const eN = NN.Ir.Fq,
-         tN = NN.Yk / 1e3;
-       for (const ON of nN.animatedAttachments) ON.clipPose.write(eN, ON.Yq, tN)
+       const Gs = ss.Vo.lN,
+         us = ss.QV / 1e3;
+       for (const ns of ws.animatedAttachments) ns.clipPose.write(Gs, ns.mN, us)
```

#### 1724. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13406` → after: `L13335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13335) · [Before (L13406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13406)

```diff
-       const tN = NN.pG.getState(nN, NN.pG.names.meshAttachments);
+       const us = ss.JF.getState(ws, ss.JF.names.meshAttachments);
```

#### 1725. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13409` → after: `L13338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13338) · [Before (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13409)

```diff
-           if (ON.Yq === eN) return !0;
+           if (ns.mN === Gs) return !0;
```

#### 1726. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13415` → after: `L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13344) · [Before (L13415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13415)

```diff
-       return pN(NN, nN, null !== (tN = eN.attachments) && void 0 !== tN ? tN : [])
+       return ts(ss, ws, null !== (us = Gs.attachments) && void 0 !== us ? us : [])
```

#### 1727. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13424-L13427` → after: `L13353-L13356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13353-L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13353-L13356) · [Before (L13424-L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13424-L13427)

```diff
-       if ((0, VN.G)(NN)) return console.error("Cannot update mesh attachments for invalid eId", NN), tN;
-       const KN = (0, ON.g)(),
-         HN = KN.pG.SON(NN);
-       if (!HN) return console.error(`Cannot update mesh attachments for entity ${NN} as it has no mesh`), tN;
+       if ((0, cs.H)(ss)) return console.error("Cannot update mesh attachments for invalid eId", ss), us;
+       const Ks = (0, ns.i)(),
+         bs = Ks.JF.Jcs(ss);
+       if (!bs) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no mesh`), us;
```

#### 1728. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13429` → after: `L13358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13358) · [Before (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13429)

```diff
-         Yq: FN
+         mN: os
```

#### 1729. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13431-L13434` → after: `L13360-L13363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13360-L13363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13360-L13363) · [Before (L13431-L13434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13431-L13434)

```diff
-       if (null === FN) return console.error(`Cannot update mesh attachments for entity ${NN} as it has no thinObjectId`), tN;
-       const rN = KN.pG.getState(NN, KN.pG.names.meshAttachments);
-       if (!rN) return console.error(`Cannot update mesh attachments for entity ${NN} as it has no meshAttachments component`), tN;
-       for (const ON of rN.attachments)(0, uN.ab)(ON.owners, nN);
+       if (null === os) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no thinObjectId`), us;
+       const Us = Ks.JF.getState(ss, Ks.JF.names.meshAttachments);
+       if (!Us) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no meshAttachments component`), us;
+       for (const ns of Us.attachments)(0, Es.fb)(ns.owners, ws);
```

#### 1730. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13441` → after: `L13370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13370) · [Before (L13441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13441)

```diff
-               tN.owners.push(eN), IN(NN, tN.Yq, uN.overlayColour), ON = !0;
+               us.owners.push(Gs), Ws(ss, us.mN, Es.overlayColour), ns = !0;
```

#### 1731. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13447` → after: `L13376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13376) · [Before (L13447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13447)

```diff
-             Yq: null,
+             mN: null,
```

#### 1732. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13452` → after: `L13381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13381) · [Before (L13452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13452)

```diff
-         return fN(NN.Ir.Fq, tN, nN.attachments), VN
+         return Zs(ss.Vo.lN, us, ws.attachments), cs
```

#### 1733. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13454` → after: `L13383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13383) · [Before (L13454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13454)

```diff
-       const dN = KN.Ir.Fq;
+       const Ps = Ks.Vo.lN;
```

#### 1734. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13457` → after: `L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13386) · [Before (L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13457)

```diff
-         0 === NN.owners.length && (null !== NN.Yq && dN.delete(NN.Yq), (0, uN.ab)(rN.attachments, NN), null !== NN.clipPose && (0, uN.ab)(rN.animatedAttachments, NN), ON--)
+         0 === ss.owners.length && (null !== ss.mN && Ps.delete(ss.mN), (0, Es.fb)(Us.attachments, ss), null !== ss.clipPose && (0, Es.fb)(Us.animatedAttachments, ss), ns--)
```

#### 1735. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13464-L13465` → after: `L13393-L13394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13393-L13394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13393-L13394) · [Before (L13464-L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13464-L13465)

```diff
-       const eN = (0, ON.g)(),
-         tN = eN.pG.getState(NN, eN.pG.names.meshAttachments);
+       const Gs = (0, ns.i)(),
+         us = Gs.JF.getState(ss, Gs.JF.names.meshAttachments);
```

#### 1736. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13467-L13468` → after: `L13396-L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13396-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13396-L13397) · [Before (L13467-L13468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13467-L13468)

```diff
-       const uN = null === (nN = eN.pG.SON(NN)) || void 0 === nN ? void 0 : nN.Yq;
-       (0, VN.G)(uN) || fN(eN.Ir.Fq, uN, tN.attachments)
+       const Es = null === (ws = Gs.JF.Jcs(ss)) || void 0 === ws ? void 0 : ws.mN;
+       (0, cs.H)(Es) || Zs(Gs.Vo.lN, Es, us.attachments)
```

#### 1737. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13473` → after: `L13402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13402) · [Before (L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13473)

```diff
-       const tN = NN.Ir.Fq;
+       const us = ss.Vo.lN;
```

#### 1738. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13480` → after: `L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13409) · [Before (L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13480)

```diff
-   41821: (NN, nN, eN) => {
+   41609: (ss, ws, Gs) => {
```

#### 1739. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13488-L13493` → after: `L13417-L13422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13417-L13422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13417-L13422) · [Before (L13488-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13488-L13493)

```diff
-     var tN = eN(3125),
-       ON = eN(2378),
-       VN = eN(448),
-       uN = eN(41839),
-       KN = eN(41835),
-       HN = eN(456),
+     var us = Gs(2998),
+       ns = Gs(2269),
+       cs = Gs(418),
+       Es = Gs(41621),
+       Ks = Gs(41617),
+       bs = Gs(431),
```

#### 1740. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13495-L13497` → after: `L13424-L13426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13424-L13426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13424-L13426) · [Before (L13495-L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13495-L13497)

```diff
-       fN = eN(41793),
-       rN = eN(41249),
-       dN = eN(41830);
+       Zs = Gs(41579),
+       Us = Gs(41084),
+       Ps = Gs(41611);
```

#### 1741. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13501` → after: `L13430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13430) · [Before (L13501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13501)

```diff
-         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
+         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
```

#### 1742. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13510` → after: `L13439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13439) · [Before (L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13510)

```diff
-         sG: function(NN, nN) {
+         uF: function(ss, ws) {
```

#### 1743. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13518-L13519` → after: `L13447-L13448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13447-L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13447-L13448) · [Before (L13518-L13519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13518-L13519)

```diff
-         FQ: null,
-         vG: function(nN, eN) {
+         uL: null,
+         jF: function(ws, Gs) {
```

#### 1744. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13523` → after: `L13452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13452) · [Before (L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13523)

```diff
-             const eN = NN.pG.SON(VN.Z2);
+             const Gs = ss.JF.Jcs(cs.lX);
```

#### 1745. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13525` → after: `L13454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13454) · [Before (L13525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13525)

```diff
-               VN.Sr = !1;
+               cs.po = !1;
```

#### 1746. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13529` → after: `L13458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13458) · [Before (L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13529)

```diff
-               nuN: uN
+               yEs: Es
```

#### 1747. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13531-L13532` → after: `L13460-L13461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13460-L13461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13460-L13461) · [Before (L13531-L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13531-L13532)

```diff
-             if (!(null !== (tN = null === uN || void 0 === uN ? void 0 : uN.euN) && void 0 !== tN ? tN : null === (ON = eN.mesh) || void 0 === ON ? void 0 : ON.isEnabled())) {
-               VN.Sr = !1;
+             if (!(null !== (us = null === Es || void 0 === Es ? void 0 : Es.FEs) && void 0 !== us ? us : null === (ns = Gs.mesh) || void 0 === ns ? void 0 : ns.isEnabled())) {
+               cs.po = !1;
```

#### 1748. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13536` → after: `L13465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13465) · [Before (L13536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13536)

```diff
-               Yq: KN
+               mN: Ks
```

#### 1749. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13538` → after: `L13467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13467) · [Before (L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13538)

```diff
-             uN ? VN._thinObjectId !== KN && YN(VN, KN) : VN._rootMesh !== eN.mesh && gN(VN, eN.mesh), uN && (0, rN.pausesOutOfView)(NN, VN.Z2, KN) ? VN.Sr = !0 : XN(NN, VN)
+             Es ? cs._thinObjectId !== Ks && ms(cs, Ks) : cs._rootMesh !== Gs.mesh && gs(cs, Gs.mesh), Es && (0, Us.pausesOutOfView)(ss, cs.lX, Ks) ? cs.po = !0 : Cs(ss, cs)
```

#### 1750. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13545` → after: `L13474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13474) · [Before (L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13545)

```diff
-       nN.Sr && null !== nN._thinObjectId && NN.Ir.Fq.has(nN._thinObjectId) && XN(NN, nN)
+       ws.po && null !== ws._thinObjectId && ss.Vo.lN.has(ws._thinObjectId) && Cs(ss, ws)
```

#### 1751. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13549` → after: `L13478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13478) · [Before (L13549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13549)

```diff
-       const eN = nN.isServerControlled ? nN.serverSetRotation[1] : NN.pG.aON(nN.Z2).heading;
+       const Gs = ws.isServerControlled ? ws.serverSetRotation[1] : ss.JF.Ucs(ws.lX).heading;
```

#### 1752. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13554` → after: `L13483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13483) · [Before (L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13554)

```diff
-       const eN = NN.pG.getState(nN, "meshRotation");
+       const Gs = ss.JF.getState(ws, "meshRotation");
```

#### 1753. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13560-L13566` → after: `L13489-L13495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13489-L13495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13489-L13495) · [Before (L13560-L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13560-L13566)

```diff
-       nN.Sr = !1;
-       const hN = NN.pG.wON(NN.cW),
-         RN = NN.pG.cVN(nN.Z2),
-         XN = nN.Z2 === NN.cW,
-         YN = (0, dN.e)(NN, nN.Z2, RN),
-         gN = NN.pG.aON(NN.cW),
-         JN = NN.pG.aON(nN.Z2),
+       ws.po = !1;
+       const Ms = ss.JF.Vns(ss.FY),
+         ls = ss.JF.uEs(ws.lX),
+         Cs = ws.lX === ss.FY,
+         ms = (0, Ps.c)(ss, ws.lX, ls),
+         gs = ss.JF.Ucs(ss.FY),
+         rs = ss.JF.Ucs(ws.lX),
```

#### 1754. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13569-L13570` → after: `L13498-L13499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13498-L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13498-L13499) · [Before (L13569-L13570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13569-L13570)

```diff
-         const eN = NN.bloxd.getResolvedPhysicsSettings(NN.cW, hN.physicsState);
-         null === eN.fixedHeading && eN.steering && hN._steeringActiveLastTick ? ZN[1] = (0, KN.j)(NN, hN) : ZN[1] = (0, uN.m)(eN, hN.steeringHeading, nN.baseRenderRotation[1] + fN.e.getPlayerFacingHeading(NN))
+         const Gs = ss.bloxd.getResolvedPhysicsSettings(ss.FY, Ms.physicsState);
+         null === Gs.fixedHeading && Gs.steering && Ms._steeringActiveLastTick ? Fs[1] = (0, Ks.l)(ss, Ms) : Fs[1] = (0, Es.r)(Gs, Ms.steeringHeading, ws.baseRenderRotation[1] + Zs.e.getPlayerFacingHeading(ss))
```

#### 1755. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13573-L13575` → after: `L13502-L13504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13502-L13504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13502-L13504) · [Before (L13573-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13573-L13575)

```diff
-         if ((null === RN || void 0 === RN ? void 0 : RN.oVN) && NN.bloxd.getRiddenVehicleEId(RN.yB) === nN.Z2 && null === NN.bloxd.getLifeformType(nN.Z2)) {
-           const NN = ON.e.lerpWeight(LN * nN._accumulatedDt);
-           ZN[1] = nN.renderRotation[1] + VN.d.computeShortestRotation(nN.renderRotation[1], ZN[1]) * NN
+         if ((null === ls || void 0 === ls ? void 0 : ls.nEs) && ss.bloxd.getRiddenVehicleEId(ls.IP) === ws.lX && null === ss.bloxd.getLifeformType(ws.lX)) {
+           const ss = ns.c.lerpWeight(xs * ws._accumulatedDt);
+           Fs[1] = ws.renderRotation[1] + cs.b.computeShortestRotation(ws.renderRotation[1], Fs[1]) * ss
```

#### 1756. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13578-L13579` → after: `L13507-L13508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13507-L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13507-L13508) · [Before (L13578-L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13578-L13579)

```diff
-       const bN = YN ? null !== (eN = null === gN || void 0 === gN ? void 0 : gN.speed) && void 0 !== eN ? eN : 0 : null !== (tN = null === JN || void 0 === JN ? void 0 : JN.speed) && void 0 !== tN ? tN : 0,
-         GN = null !== (HN = null === JN || void 0 === JN ? void 0 : JN.pose) && void 0 !== HN ? HN : "standing",
+       const zs = ms ? null !== (Gs = null === gs || void 0 === gs ? void 0 : gs.speed) && void 0 !== Gs ? Gs : 0 : null !== (us = null === rs || void 0 === rs ? void 0 : rs.speed) && void 0 !== us ? us : 0,
+         Os = null !== (bs = null === rs || void 0 === rs ? void 0 : rs.pose) && void 0 !== bs ? bs : "standing",
```

#### 1757. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13584-L13585` → after: `L13513-L13514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13513-L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13513-L13514) · [Before (L13584-L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13584-L13585)

```diff
-         CN = !(YN && !XN) && !0 === (null === (rN = NN.WT) || void 0 === rN || null === (BN = rN[NN.cW]) || void 0 === BN || null === (jN = BN[nN.Z2]) || void 0 === jN ? void 0 : jN.lockHeadToBody),
-         MN = null !== (TN = NN.pG.getState(nN.Z2, "animator")) && void 0 !== TN ? TN : null;
+         Ts = !(ms && !Cs) && !0 === (null === (Us = ss.Kk) || void 0 === Us || null === (qs = Us[ss.FY]) || void 0 === qs || null === (ks = qs[ws.lX]) || void 0 === ks ? void 0 : ks.lockHeadToBody),
+         hs = null !== (Qs = ss.JF.getState(ws.lX, "animator")) && void 0 !== Qs ? Qs : null;
```

#### 1758. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13594` → after: `L13523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13523) · [Before (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13594)

```diff
-       const VN = (0, tN.g)().Ir.Fq.getNodeNames(nN),
+       const cs = (0, us.i)().Vo.lN.getNodeNames(ws),
```

#### 1759. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13638` → after: `L13567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13567) · [Before (L13638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13638)

```diff
-       let ZN = dN ? 0 : null !== HN && void 0 !== HN ? HN : 0,
+       let Fs = Ps ? 0 : null !== bs && void 0 !== bs ? bs : 0,
```

#### 1760. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13646` → after: `L13575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13575) · [Before (L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13646)

```diff
-           cN = Math.max(cN, null !== (oN = jN[tN].rotationsPerSecond) && void 0 !== oN ? oN : TN)
+           es = Math.max(es, null !== (Bs = ks[us].rotationsPerSecond) && void 0 !== Bs ? Bs : Qs)
```

#### 1761. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13652-L13653` → after: `L13581-L13582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13581-L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13581-L13582) · [Before (L13652-L13653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13652-L13653)

```diff
-           eN = dN ? 0 : null !== HN && void 0 !== HN ? HN : NN.softTolerance,
-           uN = dN ? null : null !== fN && void 0 !== fN ? fN : NN.hardTolerance,
+           Gs = Ps ? 0 : null !== bs && void 0 !== bs ? bs : ss.softTolerance,
+           Es = Ps ? null : null !== Zs && void 0 !== Zs ? Zs : ss.hardTolerance,
```

#### 1762. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13657` → after: `L13586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13586) · [Before (L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13657)

```diff
-         const rN = dN ? cN : null !== (yN = NN.rotationsPerSecond) && void 0 !== yN ? yN : TN,
+         const Us = Ps ? es : null !== (Hs = ss.rotationsPerSecond) && void 0 !== Hs ? Hs : Qs,
```

#### 1763. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13662-L13663` → after: `L13591-L13592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13591-L13592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13591-L13592) · [Before (L13662-L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13662-L13663)

```diff
-             eN = VN.d.computeShortestRotation(wN[tN], KN[tN]);
-           eN < -ZN ? KN[tN] = wN[tN] - ZN : eN > ZN && (KN[tN] = wN[tN] + ZN);
+             Gs = cs.b.computeShortestRotation(ys[us], Ks[us]);
+           Gs < -Fs ? Ks[us] = ys[us] - Fs : Gs > Fs && (Ks[us] = ys[us] + Fs);
```

#### 1764. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13666` → after: `L13595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13595) · [Before (L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13666)

```diff
-             const NN = VN.d.computeShortestRotation(wN[tN], FN[tN]),
+             const ss = cs.b.computeShortestRotation(ys[us], os[us]),
```

#### 1765. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13670` → after: `L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13599) · [Before (L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13670)

```diff
-           ON || (FN[tN] = VN.d.applyRotation(FN[tN], KN[tN], LN)), KN[tN] === NN && FN[tN] === nN || (iN = !0)
+           ns || (os[us] = cs.b.applyRotation(os[us], Ks[us], xs)), Ks[us] === ss && os[us] === ws || (Ds = !0)
```

#### 1766. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13675` → after: `L13604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13604) · [Before (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13675)

```diff
-       const CN = (0, tN.g)().Ir.Fq,
+       const Ts = (0, us.i)().Vo.lN,
```

#### 1767. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13684` → after: `L13613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13613) · [Before (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13684)

```diff
-         const ON = VN.d.computeShortestRotation(eN[1], wN[1]);
+         const ns = cs.b.computeShortestRotation(Gs[1], ys[1]);
```

#### 1768. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13696` → after: `L13625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13625) · [Before (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13696)

```diff
-   41855: (NN, nN, eN) => {
+   41633: (ss, ws, Gs) => {
```

#### 1769. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13701-L13704` → after: `L13630-L13633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13630-L13633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13630-L13633) · [Before (L13701-L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13701-L13704)

```diff
-     var tN = eN(41872),
-       ON = eN(888),
-       VN = eN(8931),
-       uN = eN(456),
+     var us = Gs(41660),
+       ns = Gs(838),
+       cs = Gs(8698),
+       Es = Gs(431),
```

#### 1770. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13706-L13712` → after: `L13635-L13641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13635-L13641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13635-L13641) · [Before (L13706-L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13706-L13712)

```diff
-       HN = eN(41859),
-       FN = eN(12141),
-       fN = eN(41839),
-       rN = eN(41842),
-       dN = eN(41850);
-     var LN = eN(2378),
-       BN = eN(448);
+       bs = Gs(41639),
+       os = Gs(11861),
+       Zs = Gs(41621),
+       Us = Gs(41624),
+       Ps = Gs(41631);
+     var xs = Gs(2269),
+       qs = Gs(418);
```

#### 1771. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13717` → after: `L13646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13646) · [Before (L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13717)

```diff
-     const YN = [1, 24, 0, "h", 86, "i", "g", "e", 94, 133, 8, 255, "length", "b", "c", 3, "a", 4, "undefined", void 0, 2, 236, 63, 6, "fromCodePoint", 7, 12, "push", 116, 91, "f", 8191, 88, 13, 14, "d", 37, 9, 248, 5, !1, 42, 138, 140, 93, 185, 22, 227, 50, 131, 101, "oT", 38, 84 … [truncated]
+     const ms = [1, 101, 0, 8, "c", 9, 7, 244, 6, 4, 255, "length", 32, 150, 14, 120, 54, "undefined", void 0, 181, "d", 96, 92, 99, 63, "fromCodePoint", 12, "push", "a", 2, "h", 212, 55, 243, 91, 106, 25, 8191, 88, 13, 3, 196, 22, 221, 188, "f", 98, 5, "Vq", 107, "g", 104, 169, " … [truncated]
```

#### 1772. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13720` → after: `L13649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13649) · [Before (L13720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13720)

```diff
-       return NN[YN[12]] = YN[0], typeof vN !== YN[18] && vN ? (new vN).decode(new IN(NN[YN[2]])) : typeof SN !== YN[18] && SN ? SN.from(NN[YN[2]]).toString("utf-8") : QN(NN[YN[2]])
+       return ss[ms[11]] = ms[0], typeof Rs !== ms[17] && Rs ? (new Rs).decode(new Ws(ss[ms[2]])) : typeof Vs !== ms[17] && Vs ? Vs.from(ss[ms[2]]).toString("utf-8") : vs(ss[ms[2]])
```

#### 1773. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13728-L13729` → after: `L13657-L13658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13657-L13658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13657-L13658) · [Before (L13728-L13729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13728-L13729)

```diff
-     iN(RN = {}, XN = ["B|>}`FbK`9rd.x(O4;Z}]p)(>,glne", 'j"2e)C}#{:b;{8!xPzZ=ZG`Eb);', '24>uas~ugqSf~{vma[[%Os(KPBGo#{I@hj$""F@O13)A2>073P"8FNEEz', "KP7ZxZTN}YY}Hn5R|%ZoJtV#&q+Lz;hvL{@om", "JlCi7E`#b[J!e8M2gCy", "r08`hE}6.1;$}rymihw", '<O=oQk5N5*TBH7&]T@6"m+G}Z^aixrAIPz1xylEE)FYe … [truncated]
-       iN(NN[YN[12]] = YN[2], NN[YN[16]] = [function() {
+     Ds(ls = {}, Cs = ['3XTEx<;>_@o$}5Zm>Y_y,KBoKuh?U0^H%"9nAoAizXT)W', 'c;k(p2{K>IJCQsQ;G;Wm%iyg+/?KT#X;l"5', 'l+,[O"9pkQtd?U%eLlzgEE6gq%v82*uP:>Wm!><Kw|R', "/ZUJ@w1q_@/XXRN?FT!n!s|H&X6jj`?Xe6<_?fF5Z:i@&5", "Hl7V?qu9$Y}l;+", "7G(aE(0r0!d6*fXGxnj_Sz.aI!u<LKWe;ae<Sz3rE#Bs8K|", 'F+J … [truncated]
+       Ds(ss[ms[11]] = ms[2], ss[ms[15]] = [function() {
```

#### 1774. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13737` → after: `L13666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13666) · [Before (L13737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13737)

```diff
-       }], NN[YN[13]] = YN[19], NN[YN[14]] = []);
+       }], ss[ms[12]] = ms[18], ss[-ms[13]] = []);
```

#### 1775. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13739` → after: `L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13668) · [Before (L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13739)

```diff
-         iN(NN[YN[13]] = Object, NN[YN[14]][YN[27]]("".__proto__.constructor.name))
+         Ds(ss[ms[12]] = Object, ss[-ms[13]][ms[27]]("".__proto__.constructor.name))
```

#### 1776. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13741-L13744` → after: `L13670-L13673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13670-L13673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13670-L13673) · [Before (L13741-L13744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13741-L13744)

```diff
-       NN: for (NN[YN[15]] = YN[2]; NN[YN[15]] < NN[YN[16]][YN[12]]; NN[YN[15]]++) try {
-         for (NN[YN[13]] = NN[YN[16]][NN[YN[15]]](), NN[YN[17]] = YN[2]; NN[YN[17]] < NN[YN[14]][YN[12]]; NN[YN[17]]++)
-           if (typeof NN[YN[13]][NN[YN[14]][NN[YN[17]]]] === YN[18]) continue NN;
-         return NN[YN[13]]
+       ss: for (ss[-ms[14]] = ms[2]; ss[-ms[14]] < ss[ms[15]][ms[11]]; ss[-ms[14]]++) try {
+         for (ss[ms[12]] = ss[ms[15]][ss[-ms[14]]](), ss[ms[16]] = ms[2]; ss[ms[16]] < ss[-ms[13]][ms[11]]; ss[ms[16]]++)
+           if (typeof ss[ms[12]][ss[-ms[13]][ss[ms[16]]]] === ms[17]) continue ss;
+         return ss[ms[12]]
```

#### 1777. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13746-L13748` → after: `L13675-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13675-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13675-L13677) · [Before (L13746-L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13746-L13748)

```diff
-       return NN[YN[13]] || this
-     }() || {}, vN = pN.TextDecoder, IN = pN.Uint8Array, SN = pN.Lr, kN = pN.String || String, UN = pN.Array || Array, QN = function(...NN) {
-       return iN(NN[YN[12]] = YN[2], NN[-YN[28]] = new UN(YN[62]), NN[YN[13]] = kN[YN[24]] || kN.fromCharCode, NN[YN[20]] = []),
+       return ss[ms[12]] || this
+     }() || {}, Rs = ts.TextDecoder, Ws = ts.Uint8Array, Vs = ts.oo, Ls = ts.String || String, ps = ts.Array || Array, vs = function(...ss) {
+       return Ds(ss[ms[11]] = ms[2], ss[ms[28]] = new ps(ms[72]), ss[ms[0]] = Ls[ms[25]] || Ls.fromCharCode, ss[ms[19]] = []),
```

#### 1778. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13750-L13751` → after: `L13679-L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13679-L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13679-L13680) · [Before (L13750-L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13750-L13751)

```diff
-           for (iN(nN[YN[12]] = YN[0], nN[YN[16]] = YN[19], nN[YN[13]] = YN[19], nN[YN[14]] = nN[YN[2]][YN[12]], NN[YN[20]][YN[12]] = YN[2]), nN[YN[21]] = YN[2]; nN[YN[21]] < nN[YN[14]];) iN(nN[YN[13]] = nN[YN[2]][nN[YN[21]]++], nN[YN[13]] <= YN[61] ? nN[YN[16]] = nN[YN[13]] : nN[ … [truncated]
-           return NN[YN[20]].join("")
+           for (Ds(ws[ms[11]] = ms[0], ws[ms[23]] = ms[18], ws[-ms[22]] = ms[18], ws[-ms[21]] = ws[ms[2]][ms[11]], ss[ms[19]][ms[11]] = ms[2]), ws[ms[20]] = ms[2]; ws[ms[20]] < ws[-ms[21]];) Ds(ws[-ms[22]] = ws[ms[2]][ws[ms[20]]++], ws[-ms[22]] <= ms[71] ? ws[ms[23]] = ws[-ms[22]] … [truncated]
+           return ss[ms[19]].join("")
```

#### 1779. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13755-L13758` → after: `L13684-L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13684-L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13684-L13687) · [Before (L13755-L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13755-L13758)

```diff
-         return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = function(...NN) {
-           for (iN(NN[YN[12]] = YN[0], NN[YN[16]] = 'L}UT93#g|IZXGlu&q6w~{@K:ABJ5.,H_C*!M+;ze2N)mdDhYyWf/v0]PRnE$c%^prjobQi"[Sk(1t>7OVs4=<xF`?8a', NN[YN[20]] = "" + (NN[YN[2]] || ""), NN[YN[14]] = NN[YN[20]].length, NN[YN[35]] = [], NN[YN[7]] = YN[2], NN[YN[30]] = YN[2], NN[YN[6]] … [truncated]
-             if (NN[YN[5]] = NN[YN[16]].indexOf(NN[YN[20]][NN[YN[3]]]), NN[YN[5]] !== -YN[0])
-               if (NN[YN[6]] < YN[2]) NN[YN[6]] = NN[YN[5]];
+         return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = function(...ss) {
+           for (Ds(ss[ms[11]] = ms[0], ss[-ms[32]] = '4NnDOuhp=JgGZv8j@+FcCoBl/.1i!V)q0~Mw#H&t%]K"{`SY[}e_,<xk(mTPIbQ$>;Xy6|frRA53?W9ULzaE*72^d:s', ss[ms[29]] = "" + (ss[ms[2]] || ""), ss[ms[31]] = ss[ms[29]].length, ss[ms[20]] = [], ss[ms[35]] = ms[2], ss[ms[36]] = ms[2], ss[ms[6 … [truncated]
+             if (ss[ms[33]] = ss[-ms[32]].indexOf(ss[ms[29]][ss[ms[30]]]), ss[ms[33]] !== -ms[0])
+               if (ss[ms[6]] < ms[2]) ss[ms[6]] = ss[ms[33]];
```

#### 1780. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13760` → after: `L13689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13689) · [Before (L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13760)

```diff
-                 iN(NN[YN[6]] += NN[YN[5]] * YN[29], NN[YN[7]] |= NN[YN[6]] << NN[YN[30]], NN[YN[30]] += (NN[YN[6]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
+                 Ds(ss[ms[6]] += ss[ms[33]] * ms[34], ss[ms[35]] |= ss[ms[6]] << ss[ms[36]], ss[ms[36]] += (ss[ms[6]] & ms[37]) > ms[38] ? ms[39] : ms[14]);
```

#### 1781. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13762-L13763` → after: `L13691-L13692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13691-L13692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13691-L13692) · [Before (L13762-L13763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13762-L13763)

```diff
-                   iN(NN[YN[35]].push(NN[YN[7]] & YN[11]), NN[YN[7]] >>= YN[10], NN[YN[30]] -= YN[10])
-                 } while (NN[YN[30]] > YN[25]);
+                   Ds(ss[ms[20]].push(ss[ms[35]] & ms[10]), ss[ms[35]] >>= ms[3], ss[ms[36]] -= ms[3])
+                 } while (ss[ms[36]] > ms[6]);
```

#### 1782. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13765` → after: `L13694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13694) · [Before (L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13765)

```diff
-               } return NN[YN[6]] > -YN[0] && NN[YN[35]].push((NN[YN[7]] | NN[YN[6]] << NN[YN[30]]) & YN[11]), gN(NN[YN[35]])
+               } return ss[ms[6]] > -ms[0] && ss[ms[20]].push((ss[ms[35]] | ss[ms[6]] << ss[ms[36]]) & ms[10]), gs(ss[ms[20]])
```

#### 1783. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13768-L13784` → after: `L13697-L13698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13697-L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13697-L13698) · [Before (L13768-L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13768-L13784)

```diff
-       NN[YN[12]] = YN[37], nN(108) in JN && function() {
-         var NN = function(...NN) {
-           for (iN(NN[YN[12]] = YN[0], NN[YN[16]] = NN[YN[2]].length, NN[YN[20]] = [], NN[YN[36]] = YN[2], NN[YN[17]] = YN[2], NN[YN[2]].sort(((NN, nN) => NN - nN))), NN[YN[7]] = YN[2]; NN[YN[7]] < NN[YN[16]]; NN[YN[7]]++)
-             if (!(NN[YN[7]] > YN[2] && NN[YN[2]][NN[YN[7]]] === NN[YN[2]][NN[YN[7]] - YN[0]]))
-               for (iN(NN[YN[36]] = NN[YN[7]] + YN[0], NN[YN[17]] = NN[YN[16]] - YN[0]); NN[YN[36]] < NN[YN[17]];)
-                 if (NN[YN[2]][NN[YN[7]]] + NN[YN[2]][NN[YN[36]]] + NN[YN[2]][NN[YN[17]]] < YN[2]) NN[YN[36]]++;
-                 else if (NN[YN[2]][NN[YN[7]]] + NN[YN[2]][NN[YN[36]]] + NN[YN[2]][NN[YN[17]]] > YN[2]) NN[YN[17]]--;
-           else {
-             for (NN[YN[20]].push([NN[YN[2]][NN[YN[7]]], NN[YN[2]][NN[YN[36]]], NN[YN[2]][NN[YN[17]]]]); NN[YN[36]] < NN[YN[17]] && NN[YN[2]][NN[YN[36]]] === NN[YN[2]][NN[YN[36]] + YN[0]];) NN[YN[36]]++;
-             for (; NN[YN[36]] < NN[YN[17]] && NN[YN[2]][NN[YN[17]]] === NN[YN[2]][NN[YN[17]] - YN[0]];) NN[YN[17]]--;
-             iN(NN[YN[36]]++, NN[YN[17]]--)
-           }
-           return NN[YN[20]]
-         };
-         console.log(NN)
-       }();
- ... (1 more removed lines; see GitHub link above)
+       ss[ms[11]] = ms[5];
+       const Gs = ss[ms[2]][ws(ms[46]) + ws(ms[23]) + ws(100)];
```

#### 1784. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13786` → after: `L13700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13700) · [Before (L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13786)

```diff
-       if ("heading" === eN[nN(112)]) {
+       if ("heading" === Gs[ws(ms[1])]) {
```

#### 1785. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13788-L13790` → after: `L13702-L13704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13702-L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13702-L13704) · [Before (L13788-L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13788-L13790)

```diff
-           for (iN(NN[YN[12]] = YN[0], NN[YN[38]] = '(+{1"9`&<YnH$blq3C:*S)hu,~>i7P^D|O}Xds=?N#a;gcGpwKx6JVAWo]mz!QByvMtrk8/5ZT@_[%fjLEeUIR.F240', NN[YN[20]] = "" + (NN[YN[2]] || ""), NN[YN[15]] = NN[YN[20]].length, NN[YN[35]] = [], NN[YN[39]] = YN[2], NN[YN[30]] = YN[2], NN[YN[25 … [truncated]
-             if (NN[YN[37]] = NN[YN[38]].indexOf(NN[YN[20]][NN[YN[3]]]), NN[YN[37]] !== -YN[0])
-               if (NN[YN[25]] < YN[2]) NN[YN[25]] = NN[YN[37]];
+           for (Ds(ss[ms[11]] = ms[0], ss[ms[0]] = '0EHDsNFXOi2pe<:h_TfC~VPGbZ1r)(Q%B67q,&+*@"}g93!IJa`.{xd#$UWjlucyR;An=v4zwo5mk]>8L/Y^t[S?|KM', ss[-ms[41]] = "" + (ss[ms[2]] || ""), ss[ms[40]] = ss[-ms[41]].length, ss[ms[9]] = [], ss[-ms[44]] = ms[2], ss[ms[45]] = ms[2], ss[ms[4 … [truncated]
+             if (ss[ms[42]] = ss[ms[0]].indexOf(ss[-ms[41]][ss[ms[30]]]), ss[ms[42]] !== -ms[0])
+               if (ss[ms[43]] < ms[2]) ss[ms[43]] = ss[ms[42]];
```

#### 1786. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13792` → after: `L13706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13706) · [Before (L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13792)

```diff
-                 iN(NN[YN[25]] += NN[YN[37]] * YN[29], NN[YN[39]] |= NN[YN[25]] << NN[YN[30]], NN[YN[30]] += (NN[YN[25]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
+                 Ds(ss[ms[43]] += ss[ms[42]] * ms[34], ss[-ms[44]] |= ss[ms[43]] << ss[ms[45]], ss[ms[45]] += (ss[ms[43]] & ms[37]) > ms[38] ? ms[39] : ms[14]);
```

#### 1787. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13794-L13801` → after: `L13708-L13711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13708-L13711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13708-L13711) · [Before (L13794-L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13794-L13801)

```diff
-                   iN(NN[YN[35]].push(NN[YN[39]] & YN[11]), NN[YN[39]] >>= YN[10], NN[YN[30]] -= YN[10])
-                 } while (NN[YN[30]] > YN[25]);
-                 NN[YN[25]] = -YN[0]
-               } return NN[YN[25]] > -YN[0] && NN[YN[35]].push((NN[YN[39]] | NN[YN[25]] << NN[YN[30]]) & YN[11]), gN(NN[YN[35]])
-         }
- 
-         function rN(NN) {
-           return typeof RN[NN] === YN[18] ? RN[NN] = fN(XN[NN]) : RN[NN]
+                   Ds(ss[ms[9]].push(ss[-ms[44]] & ms[10]), ss[-ms[44]] >>= ms[3], ss[ms[45]] -= ms[3])
+                 } while (ss[ms[45]] > ms[6]);
+                 ss[ms[43]] = -ms[0]
+               } return ss[ms[43]] > -ms[0] && ss[ms[9]].push((ss[-ms[44]] | ss[ms[43]] << ss[ms[45]]) & ms[10]), gs(ss[ms[9]])
```

#### 1788. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13804-L13851` → after: `L13714-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13714-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13714-L13715) · [Before (L13804-L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13804-L13851)

```diff
-         function hN() {
-           module.exports = async (NN = (...NN) => {
-             throw NN[YN[12]] = YN[2], new Error(function(NN) {
-               return typeof RN[NN] === YN[18] ? RN[NN] = function(NN) {
-                 var nN, eN, tN, ON, VN, uN, KN;
-                 for (iN(nN = "" + (NN || ""), eN = nN.length, tN = [], ON = YN[2], VN = YN[2], uN = -YN[0]), KN = YN[2]; KN < eN; KN++) {
-                   var HN = 'o=_6]x}08Xw>)[4S*AzflbWUT3@mthre^.p1Nv+LsB7CPDnJH{F<G#2(%MKj:RZ5aE,$i|Ou;dk&cY`gq9V"~IQy!/?'.indexOf(nN[KN]);
-                   if (HN !== -YN[0])
-                     if (uN < YN[2]) uN = HN;
-                     else {
-                       iN(uN += HN * YN[29], ON |= uN << VN, VN += (uN & YN[31]) > YN[32] ? YN[33] : YN[34]);
-                       do {
-                         iN(tN.push(ON & YN[11]), ON >>= YN[10], VN -= YN[10])
-                       } while (VN > YN[25]);
-                       uN = -YN[0]
-                     }
- ... (32 more removed lines; see GitHub link above)
+         function Us(...ss) {
+           return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = Zs(Cs[ss[ms[2]]]) : ls[ss[ms[2]]]
```

#### 1789. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13853` → after: `L13717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13717) · [Before (L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13853)

```diff
-         return rN(YN[70]) in JN && hN(), void iN((YN[2], dN[YN[14]])(NN[YN[0]], NN[YN[20]], NN[YN[15]], NN[YN[17]], NN[YN[39]], NN[YN[23]], NN[YN[2]]), function(NN, nN, eN, tN) {
+         return void Ds((0, Ps[ms[57]])(ss[ms[0]], ss[ms[29]], ss[ms[40]], ss[ms[9]], ss[ms[47]], ss[ms[8]], ss[ms[2]]), function(ss, ws, Gs, us) {
```

#### 1790. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13855` → after: `L13719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13719) · [Before (L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13855)

```diff
-           if (eN.oT[1] < -NN.maxFallSpeed) {
+           if (Gs.Vq[1] < -ss.maxFallSpeed) {
```

#### 1791. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13857` → after: `L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13721) · [Before (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13857)

```diff
-               VN = (LN.e.lerpWeight(ON / NN.slowDownSeconds) * (-NN.maxFallSpeed - eN.oT[1]) - (NN.compensateGravity ? nN.physics.gravity[1] * eN.gravityMultiplier * ON : 0)) * eN.aF / ON;
+               cs = (xs.c.lerpWeight(ns / ss.slowDownSeconds) * (-ss.maxFallSpeed - Gs.Vq[1]) - (ss.compensateGravity ? ws.physics.gravity[1] * Gs.gravityMultiplier * ns : 0)) * Gs.aj / ns;
```

#### 1792. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13860` → after: `L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13724) · [Before (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13860)

```diff
-         }(NN[YN[2]][rN(119) + rN(120) + rN(121) + rN(YN[82])], NN[YN[0]], NN[YN[39]], NN[YN[25]]))
+         }(ss[ms[2]][ws(ms[46]) + Us(102) + Us(103) + Us(ms[51])], ss[ms[0]], ss[ms[47]], ss[ms[6]]))
```

#### 1793. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13862-L14079` → after: `L13726-L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13726-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13726-L13728) · [Before (L13862-L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L13862-L14079)

```diff
-       if (NN[YN[10]]) {
-         function wN(...NN) {
-           for (iN(NN[YN[12]] = YN[0], NN[YN[0]] = 'cKgG,Ml@+RN=PovTx54L>.bmFIXHAasBjEZr6%!9"23|&}_z<QUpq{yYW1u?O/80$tiSJ~](#*k^dn)`h[w7;CDfVe:', NN[-YN[41]] = "" + (NN[YN[2]] || ""), NN[YN[42]] = NN[-YN[41]].length, NN[YN[45]] = [], NN[YN[39]] = YN[2], NN[-YN[44]] = YN[2], NN[YN[ … [truncated]
-             if (NN[-YN[43]] = NN[YN[0]].indexOf(NN[-YN[41]][NN[YN[3]]]), NN[-YN[43]] !== -YN[0])
-               if (NN[YN[25]] < YN[2]) NN[YN[25]] = NN[-YN[43]];
-               else {
-                 iN(NN[YN[25]] += NN[-YN[43]] * YN[29], NN[YN[39]] |= NN[YN[25]] << NN[-YN[44]], NN[-YN[44]] += (NN[YN[25]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
-                 do {
-                   iN(NN[YN[45]].push(NN[YN[39]] & YN[11]), NN[YN[39]] >>= YN[10], NN[-YN[44]] -= YN[10])
-                 } while (NN[-YN[44]] > YN[25]);
-                 NN[YN[25]] = -YN[0]
-               } return NN[YN[25]] > -YN[0] && NN[YN[45]].push((NN[YN[39]] | NN[YN[25]] << NN[-YN[44]]) & YN[11]), gN(NN[YN[45]])
-         }
- 
-         function ZN(...NN) {
-           return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = wN(XN[NN[YN[2]]]) : RN[NN[YN[2]]]
- ... (202 more removed lines; see GitHub link above)
+       if (ss[ms[3]]) Ds(ss[ms[40]][ms[65]] = Ks()[ws(ms[68])](ss[ms[47]][ms[48]]), Ks()[ws(ms[35])](ss[ms[40]][ms[53]], ss[ms[47]][ms[48]]));
+       else {
+         if (!(ss[ms[47]][ws(ms[49]) + ms[50]][ms[2]] !== ms[2] || ss[ms[47]][ws(ms[49]) + ms[50]][ms[0]] !== ms[2] || ss[ms[47]][ws(ms[49]) + ms[50]][ms[29]] !== ms[2])) {
```

#### 1794. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14081-L14083` → after: `L13730-L13732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13730-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13730-L13732) · [Before (L14081-L14083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14081-L14083)

```diff
-             for (iN(NN[YN[12]] = YN[0], NN[YN[0]] = '#~0];4)>B=*FdZ}wQA%:HJ7f35u8Nj69{KxaL,lheg"_Dp[y@O&PRk+tXz12V`$Y!T?|mqS(Cb/.Mi^svWIncUGr<oE', NN[YN[20]] = "" + (NN[YN[2]] || ""), NN[YN[14]] = NN[YN[20]].length, NN[YN[17]] = [], NN[YN[39]] = YN[2], NN[YN[30]] = YN[2], NN[YN[7 … [truncated]
-               if (NN[-YN[77]] = NN[YN[0]].indexOf(NN[YN[20]][NN[YN[76]]]), NN[-YN[77]] !== -YN[0])
-                 if (NN[YN[78]] < YN[2]) NN[YN[78]] = NN[-YN[77]];
+             for (Ds(ss[ms[11]] = ms[0], ss[ms[28]] = 'EZVWj<z"m`(w5seRk$iQd=H2*I}7c]Jhpg&Xbt49[NSGa{M)PLTqxy;DOAKn_6lvYuofB~U#CF83:^|@.>%+?1!,/0r', ss[ms[29]] = "" + (ss[ms[2]] || ""), ss[ms[4]] = ss[ms[29]].length, ss[ms[20]] = [], ss[ms[47]] = ms[2], ss[ms[45]] = ms[2], ss[-ms[ … [truncated]
+               if (ss[ms[51]] = ss[ms[28]].indexOf(ss[ms[29]][ss[ms[3]]]), ss[ms[51]] !== -ms[0])
+                 if (ss[-ms[52]] < ms[2]) ss[-ms[52]] = ss[ms[51]];
```

#### 1795. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14085` → after: `L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13734) · [Before (L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14085)

```diff
-                   iN(NN[YN[78]] += NN[-YN[77]] * YN[29], NN[YN[39]] |= NN[YN[78]] << NN[YN[30]], NN[YN[30]] += (NN[YN[78]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
+                   Ds(ss[-ms[52]] += ss[ms[51]] * ms[34], ss[ms[47]] |= ss[-ms[52]] << ss[ms[45]], ss[ms[45]] += (ss[-ms[52]] & ms[37]) > ms[38] ? ms[39] : ms[14]);
```

#### 1796. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14087-L14090` → after: `L13736-L13739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13736-L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13736-L13739) · [Before (L14087-L14090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14087-L14090)

```diff
-                     iN(NN[YN[17]].push(NN[YN[39]] & YN[11]), NN[YN[39]] >>= YN[10], NN[YN[30]] -= YN[10])
-                   } while (NN[YN[30]] > YN[25]);
-                   NN[YN[78]] = -YN[0]
-                 } return NN[YN[78]] > -YN[0] && NN[YN[17]].push((NN[YN[39]] | NN[YN[78]] << NN[YN[30]]) & YN[11]), gN(NN[YN[17]])
+                     Ds(ss[ms[20]].push(ss[ms[47]] & ms[10]), ss[ms[47]] >>= ms[3], ss[ms[45]] -= ms[3])
+                   } while (ss[ms[45]] > ms[6]);
+                   ss[-ms[52]] = -ms[0]
+                 } return ss[-ms[52]] > -ms[0] && ss[ms[20]].push((ss[ms[47]] | ss[-ms[52]] << ss[ms[45]]) & ms[10]), gs(ss[ms[20]])
```

#### 1797. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14094` → after: `L13743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13743) · [Before (L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14094)

```diff
-             return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = oN(XN[NN[YN[2]]]) : RN[NN[YN[2]]]
+             return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = Ms(Cs[ss[ms[2]]]) : ls[ss[ms[2]]]
```

#### 1798. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14096-L14097` → after: `L13745-L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13745-L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13745-L13746) · [Before (L14096-L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14096-L14097)

```diff
-           const CN = KN()[yN(144) + "t"](NN[YN[39]][YN[51]], NN[YN[15]][YN[79]]);
-           if (CN > YN[17] * eN[yN(YN[80]) + yN(YN[81]) + YN[7]] * eN[yN(YN[80]) + yN(YN[81]) + YN[7]]) {
+           const Fs = Ks()[ys(108) + "t"](ss[ms[47]][ms[48]], ss[ms[40]][ms[53]]);
+           if (Fs > ms[9] * Gs[ys(ms[54]) + ys(ms[55]) + ms[56]] * Gs[ys(ms[54]) + ys(ms[55]) + ms[56]]) {
```

#### 1799. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14099-L14191` → after: `L13748-L13758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13748-L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13748-L13758) · [Before (L14099-L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14099-L14191)

```diff
-               NN[YN[12]] = YN[2],
-                 function(...NN) {
-                   function nN(...NN) {
-                     for (iN(NN[YN[12]] = YN[0], NN[YN[16]] = [], NN[YN[20]] = YN[2], NN[YN[15]] = NN[YN[2]].length, NN[YN[35]] = YN[19], NN[YN[7]] = YN[19]); NN[YN[20]] < NN[YN[15]];) iN(NN[YN[35]] = NN[YN[2]].charCodeAt(NN[YN[20]]++), NN[YN[35]] >= YN[57] && NN[YN[35]] <= YN[84] … [truncated]
-                     return NN[YN[16]]
-                   }
- 
-                   function eN(...NN) {
-                     if (NN[YN[12]] = YN[0], NN[YN[2]] >= YN[57] && NN[YN[2]] <= YN[88]) {
-                       function nN(NN) {
-                         var nN, eN, tN, ON, VN, uN, KN;
-                         for (iN(nN = "" + (NN || ""), eN = nN.length, tN = [], ON = YN[2], VN = YN[2], uN = -YN[0]), KN = YN[2]; KN < eN; KN++) {
-                           var HN = 'V|?6.Af!B>12msGg~=]93(ziw^8)C*$7:ct;<M0k`Uqj@4%xeObLSD5Nn_EI"luJp[,HWvyh}#QoY&{Z+/aKrFRPTXd'.indexOf(nN[KN]);
-                           if (HN !== -YN[0])
-                             if (uN < YN[2]) uN = HN;
-                             else {
- ... (77 more removed lines; see GitHub link above)
+               for (Ds(ss[ms[11]] = ms[0], ss[ms[0]] = 'Ebm<JgHu@ONaWjBtGx=AqcLC{dTPf?Z0[:p~3Dzs6V_!4)|7M$SY,/nr9eoI1"RQ(;U2hiFkl&K5}%8>+v*`.#^]ywX', ss[ms[57]] = "" + (ss[ms[2]] || ""), ss[ms[40]] = ss[ms[57]].length, ss[ms[20]] = [], ss[ms[56]] = ms[2], ss[ms[45]] = ms[2], ss[ms … [truncated]
+                 if (ss[ms[33]] = ss[ms[0]].indexOf(ss[ms[57]][ss[ms[58]]]), ss[ms[33]] !== -ms[0])
+                   if (ss[ms[50]] < ms[2]) ss[ms[50]] = ss[ms[33]];
+                   else {
+                     Ds(ss[ms[50]] += ss[ms[33]] * ms[34], ss[ms[56]] |= ss[ms[50]] << ss[ms[45]], ss[ms[45]] += (ss[ms[50]] & ms[37]) > ms[38] ? ms[39] : ms[14]);
+                     do {
+                       Ds(ss[ms[20]].push(ss[ms[56]] & ms[10]), ss[ms[56]] >>= ms[3], ss[ms[45]] -= ms[3])
+                     } while (ss[ms[45]] > ms[6]);
+                     ss[ms[50]] = -ms[0]
+                   } return ss[ms[50]] > -ms[0] && ss[ms[20]].push((ss[ms[56]] | ss[ms[50]] << ss[ms[45]]) & ms[10]), gs(ss[ms[20]])
+             }
```

#### 1800. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14193-L14217` → after: `L13760-L13762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13760-L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13760-L13762) · [Before (L14193-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14193-L14217)

```diff
-                         function ON(...NN) {
-                           return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = tN(XN[NN[YN[2]]]) : RN[NN[YN[2]]]
-                         }
-                         throw Error(ON(157))
-                       }
-                     }
-                     if ((nN[-YN[15]] & YN[73]) == YN[71]) {
-                       if (iN(nN[YN[14]] = VN(), nN[YN[20]] = VN(), nN[YN[17]] = (nN[-YN[15]] & YN[64]) << YN[26] | nN[YN[14]] << YN[23] | nN[YN[20]]), nN[YN[17]] >= YN[101]) return eN(nN[YN[17]]), nN[YN[17]];
-                       {
-                         function uN(NN) {
-                           var nN, eN, tN, ON, VN, uN, KN;
-                           for (iN(nN = "" + (NN || ""), eN = nN.length, tN = [], ON = YN[2], VN = YN[2], uN = -YN[0]), KN = YN[2]; KN < eN; KN++) {
-                             var HN = 'e#ZOXHAf^}whmBgr*bs6&v$5[k%1C8p`{t|zUqDuTx<i!EI,Q.F0d)(=N/ln3LJ~4S7oVj]+9_@;"WcPaY?2GKR>M:y'.indexOf(nN[KN]);
-                             if (HN !== -YN[0])
-                               if (uN < YN[2]) uN = HN;
-                               else {
- ... (9 more removed lines; see GitHub link above)
+             function Os(...ss) {
+               return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = zs(Cs[ss[ms[2]]]) : ls[ss[ms[2]]]
+             }
```

#### 1801. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14219-L14265` → after: `L13764-L13771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13764-L13771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13764-L13771) · [Before (L14219-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14219-L14265)

```diff
-                         function KN(NN) {
-                           return typeof RN[NN] === YN[18] ? RN[NN] = uN(XN[NN]) : RN[NN]
-                         }
-                         throw Error(KN(YN[100]))
-                       }
-                     }
-                     if ((nN[-YN[15]] & YN[38]) == YN[73] && (iN(nN[YN[14]] = VN(), nN[YN[20]] = VN(), nN[YN[7]] = VN(), nN[YN[17]] = (nN[-YN[15]] & YN[25]) << YN[65] | nN[YN[14]] << YN[26] | nN[YN[20]] << YN[23] | nN[YN[7]]), nN[YN[17]] >= YN[55] && nN[YN[17]] <= YN[102])) return … [truncated]
-                     throw Error(function(...NN) {
-                       return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = function(...NN) {
-                         for (iN(NN[YN[12]] = YN[0], NN[YN[16]] = 'vKaEbViWXeGoZQcdhImLqkYRD=0j3+fSOC7(,T}pJUN{>M|)rB;tlH]1sw"A9&%!y5PF:ng^@/x[84~u.z*?`#6$<2_', NN[YN[13]] = "" + (NN[YN[2]] || ""), NN[YN[97]] = NN[YN[13]].length, NN[-YN[100]] = [], NN[YN[7]] = YN[2], NN[-YN[99]] = … [truncated]
-                           if (NN[-YN[98]] = NN[YN[16]].indexOf(NN[YN[13]][NN[YN[10]]]), NN[-YN[98]] !== -YN[0])
-                             if (NN[YN[6]] < YN[2]) NN[YN[6]] = NN[-YN[98]];
-                             else {
-                               iN(NN[YN[6]] += NN[-YN[98]] * YN[29], NN[YN[7]] |= NN[YN[6]] << NN[-YN[99]], NN[-YN[99]] += (NN[YN[6]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
-                               do {
-                                 iN(NN[-YN[100]].push(NN[YN[7]] & YN[11]), NN[YN[7]] >>= YN[10], NN[-YN[99]] -= YN[10])
- ... (31 more removed lines; see GitHub link above)
+             function Is(...ss) {
+               Ds(ss[ms[11]] = ms[2], ss[ms[64]] = function(...ss) {
+                 if (Ds(ss[ms[11]] = ms[0], ss[ms[28]] = ss[ms[2]].length), ss[ms[28]] < ms[29]) return ms[2];
+                 if (Ds(ss[ms[29]] = Math.max(...ss[ms[2]]), ss[ms[4]] = Math.min(...ss[ms[2]])), ss[ms[29]] === ss[ms[4]]) return ms[2];
+                 for (Ds(ss[-ms[60]] = Array(ss[ms[28]] - ms[0]).fill(Number.MAX_SAFE_INTEGER), ss[ms[56]] = Array(ss[ms[28]] - ms[0]).fill(Number.MIN_SAFE_INTEGER), ss[ms[8]] = Math.ceil((ss[ms[29]] - ss[ms[4]]) / (ss[ms[28]] - ms[0])), ss[-ms[59]] = ms[2]), ss[ms[30]] = ms[2]; s … [truncated]
+                 for (Ds(ss[ms[62]] = Number.MIN_SAFE_INTEGER, ss[ms[63]] = ss[ms[4]]), ss[-ms[61]] = ms[2]; ss[-ms[61]] < ss[ms[28]] - ms[0]; ss[-ms[61]]++) ss[-ms[60]][ss[-ms[61]]] === Number.MAX_SAFE_INTEGER && ss[ms[56]][ss[-ms[61]]] === Number.MIN_SAFE_INTEGER || Ds(ss[ms[62] … [truncated]
+                 return ss[ms[62]] = Math.max(ss[ms[62]], ss[ms[29]] - ss[ms[63]]), ss[ms[62]]
+               }, console.log(ss[ms[64]]))
```

#### 1802. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14267` → after: `L13773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13773) · [Before (L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14267)

```diff
-             yN(147) in JN && MN(), iN(NN[YN[15]][yN(163)] = YN[2], NN[YN[15]][YN[104]] = Math[yN(164)](CN))
+             Os(111) + "M" in rs && Is(), Ds(ss[ms[40]][Os(112)] = ms[2], ss[ms[40]][ms[65]] = Math[Os(113)](Fs))
```

#### 1803. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14271` → after: `L13777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13777) · [Before (L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14271)

```diff
-       if (NN[YN[16]] = YN[0], NN[YN[15]][YN[104]] > YN[2]) {
+       if (ss[ms[28]] = ms[0], ss[ms[40]][ms[65]] > ms[2]) {
```

#### 1804. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14273-L14275` → after: `L13779-L13781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13779-L13781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13779-L13781) · [Before (L14273-L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14273-L14275)

```diff
-           for (iN(NN[YN[12]] = YN[0], NN[YN[105]] = '(5.%<y&$xP*7Qw^|zUCKf!q/vVb=dD~L:Ni]AM46YOF>u2}?JIht3r#,aS`l_{H[0s;XcWGmo"91e@+EkT)BjZpR8ng', NN[YN[13]] = "" + (NN[YN[2]] || ""), NN[YN[14]] = NN[YN[13]].length, NN[YN[17]] = [], NN[YN[7]] = YN[2], NN[YN[30]] = YN[2], NN[YN[25 … [truncated]
-             if (NN[-YN[106]] = NN[YN[105]].indexOf(NN[YN[13]][NN[YN[3]]]), NN[-YN[106]] !== -YN[0])
-               if (NN[YN[25]] < YN[2]) NN[YN[25]] = NN[-YN[106]];
+           for (Ds(ss[ms[11]] = ms[0], ss[ms[0]] = 'Vz0Pd.UFnDc$%5Q1[+ki83*e_r]CB#|46x7ul=GAMp&vNZo9I>sy)?2(O"w}{^HX:Rq`/J@b!,;S<EY~fTmKaWthgLj', ss[ms[66]] = "" + (ss[ms[2]] || ""), ss[ms[4]] = ss[ms[66]].length, ss[ms[20]] = [], ss[ms[56]] = ms[2], ss[ms[45]] = ms[2], ss[ms[6]]  … [truncated]
+             if (ss[ms[62]] = ss[ms[0]].indexOf(ss[ms[66]][ss[ms[3]]]), ss[ms[62]] !== -ms[0])
+               if (ss[ms[6]] < ms[2]) ss[ms[6]] = ss[ms[62]];
```

#### 1805. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14277` → after: `L13783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13783) · [Before (L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14277)

```diff
-                 iN(NN[YN[25]] += NN[-YN[106]] * YN[29], NN[YN[7]] |= NN[YN[25]] << NN[YN[30]], NN[YN[30]] += (NN[YN[25]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
+                 Ds(ss[ms[6]] += ss[ms[62]] * ms[34], ss[ms[56]] |= ss[ms[6]] << ss[ms[45]], ss[ms[45]] += (ss[ms[6]] & ms[37]) > ms[38] ? ms[39] : ms[14]);
```

#### 1806. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14279-L14282` → after: `L13785-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13785-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13785-L13792) · [Before (L14279-L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14279-L14282)

```diff
-                   iN(NN[YN[17]].push(NN[YN[7]] & YN[11]), NN[YN[7]] >>= YN[10], NN[YN[30]] -= YN[10])
-                 } while (NN[YN[30]] > YN[25]);
-                 NN[YN[25]] = -YN[0]
-               } return NN[YN[25]] > -YN[0] && NN[YN[17]].push((NN[YN[7]] | NN[YN[25]] << NN[YN[30]]) & YN[11]), gN(NN[YN[17]])
+                   Ds(ss[ms[20]].push(ss[ms[56]] & ms[10]), ss[ms[56]] >>= ms[3], ss[ms[45]] -= ms[3])
+                 } while (ss[ms[45]] > ms[6]);
+                 ss[ms[6]] = -ms[0]
+               } return ss[ms[6]] > -ms[0] && ss[ms[20]].push((ss[ms[56]] | ss[ms[6]] << ss[ms[45]]) & ms[10]), gs(ss[ms[20]])
+         }
+ 
+         function Bs(...ss) {
+           return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = es(Cs[ss[ms[2]]]) : ls[ss[ms[2]]]
```

#### 1807. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14286` → after: `L13796-L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13796-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13796-L13808) · [Before (L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14286)

```diff
-           return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = DN(XN[NN[YN[2]]]) : RN[NN[YN[2]]]
+           Ds(ss[ms[11]] = ms[2], ss[ms[4]] = function(...ss) {
+             for (Ds(ss[ms[11]] = ms[0], ss[ms[0]] = ss[ms[2]].length, ss[ms[57]] = [], ss[ms[4]] = ms[2], ss[ms[9]] = ms[2], ss[ms[2]].sort(((ss, ws) => ss - ws))), ss[ms[67]] = ms[2]; ss[ms[67]] < ss[ms[0]]; ss[ms[67]]++)
+               if (!(ss[ms[67]] > ms[2] && ss[ms[2]][ss[ms[67]]] === ss[ms[2]][ss[ms[67]] - ms[0]]))
+                 for (Ds(ss[ms[4]] = ss[ms[67]] + ms[0], ss[ms[9]] = ss[ms[0]] - ms[0]); ss[ms[4]] < ss[ms[9]];)
+                   if (ss[ms[2]][ss[ms[67]]] + ss[ms[2]][ss[ms[4]]] + ss[ms[2]][ss[ms[9]]] < ms[2]) ss[ms[4]]++;
+                   else if (ss[ms[2]][ss[ms[67]]] + ss[ms[2]][ss[ms[4]]] + ss[ms[2]][ss[ms[9]]] > ms[2]) ss[ms[9]]--;
+             else {
+               for (ss[ms[57]].push([ss[ms[2]][ss[ms[67]]], ss[ms[2]][ss[ms[4]]], ss[ms[2]][ss[ms[9]]]]); ss[ms[4]] < ss[ms[9]] && ss[ms[2]][ss[ms[4]]] === ss[ms[2]][ss[ms[4]] + ms[0]];) ss[ms[4]]++;
+               for (; ss[ms[4]] < ss[ms[9]] && ss[ms[2]][ss[ms[9]]] === ss[ms[2]][ss[ms[9]] - ms[0]];) ss[ms[9]]--;
+               Ds(ss[ms[4]]++, ss[ms[9]]--)
+             }
+             return ss[ms[57]]
+           }, console.log(ss[ms[4]]))
```

#### 1808. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14288` → after: `L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13810) · [Before (L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14288)

```diff
-         NN[YN[17]][pN(165)] < YN[2] && (NN[YN[16]] = YN[15]), NN[YN[15]][YN[104]] -= eN[pN(166) + pN(167) + pN(168) + pN(YN[77]) + "ck"]
+         Bs(114) in rs && Hs(), ss[ms[9]][Bs(115)] < ms[2] && (ss[ms[28]] = ms[40]), ss[ms[40]][ms[65]] -= Gs[Bs(116) + Bs(117) + Bs(118)]
```

#### 1809. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14290-L14292` → after: `L13812-L13814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13812-L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13812-L13814) · [Before (L14290-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14290-L14292)

```diff
-       const tN = eN[nN(170) + YN[108]] + NN[YN[15]][nN(YN[103])];
-       iN(NN[-YN[17]] = KN()[nN(YN[107])](NN[YN[15]][YN[79]]) + NN[YN[17]][nN(YN[76])] * tN * eN[nN(173)] * NN[YN[16]], NN[-YN[17]] = BN[YN[35]][nN(174)](NN[-YN[17]], eN[nN(175) + YN[108]], tN), NN[YN[15]][nN(YN[110])]++);
-       const VN = NN[YN[25]] / 1e3,
+       const us = Gs[ws(119) + ms[70]] + ss[ms[40]][ws(ms[15])];
+       Ds(ss[ms[69]] = Ks()[ws(ms[68])](ss[ms[40]][ms[53]]) + ss[ms[9]][ws(121)] * us * Gs[ws(122)] * ss[ms[28]], ss[ms[69]] = qs[ms[57]][ws(123)](ss[ms[69]], Gs[ws(124) + ms[70]], us), ss[ms[40]][ws(ms[73])]++);
+       const cs = ss[ms[6]] / 1e3,
```

#### 1810. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14294` → after: `L13816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13816) · [Before (L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14294)

```diff
-       if (iN(KN()[nN(YN[66])](uN, NN[YN[17]][nN(178)]), KN()[nN(YN[115]) + nN(YN[116])](uN, uN), KN()[nN(YN[114])](uN, uN, NN[-YN[17]]), NN[YN[109]] = YN[0]), NN[YN[15]][nN(YN[110])] < eN[nN(YN[117]) + nN(YN[118]) + nN(YN[119])]) {
+       if (Ds(Ks()[ws(ms[35])](Es, ss[ms[9]][ws(126)]), Ks()[ws(ms[71]) + ws(ms[72])](Es, Es), Ks()[ws(ms[79])](Es, Es, ss[ms[69]]), ss[ms[4]] = ms[0]), ss[ms[40]][ws(ms[73])] < Gs[ws(ms[80]) + ws(ms[81]) + ws(ms[82])]) {
```

#### 1811. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14296-L14298` → after: `L13818-L13820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13818-L13820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13818-L13820) · [Before (L14296-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14296-L14298)

```diff
-           for (iN(NN[YN[12]] = YN[0], NN[YN[111]] = '1JPRcwx:57Ao6][j<!BzpV>4bZKIQ_,k/r9LUqHC@+W`DilaYy(*;M$=d#0gEXt?^T"~N)Osemnv|&F2{h8f.%3}GuS', NN[YN[20]] = "" + (NN[YN[2]] || ""), NN[YN[14]] = NN[YN[20]].length, NN[YN[17]] = [], NN[-YN[112]] = YN[2], NN[YN[30]] = YN[2], NN[YN … [truncated]
-             if (NN[YN[5]] = NN[YN[111]].indexOf(NN[YN[20]][NN[YN[10]]]), NN[YN[5]] !== -YN[0])
-               if (NN[YN[6]] < YN[2]) NN[YN[6]] = NN[YN[5]];
+           for (Ds(ss[ms[11]] = ms[0], ss[ms[0]] = '_01jaoE$rn"!+u%Fz2<LDKkVCvN[>q8ZW|xB.`{?]#l&SRXh(/fPGA9Qd5;g)OtpiY=7cIJH}UMe@w4m6,Ts*~:by^3', ss[ms[29]] = "" + (ss[ms[2]] || ""), ss[ms[4]] = ss[ms[29]].length, ss[ms[9]] = [], ss[ms[56]] = ms[2], ss[ms[45]] = ms[2], ss[-ms[75]] … [truncated]
+             if (ss[-ms[74]] = ss[ms[0]].indexOf(ss[ms[29]][ss[ms[3]]]), ss[-ms[74]] !== -ms[0])
+               if (ss[-ms[75]] < ms[2]) ss[-ms[75]] = ss[-ms[74]];
```

#### 1812. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14300` → after: `L13822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13822) · [Before (L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14300)

```diff
-                 iN(NN[YN[6]] += NN[YN[5]] * YN[29], NN[-YN[112]] |= NN[YN[6]] << NN[YN[30]], NN[YN[30]] += (NN[YN[6]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
+                 Ds(ss[-ms[75]] += ss[-ms[74]] * ms[34], ss[ms[56]] |= ss[-ms[75]] << ss[ms[45]], ss[ms[45]] += (ss[-ms[75]] & ms[37]) > ms[38] ? ms[39] : ms[14]);
```

#### 1813. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14302-L14305` → after: `L13824-L13827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13824-L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13824-L13827) · [Before (L14302-L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14302-L14305)

```diff
-                   iN(NN[YN[17]].push(NN[-YN[112]] & YN[11]), NN[-YN[112]] >>= YN[10], NN[YN[30]] -= YN[10])
-                 } while (NN[YN[30]] > YN[25]);
-                 NN[YN[6]] = -YN[0]
-               } return NN[YN[6]] > -YN[0] && NN[YN[17]].push((NN[-YN[112]] | NN[YN[6]] << NN[YN[30]]) & YN[11]), gN(NN[YN[17]])
+                   Ds(ss[ms[9]].push(ss[ms[56]] & ms[10]), ss[ms[56]] >>= ms[3], ss[ms[45]] -= ms[3])
+                 } while (ss[ms[45]] > ms[6]);
+                 ss[-ms[75]] = -ms[0]
+               } return ss[-ms[75]] > -ms[0] && ss[ms[9]].push((ss[ms[56]] | ss[-ms[75]] << ss[ms[45]]) & ms[10]), gs(ss[ms[9]])
```

#### 1814. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14309` → after: `L13831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13831) · [Before (L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14309)

```diff
-           return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = vN(XN[NN[YN[2]]]) : RN[NN[YN[2]]]
+           return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = Ts(Cs[ss[ms[2]]]) : ls[ss[ms[2]]]
```

#### 1815. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14311-L14330` → after: `L13833-L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13833-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13833-L13839) · [Before (L14311-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14311-L14330)

```diff
- 
-         function SN(...NN) {
-           iN(NN[YN[12]] = YN[2], NN[YN[13]] = function(...nN) {
-             return nN[YN[12]] = YN[20], NN[-YN[109]]({}, nN[YN[2]], nN[YN[0]])
-           }, NN[-YN[109]] = function(...nN) {
-             if (iN(nN[YN[12]] = YN[15], nN[YN[15]] = {}), nN[YN[2]][nN[YN[0]] + nN[YN[20]]] !== YN[19]) return nN[YN[2]][nN[YN[0]] + nN[YN[20]]];
-             if (nN[YN[0]] === nN[YN[20]]) return YN[113];
-             for (nN[YN[13]] = YN[2]; nN[YN[13]] < nN[YN[0]].length; nN[YN[13]]++) nN[YN[15]][nN[YN[0]][nN[YN[13]]]] === YN[19] && (nN[YN[15]][nN[YN[0]][nN[YN[13]]]] = YN[2]), nN[YN[15]][nN[YN[20]][nN[YN[13]]]] === YN[19] && (nN[YN[15]][nN[YN[20]][nN[YN[13]]]] = YN[2]), iN(nN[YN[1 … [truncated]
-             for (nN[YN[14]] in nN[YN[15]])
-               if (nN[YN[15]][nN[YN[14]]] !== YN[2]) return nN[YN[2]][nN[YN[0]] + nN[YN[20]]] = YN[40], YN[40];
-             for (nN[YN[23]] = YN[0]; nN[YN[23]] < nN[YN[0]].length; nN[YN[23]]++)
-               if (NN[-YN[109]](nN[YN[2]], nN[YN[0]].substr(YN[2], nN[YN[23]]), nN[YN[20]].substr(YN[2], nN[YN[23]])) && NN[-YN[109]](nN[YN[2]], nN[YN[0]].substr(nN[YN[23]]), nN[YN[20]].substr(nN[YN[23]])) || NN[-YN[109]](nN[YN[2]], nN[YN[0]].substr(YN[2], nN[YN[23]]), nN[YN[20]]. … [truncated]
-             return nN[YN[2]][nN[YN[0]] + nN[YN[20]]] = YN[40], YN[40]
-           }, console.log(NN[YN[13]]))
-         }
-         if (IN(YN[45]) + "4" in JN && SN(), NN[YN[109]] = LN[YN[7]][IN(186) + IN(187)](NN[YN[15]][IN(188)] / ON[YN[35]][IN(189) + IN(190) + IN(191) + "nd"]), NN[YN[109]] > .8) {
- ... (4 more removed lines; see GitHub link above)
+         if (ss[ms[4]] = xs[ms[4]][hs(133) + hs(134)](ss[ms[40]][hs(135)] / ns[ms[62]][hs(136) + hs(137) + hs(138) + "nd"]), ss[ms[4]] > .8) {
+           function Ss(ss) {
+             var ws, Gs, us, ns, cs, Es, Ks;
+             for (Ds(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = ms[2], cs = ms[2], Es = -ms[0]), Ks = ms[2]; Ks < Gs; Ks++) {
+               var bs = 'LFyeK)t9Z;YnH|JWs.U(5cmf<#AQBrvI:NgzPbG%/>3XRdlx8E+!iuja@pS4CqD1"o&OMVkT{~}6,`=w02[*_$]?7^h'.indexOf(ws[Ks]);
+               if (bs !== -ms[0])
+                 if (Es < ms[2]) Es = bs;
```

#### 1816. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14332` → after: `L13841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13841) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14332)

```diff
-                   iN(NN[YN[25]] += NN[YN[5]] * YN[29], NN[YN[89]] |= NN[YN[25]] << NN[YN[23]], NN[YN[23]] += (NN[YN[25]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
+                   Ds(Es += bs * ms[34], ns |= Es << cs, cs += (Es & ms[37]) > ms[38] ? ms[39] : ms[14]);
```

#### 1817. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14334-L14337` → after: `L13843-L13852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13843-L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13843-L13852) · [Before (L14334-L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14334-L14337)

```diff
-                     iN(NN[-YN[67]].push(NN[YN[89]] & YN[11]), NN[YN[89]] >>= YN[10], NN[YN[23]] -= YN[10])
-                   } while (NN[YN[23]] > YN[25]);
-                   NN[YN[25]] = -YN[0]
-                 } return NN[YN[25]] > -YN[0] && NN[-YN[67]].push((NN[YN[89]] | NN[YN[25]] << NN[YN[23]]) & YN[11]), gN(NN[-YN[67]])
+                     Ds(us.push(ns & ms[10]), ns >>= ms[3], cs -= ms[3])
+                   } while (cs > ms[6]);
+                   Es = -ms[0]
+                 }
+             }
+             return Es > -ms[0] && us.push((ns | Es << cs) & ms[10]), gs(us)
+           }
+ 
+           function ts(...ss) {
+             return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = Ss(Cs[ss[ms[2]]]) : ls[ss[ms[2]]]
```

#### 1818. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14341` → after: `L13856-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13856-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13856-L13860) · [Before (L14341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14341)

```diff
-             return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = kN(XN[NN[YN[2]]]) : RN[NN[YN[2]]]
+             Ds(ss[ms[11]] = ms[2], ss[ms[28]] = function(...ws) {
+               return Ds(ws[ms[11]] = ms[40], ws[ms[28]] = {}), ws[ms[29]].length !== ws[ms[2]].length + ws[ms[0]].length ? ms[77] : ss[-ms[76]](ws[ms[2]], ws[ms[0]], ws[ms[29]], ms[2], ms[2], ms[2], ws[ms[28]])
+             }, ss[-ms[76]] = function(...ws) {
+               return Ds(ws[ms[11]] = ms[6], ws[ms[78]] = ms[77]), ws[ms[47]] >= ws[ms[29]].length || (ws[ms[8]]["" + ws[ms[40]] + ws[ms[9]] + ws[ms[47]]] !== ms[18] ? ws[ms[8]]["" + ws[ms[40]] + ws[ms[9]] + ws[ms[47]]] : (ws[ms[29]][ws[ms[47]]] === ws[ms[2]][ws[ms[40]]] && ws[ms[ … [truncated]
+             }, console.log(ss[ms[28]]))
```

#### 1819. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14343` → after: `L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13862) · [Before (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14343)

```diff
-           iN(NN[YN[109]] = YN[0], NN[YN[15]][UN(YN[69])] = 1e5)
+           hs(139) + "z" in rs && Rs(), Ds(ss[ms[4]] = ms[0], ss[ms[40]][ts(140)] = 1e5)
```

#### 1820. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14347` → after: `L13866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13866) · [Before (L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14347)

```diff
-       iN(KN()[nN(193)](HN, uN, NN[YN[39]][YN[51]]), KN()[nN(YN[114])](HN, HN, NN[YN[39]][YN[121]] * NN[YN[109]] / VN), NN[YN[39]][nN(YN[122]) + nN(YN[98])](HN), KN()[nN(196)](NN[YN[15]][YN[79]], NN[YN[39]][YN[51]], uN, NN[YN[109]]));
+       Ds(Ks()[ws(141)](bs, Es, ss[ms[47]][ms[48]]), Ks()[ws(ms[79])](bs, bs, ss[ms[47]][ms[86]] * ss[ms[4]] / cs), ss[ms[47]][ws(ms[87]) + ws(ms[88])](bs), Ks()[ws(144)](ss[ms[40]][ms[53]], ss[ms[47]][ms[48]], Es, ss[ms[4]]));
```

#### 1821. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14349` → after: `L13868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13868) · [Before (L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14349)

```diff
-       if (iN(KN()[nN(YN[115]) + nN(YN[116])](FN, NN[YN[15]][YN[79]]), KN()[nN(YN[114])](FN, FN, eN[nN(197) + nN(198) + YN[7]])), NN[YN[15]][nN(YN[110])] > eN[nN(YN[117]) + nN(YN[118]) + nN(YN[119])]) {
+       if (Ds(Ks()[ws(ms[71]) + ws(ms[72])](os, ss[ms[40]][ms[53]]), Ks()[ws(ms[79])](os, os, Gs[ws(145) + ws(ms[58]) + ms[56]])), ss[ms[40]][ws(ms[73])] > Gs[ws(ms[80]) + ws(ms[81]) + ws(ms[82])]) {
```

#### 1822. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14351-L14353` → after: `L13870-L13872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13870-L13872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13870-L13872) · [Before (L14351-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14351-L14353)

```diff
-           for (iN(NN[YN[12]] = YN[0], NN[YN[16]] = '5ALfl9>HB,Du4v6{UIrP~!MOio|V(j]=Tw@*^Zeh[W:`XN3QxJa;F)&<E%y#Ks}zmS_/."CR+Gcb02n718qtYpd$gk?', NN[YN[20]] = "" + (NN[YN[2]] || ""), NN[-YN[120]] = NN[YN[20]].length, NN[YN[35]] = [], NN[YN[39]] = YN[2], NN[YN[49]] = YN[2], NN[YN[ … [truncated]
-             if (NN[YN[5]] = NN[YN[16]].indexOf(NN[YN[20]][NN[YN[3]]]), NN[YN[5]] !== -YN[0])
-               if (NN[YN[25]] < YN[2]) NN[YN[25]] = NN[YN[5]];
+           for (Ds(ss[ms[11]] = ms[0], ss[-ms[84]] = '5w$9<c@J`*iPY_vs2W}&l"ouURhb,7%;|kgfND?Zj6O[CEA0MI1x+n.^8zB{!L)yme#4(aS>rqT:FGp]QKX=V/dt3H~', ss[ms[57]] = "" + (ss[ms[2]] || ""), ss[-ms[83]] = ss[ms[57]].length, ss[-ms[12]] = [], ss[ms[47]] = ms[2], ss[ms[45]] = ms[2], ss[-m … [truncated]
+             if (ss[ms[62]] = ss[-ms[84]].indexOf(ss[ms[57]][ss[ms[30]]]), ss[ms[62]] !== -ms[0])
+               if (ss[-ms[85]] < ms[2]) ss[-ms[85]] = ss[ms[62]];
```

#### 1823. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14355` → after: `L13874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13874) · [Before (L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14355)

```diff
-                 iN(NN[YN[25]] += NN[YN[5]] * YN[29], NN[YN[39]] |= NN[YN[25]] << NN[YN[49]], NN[YN[49]] += (NN[YN[25]] & YN[31]) > YN[32] ? YN[33] : YN[34]);
+                 Ds(ss[-ms[85]] += ss[ms[62]] * ms[34], ss[ms[47]] |= ss[-ms[85]] << ss[ms[45]], ss[ms[45]] += (ss[-ms[85]] & ms[37]) > ms[38] ? ms[39] : ms[14]);
```

#### 1824. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14357-L14360` → after: `L13876-L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13876-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13876-L13879) · [Before (L14357-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14357-L14360)

```diff
-                   iN(NN[YN[35]].push(NN[YN[39]] & YN[11]), NN[YN[39]] >>= YN[10], NN[YN[49]] -= YN[10])
-                 } while (NN[YN[49]] > YN[25]);
-                 NN[YN[25]] = -YN[0]
-               } return NN[YN[25]] > -YN[0] && NN[YN[35]].push((NN[YN[39]] | NN[YN[25]] << NN[YN[49]]) & YN[11]), gN(NN[YN[35]])
+                   Ds(ss[-ms[12]].push(ss[ms[47]] & ms[10]), ss[ms[47]] >>= ms[3], ss[ms[45]] -= ms[3])
+                 } while (ss[ms[45]] > ms[6]);
+                 ss[-ms[85]] = -ms[0]
+               } return ss[-ms[85]] > -ms[0] && ss[-ms[12]].push((ss[ms[47]] | ss[-ms[85]] << ss[ms[45]]) & ms[10]), gs(ss[-ms[12]])
```

#### 1825. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14364` → after: `L13883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13883) · [Before (L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14364)

```diff
-           return NN[YN[12]] = YN[0], typeof RN[NN[YN[2]]] === YN[18] ? RN[NN[YN[2]]] = QN(XN[NN[YN[2]]]) : RN[NN[YN[2]]]
+           return ss[ms[11]] = ms[0], typeof ls[ss[ms[2]]] === ms[17] ? ls[ss[ms[2]]] = Ws(Cs[ss[ms[2]]]) : ls[ss[ms[2]]]
```

#### 1826. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14366` → after: `L13885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13885) · [Before (L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14366)

```diff
-         FN[YN[0]] = -eN[lN(199) + lN(YN[72]) + YN[7]]
+         os[ms[0]] = -Gs[Vs(ms[61]) + Vs(148) + ms[56]]
```

#### 1827. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14368` → after: `L13887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13887) · [Before (L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14368)

```diff
-       iN(KN()[nN(YN[114])](FN, FN, NN[YN[39]][YN[121]] / VN), NN[YN[39]][nN(YN[122]) + nN(YN[98])](FN), NN[YN[39]][nN(YN[60]) + YN[123]] = eN[nN(YN[60]) + YN[123]])
+       Ds(Ks()[ws(ms[79])](os, os, ss[ms[47]][ms[86]] / cs), ss[ms[47]][ws(ms[87]) + ws(ms[88])](os), ss[ms[47]][ws(ms[89]) + ms[90]] = Gs[ws(ms[89]) + ms[90]])
```

#### 1828. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14370-L14373` → after: `L13889-L13892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13889-L13892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13889-L13892) · [Before (L14370-L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14370-L14373)

```diff
-     var wN = eN(41835),
-       ZN = eN(8925),
-       bN = eN(772),
-       GN = eN(41869);
+     var ys = Gs(41617),
+       Fs = Gs(8693),
+       zs = Gs(743),
+       Os = Gs(41651);
```

#### 1829. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14379-L14380` → after: `L13898-L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13898-L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13898-L13899) · [Before (L14379-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14379-L14380)

```diff
-     var MN, DN, pN, vN, IN, SN, kN, UN, QN, lN, xN;
-     const aN = ["b", 0, 1, 8, 3, "a", 9, 189, 5, "f", 4, 255, "length", 2, 239, "e", "undefined", void 0, 177, 63, 6, "fromCodePoint", 7, 12, "push", 74, 91, 8191, 88, 13, 14, 237, "c", 153, "i", "g", 133, 118, 243, 170, 188, 121, !1, 210, 192, 70, 238, 62, 43, 57, "d", "h", 196, … [truncated]
+     var hs, Ss, ts, Rs, Ws, Vs, Ls, ps, vs, Ys, as;
+     const fs = [64, 0, 1, 210, "c", "a", 9, 4, 5, 6, 98, 8, 255, "length", 2, 3, "b", "undefined", void 0, 49, 63, "fromCodePoint", 7, 12, "push", 66, 11, 238, "i", 144, 91, 163, 8191, 88, 13, 14, 84, 141, 26, "f", 21, 60, "e", 80, "h", 115, 183, "g", 94, 171, 214, 118, 16, 512,  … [truncated]
```

#### 1830. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14383-L14385` → after: `L13902-L13904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13902-L13904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13902-L13904) · [Before (L14383-L14385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14383-L14385)

```diff
-       return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-         for (On(NN[aN[12]] = aN[2], NN[aN[5]] = 'TA0kgaqVBJRoLhszOf,^pMdemQyCID)S1>W]6xlE5XKin#r4!bwj=Y;Z:v2}[*|(@.`F$&NG_3uUH?t~<9+Pc"87{%/', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[aN[4]] = NN[aN[0]].length, NN[aN[10]] = [], NN[aN[8]] = aN[1], NN[aN[9]] = aN[1], NN[aN[7]] = -aN[ … [truncated]
-           if (NN[aN[6]] = NN[aN[5]].indexOf(NN[aN[0]][NN[aN[3]]]), NN[aN[6]] !== -aN[2])
+       return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = function(...ss) {
+         for (Uw(ss[fs[13]] = fs[2], ss[fs[5]] = 'uPDjiKHFTR2$e10qn)+>^=l/"vNW~ca#ZpwC7{`h&(O6gL5?]zrE.mdt3|B%JAQ!M:}bSIUk@o9G,[xV;y*8X_f<Y4s', ss[-fs[0]] = "" + (ss[fs[1]] || ""), ss[fs[4]] = ss[-fs[0]].length, ss[fs[10]] = [], ss[fs[8]] = fs[1], ss[fs[9]] = fs[1], ss[fs[7]] = -f … [truncated]
+           if (ss[fs[6]] = ss[fs[5]].indexOf(ss[-fs[0]][ss[-fs[3]]]), ss[fs[6]] !== -fs[2])
```

#### 1831. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14388` → after: `L13907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13907) · [Before (L14388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14388)

```diff
-               On(NN[aN[7]] += NN[aN[6]] * aN[26], NN[aN[8]] |= NN[aN[7]] << NN[aN[9]], NN[aN[9]] += (NN[aN[7]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+               Uw(ss[fs[7]] += ss[fs[6]] * fs[30], ss[fs[8]] |= ss[fs[7]] << ss[fs[9]], ss[fs[9]] += (ss[fs[7]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1832. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14390` → after: `L13909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13909) · [Before (L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14390)

```diff
-                 On(NN[aN[10]].push(NN[aN[8]] & aN[11]), NN[aN[8]] >>= aN[3], NN[aN[9]] -= aN[3])
+                 Uw(ss[fs[10]].push(ss[fs[8]] & fs[12]), ss[fs[8]] >>= fs[11], ss[fs[9]] -= fs[11])
```

#### 1833. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14393` → after: `L13912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13912) · [Before (L14393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14393)

```diff
-             } return NN[aN[7]] > -aN[2] && NN[aN[10]].push((NN[aN[8]] | NN[aN[7]] << NN[aN[9]]) & aN[11]), EN(NN[aN[10]])
+             } return ss[fs[7]] > -fs[2] && ss[fs[10]].push((ss[fs[8]] | ss[fs[7]] << ss[fs[9]]) & fs[12]), Xs(ss[fs[10]])
```

#### 1834. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14398` → after: `L13917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13917) · [Before (L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14398)

```diff
-       return NN[aN[12]] = aN[2], typeof vN !== aN[16] && vN ? (new vN).decode(new IN(NN[aN[1]])) : typeof SN !== aN[16] && SN ? SN.from(NN[aN[1]]).toString("utf-8") : QN(NN[aN[1]])
+       return ss[fs[13]] = fs[2], typeof Rs !== fs[17] && Rs ? (new Rs).decode(new Ws(ss[fs[1]])) : typeof Vs !== fs[17] && Vs ? Vs.from(ss[fs[1]]).toString("utf-8") : vs(ss[fs[1]])
```

#### 1835. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14402-L14408` → after: `L13921-L13925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13921-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13921-L13925) · [Before (L14402-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14402-L14408)

```diff
-       if (NN[aN[12]] = aN[4], NN[aN[1]] === function(...NN) {
-           return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(NN) {
-             var nN, eN, tN, ON, VN, uN, KN;
-             for (On(nN = "" + (NN || ""), eN = nN.length, tN = [], ON = aN[1], VN = aN[1], uN = -aN[2]), KN = aN[1]; KN < eN; KN++) {
-               var HN = 'N4E57R)091[>w8yALKD_Vlhx*@~6X|e]^3SvW`+#/U}u:%."t2{P<r,zF!k$psqcQ(;=gJj?&GYMdmBCiZHbOofTnIa'.indexOf(nN[KN]);
-               if (HN !== -aN[2])
-                 if (uN < aN[1]) uN = HN;
+       if (ss[fs[13]] = fs[15], ss[fs[1]] === function(...ss) {
+           return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = function(...ss) {
+             for (Uw(ss[fs[13]] = fs[2], ss[fs[27]] = '2DT:(L=R>o/1r03{Qu.AaGJcB,nvIpVg]qSOK!wyh^$s%f+HjNX_W|Z}&i8mxFM;?C#"4z`)5d6*eY7Pb[@~U<9ktEl', ss[fs[14]] = "" + (ss[fs[1]] || ""), ss[-fs[26]] = ss[fs[14]].length, ss[fs[7]] = [], ss[fs[8]] = fs[1], ss[-fs[31]] = fs[1], ss[fs[ … [truncated]
+               if (ss[fs[28]] = ss[fs[27]].indexOf(ss[fs[14]][ss[fs[11]]]), ss[fs[28]] !== -fs[2])
+                 if (ss[fs[29]] < fs[1]) ss[fs[29]] = ss[fs[28]];
```

#### 1836. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14410` → after: `L13927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13927) · [Before (L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14410)

```diff
-                   On(uN += HN * aN[26], ON |= uN << VN, VN += (uN & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                   Uw(ss[fs[29]] += ss[fs[28]] * fs[30], ss[fs[8]] |= ss[fs[29]] << ss[-fs[31]], ss[-fs[31]] += (ss[fs[29]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1837. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14412-L14417` → after: `L13929-L13932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13929-L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13929-L13932) · [Before (L14412-L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14412-L14417)

```diff
-                     On(tN.push(ON & aN[11]), ON >>= aN[3], VN -= aN[3])
-                   } while (VN > aN[22]);
-                   uN = -aN[2]
-                 }
-             }
-             return uN > -aN[2] && tN.push((ON | uN << VN) & aN[11]), EN(tN)
+                     Uw(ss[fs[7]].push(ss[fs[8]] & fs[12]), ss[fs[8]] >>= fs[11], ss[-fs[31]] -= fs[11])
+                   } while (ss[-fs[31]] > fs[22]);
+                   ss[fs[29]] = -fs[2]
+                 } return ss[fs[29]] > -fs[2] && ss[fs[7]].push((ss[fs[8]] | ss[fs[29]] << ss[-fs[31]]) & fs[12]), Xs(ss[fs[7]])
```

#### 1838. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14419` → after: `L13934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13934) · [Before (L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14419)

```diff
-         }(aN[115])) return NN[aN[2]] + NN[aN[13]]
+         }(fs[178])) return ss[fs[2]] + ss[fs[14]]
```

#### 1839. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14426-L14444` → after: `L13941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13941) · [Before (L14426-L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14426-L14444)

```diff
-           On(NN[aN[12]] = aN[1], NN[aN[5]] = function(...nN) {
-             return On(nN[aN[12]] = aN[2], nN[aN[2]] = []), (nN[aN[1]] === aN[2] || nN[aN[1]] >= aN[10]) && NN[aN[38]](nN[aN[2]], [], nN[aN[1]], aN[1]), nN[aN[2]]
-           }, NN[aN[38]] = function(...nN) {
-             for (nN[aN[12]] = aN[10], nN[aN[5]] = nN[aN[4]]; nN[aN[5]] < nN[aN[13]]; nN[aN[5]]++) {
-               if (nN[aN[2]].length !== nN[aN[5]]) return;
-               for (nN[aN[8]] = aN[1]; nN[aN[8]] < nN[aN[13]]; nN[aN[8]]++) NN[-aN[41]](nN[aN[2]], [nN[aN[5]], nN[aN[8]]]) && (On(nN[aN[2]].push([nN[aN[5]], nN[aN[8]]]), NN[aN[38]](nN[aN[1]], nN[aN[2]], nN[aN[13]], nN[aN[5]] + aN[2])), nN[aN[2]].length === nN[aN[13]] && nN[aN[1]]. … [truncated]
-             }
-           }, NN[aN[4]] = function(...NN) {
-             for (On(NN[aN[12]] = aN[2], NN[aN[5]] = [], NN[aN[40]] = NN[aN[1]].length), NN[aN[39]] = aN[1]; NN[aN[39]] < NN[aN[40]]; NN[aN[39]]++)
-               for (NN[aN[5]][NN[aN[39]]] = "", NN[aN[10]] = aN[1]; NN[aN[10]] < NN[aN[40]]; NN[aN[10]]++) NN[aN[5]][NN[aN[39]]] += NN[aN[1]][NN[aN[39]]][aN[2]] === NN[aN[10]] ? aN[164] : aN[165];
-             return NN[aN[5]]
-           }, NN[-aN[41]] = function(NN, nN) {
-             var eN, tN = NN.length;
-             for (eN = aN[1]; eN < tN; eN++) {
-               if (NN[eN][aN[1]] === nN[aN[1]] || NN[eN][aN[2]] === nN[aN[2]]) return aN[42];
-               if (Math.abs((NN[eN][aN[1]] - nN[aN[1]]) / (NN[eN][aN[2]] - nN[aN[2]])) === aN[2]) return aN[42]
- ... (3 more removed lines; see GitHub link above)
+           ss[fs[13]] = fs[1]
```

#### 1840. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14446` → after: `L13943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13943) · [Before (L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14446)

```diff
-           return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = ON(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
+           return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = ns(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
```

#### 1841. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14448-L14450` → after: `L13945-L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13945-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13945-L13947) · [Before (L14448-L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14448-L14450)

```diff
-           for (On(NN[aN[12]] = aN[2], NN[aN[33]] = '3IFu,jcU&~(G^64Dz|CxavZBqHN9{_p`)@J[rgoAt2=/?iOkXeYM5n}y8KT1>Q%"dswbS:+<l.!EP$]fV;R0#7W*mLh', NN[aN[13]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[aN[13]].length, NN[aN[10]] = [], NN[aN[36]] = aN[1], NN[-aN[37]] = aN[1], NN[aN[3 … [truncated]
-             if (NN[aN[34]] = NN[aN[33]].indexOf(NN[aN[13]][NN[-aN[31]]]), NN[aN[34]] !== -aN[2])
-               if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[aN[34]];
+           for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = 'unUciOslCePQjax=!$b/SztgWFBY~"4Aq`(h}16L,G<p_9HN7:X|R@*.5>y?^]T0vMVZ3J2D;wf8Emk&+{#)IK[odr%', ss[fs[16]] = "" + (ss[fs[1]] || ""), ss[fs[15]] = ss[fs[16]].length, ss[fs[40]] = [], ss[fs[8]] = fs[1], ss[fs[39]] = fs[1], ss[-fs[38] … [truncated]
+             if (ss[fs[37]] = ss[fs[2]].indexOf(ss[fs[16]][ss[-fs[36]]]), ss[fs[37]] !== -fs[2])
+               if (ss[-fs[38]] < fs[1]) ss[-fs[38]] = ss[fs[37]];
```

#### 1842. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14452` → after: `L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13949) · [Before (L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14452)

```diff
-                 On(NN[aN[35]] += NN[aN[34]] * aN[26], NN[aN[36]] |= NN[aN[35]] << NN[-aN[37]], NN[-aN[37]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                 Uw(ss[-fs[38]] += ss[fs[37]] * fs[30], ss[fs[8]] |= ss[-fs[38]] << ss[fs[39]], ss[fs[39]] += (ss[-fs[38]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1843. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14454-L14494` → after: `L13951-L13961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13951-L13961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13951-L13961) · [Before (L14454-L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14454-L14494)

```diff
-                   On(NN[aN[10]].push(NN[aN[36]] & aN[11]), NN[aN[36]] >>= aN[3], NN[-aN[37]] -= aN[3])
-                 } while (NN[-aN[37]] > aN[22]);
-                 NN[aN[35]] = -aN[2]
-               } return NN[aN[35]] > -aN[2] && NN[aN[10]].push((NN[aN[36]] | NN[aN[35]] << NN[-aN[37]]) & aN[11]), EN(NN[aN[10]])
-         }), PN(110) in WN && uN(), On(KN = void 0, HN = {
-           [VN(aN[311])]: function(...NN) {
-             function nN(...NN) {
-               return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-                 for (On(NN[aN[12]] = aN[2], NN[aN[44]] = '8DTUnMGQcbtiHS]Z=`a1vm$2fld#x|g^@zy}CpVXB7u<;[AErF"YwK+%O6N~3o*q>L9(&!Pe{jhRI4k0,5W/?s)._J:', NN[aN[13]] = "" + (NN[aN[1]] || ""), NN[aN[4]] = NN[aN[13]].length, NN[aN[10]] = [], NN[aN[15]] = aN[1], NN[aN[45]] = aN[1], NN[ … [truncated]
-                   if (NN[aN[6]] = NN[aN[44]].indexOf(NN[aN[13]][NN[-aN[43]]]), NN[aN[6]] !== -aN[2])
-                     if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[aN[6]];
-                     else {
-                       On(NN[aN[35]] += NN[aN[6]] * aN[26], NN[aN[15]] |= NN[aN[35]] << NN[aN[45]], NN[aN[45]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                       do {
-                         On(NN[aN[10]].push(NN[aN[15]] & aN[11]), NN[aN[15]] >>= aN[3], NN[aN[45]] -= aN[3])
-                       } while (NN[aN[45]] > aN[22]);
- ... (25 more removed lines; see GitHub link above)
+                   Uw(ss[fs[40]].push(ss[fs[8]] & fs[12]), ss[fs[8]] >>= fs[11], ss[fs[39]] -= fs[11])
+                 } while (ss[fs[39]] > fs[22]);
+                 ss[-fs[38]] = -fs[2]
+               } return ss[-fs[38]] > -fs[2] && ss[fs[40]].push((ss[fs[8]] | ss[-fs[38]] << ss[fs[39]]) & fs[12]), Xs(ss[fs[40]])
+         }), cs(fs[36]) in ds && Es(), Uw(Ks = void 0, bs = {
+           [cs(87)]: function(...ss) {
+             function ws(ss) {
+               return typeof hs[ss] === fs[17] ? hs[ss] = function(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = '4!v2_:w;S|3GDVUQB}Z]?IeFW5KtT$cu^P6,j<X~&N`7yYx*[@8arfs%0d+AnCk>=JmE/"ibR9{#g1LhzHloO(p)q.M', ss[fs[14]] = "" + (ss[fs[1]] || ""), ss[fs[4]] = ss[fs[14]].length, ss[fs[7]] = [], ss[fs[42]] = fs[1], ss[-fs[8]] = fs[1], ss[fs … [truncated]
+                   if (ss[fs[6]] = ss[fs[2]].indexOf(ss[fs[14]][ss[fs[11]]]), ss[fs[6]] !== -fs[2])
+                     if (ss[fs[22]] < fs[1]) ss[fs[22]] = ss[fs[6]];
```

#### 1844. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14496` → after: `L13963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13963) · [Before (L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14496)

```diff
-                       On(NN[aN[35]] += NN[-aN[53]] * aN[26], NN[aN[8]] |= NN[aN[35]] << NN[aN[20]], NN[aN[20]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                       Uw(ss[fs[22]] += ss[fs[6]] * fs[30], ss[fs[42]] |= ss[fs[22]] << ss[-fs[8]], ss[-fs[8]] += (ss[fs[22]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1845. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14498-L14502` → after: `L13965-L13969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13965-L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13965-L13969) · [Before (L14498-L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14498-L14502)

```diff
-                         On(NN[aN[50]].push(NN[aN[8]] & aN[11]), NN[aN[8]] >>= aN[3], NN[aN[20]] -= aN[3])
-                       } while (NN[aN[20]] > aN[22]);
-                       NN[aN[35]] = -aN[2]
-                     } return NN[aN[35]] > -aN[2] && NN[aN[50]].push((NN[aN[8]] | NN[aN[35]] << NN[aN[20]]) & aN[11]), EN(NN[aN[50]])
-               }(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
+                         Uw(ss[fs[7]].push(ss[fs[42]] & fs[12]), ss[fs[42]] >>= fs[11], ss[-fs[8]] -= fs[11])
+                       } while (ss[-fs[8]] > fs[22]);
+                       ss[fs[22]] = -fs[2]
+                     } return ss[fs[22]] > -fs[2] && ss[fs[7]].push((ss[fs[42]] | ss[fs[22]] << ss[-fs[8]]) & fs[12]), Xs(ss[fs[7]])
+               }(Ss[ss]) : hs[ss]
```

#### 1846. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14504-L14515` → after: `L13971-L13974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13971-L13974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13971-L13974) · [Before (L14504-L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14504-L14515)

```diff
-             nN(aN[81]) in WN && function(...NN) {
-               On(NN[aN[12]] = aN[1], NN[aN[0]] = function(NN) {
-                 var nN, eN, tN, ON, VN = NN.length;
-                 for (On(nN = [], eN = aN[1], tN = aN[1], NN.sort(((NN, nN) => NN - nN))), ON = aN[1]; ON < VN; ON++)
-                   if (!(ON > aN[1] && NN[ON] === NN[ON - aN[2]]))
-                     for (On(eN = ON + aN[2], tN = VN - aN[2]); eN < tN;)
-                       if (NN[ON] + NN[eN] + NN[tN] < aN[1]) eN++;
-                       else if (NN[ON] + NN[eN] + NN[tN] > aN[1]) tN--;
-                 else {
-                   for (nN.push([NN[ON], NN[eN], NN[tN]]); eN < tN && NN[eN] === NN[eN + aN[2]];) eN++;
-                   for (; eN < tN && NN[tN] === NN[tN - aN[2]];) tN--;
-                   On(eN++, tN--)
+             ws(fs[33]) in ds && function(...ss) {
+               Uw(ss[fs[13]] = fs[1], ss[-fs[68]] = function(...ss) {
+                 function ws(...ss) {
+                   return ss[fs[13]] = fs[2], Ks(cs(Zs(ss[fs[1]])))
```

#### 1847. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14590-L14601` → after: `L13978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13978) · [Before (L14590-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14590-L14601)

```diff
-                   return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-                     for (On(NN[aN[12]] = aN[2], NN[aN[2]] = 'xtZANpYSVPObo=[B#wmz2`?v*"8)qu^(jMfWTr.cs;FD,E5gQ@!Xy096$eIGRUa/n~|i<d_J}+hk]K:31lL4&%{HC>7', NN[aN[13]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[aN[13]].length, NN[aN[10]] = [], NN[aN[15]] = aN[1], NN[aN[20]] = aN[1], … [truncated]
-                       if (NN[aN[34]] = NN[aN[2]].indexOf(NN[aN[13]][NN[aN[51]]]), NN[aN[34]] !== -aN[2])
-                         if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[aN[34]];
-                         else {
-                           On(NN[aN[35]] += NN[aN[34]] * aN[26], NN[aN[15]] |= NN[aN[35]] << NN[aN[20]], NN[aN[20]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                           do {
-                             On(NN[aN[10]].push(NN[aN[15]] & aN[11]), NN[aN[15]] >>= aN[3], NN[aN[20]] -= aN[3])
-                           } while (NN[aN[20]] > aN[22]);
-                           NN[aN[35]] = -aN[2]
-                         } return NN[aN[35]] > -aN[2] && NN[aN[10]].push((NN[aN[15]] | NN[aN[35]] << NN[aN[20]]) & aN[11]), EN(NN[aN[10]])
-                   }(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
+                   return ss[fs[13]] = fs[14], Ks(Es(Zs(ss[fs[1]]), Zs(ss[fs[2]])))
```

#### 1848. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14605-L14680` → after: `L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13982) · [Before (L14605-L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14605-L14680)

```diff
-                   if (NN[aN[12]] = aN[2], !NN[aN[1]]) return -aN[2];
-                   const nN = eN(NN[aN[1]].left),
-                     tN = eN(NN[aN[1]].right),
-                     ON = Math.abs(nN - tN);
-                   if (nN === 1 / 0 || tN === 1 / 0 || ON > aN[2]) return 1 / 0;
-                   return Math.max(nN, tN) + aN[2]
-                 }
-                 NN[aN[12]] = aN[1], window[nN(130) + nN(aN[92]) + nN(aN[244]) + "_"] = {
-                   buildCharacterMap: function(NN) {
-                     const nN = {};
-                     for (let eN of NN.replace(/[^w]/g, "").toLowerCase()) nN[eN] = nN[eN] + aN[2] || aN[2];
-                     return nN
-                   },
-                   isAnagrams: function(...NN) {
-                     NN[aN[12]] = aN[13];
-                     const nN = buildCharMap(NN[aN[1]]),
- ... (60 more removed lines; see GitHub link above)
+                   return ss[fs[13]] = fs[14], bs(Es(Zs(ss[fs[1]]), Zs(ss[fs[2]])))
```

#### 1849. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14685-L14771` → after: `L13985-L13987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13985-L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13985-L13987) · [Before (L14685-L14771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14685-L14771)

```diff
-               function VN(...NN) {
-                 return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = ON(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
-               }
- 
-               function uN(...NN) {
-                 NN[aN[12]] = aN[1];
-                 const nN = require("big-integer");
-                 On(NN[aN[5]] = class {
-                   static randomPrime(...NN) {
-                     NN[aN[12]] = aN[2];
-                     const eN = nN.one.shiftLeft(NN[aN[1]] - aN[2]),
-                       tN = nN.one.shiftLeft(NN[aN[1]]).prev();
-                     for (; aN[68];) {
-                       let NN = nN.randBetween(eN, tN);
-                       if (NN.isProbablePrime(aN[111])) return NN
-                     }
- ... (71 more removed lines; see GitHub link above)
+                 function ns(...ss) {
+                   return ss[fs[13]] = fs[15], os(Es(Zs(ss[fs[1]]), Zs(ss[fs[2]])), ss[fs[14]])
+                 }
```

#### 1850. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14773-L14775` → after: `L13989-L13991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13989-L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13989-L13991) · [Before (L14773-L14775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14773-L14775)

```diff
-               function ON(...NN) {
-                 return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = tN(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
-               }
+                 function cs(...ss) {
+                   return ss[fs[13]] = fs[2], Ps(gs(Us(ss[fs[1]]), ss[fs[1]].length * fs[11]))
+                 }
```

#### 1851. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14777-L14778` → after: `L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13993) · [Before (L14777-L14778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14777-L14778)

```diff
-               function VN() {
-                 ! function(...NN) {
+                 function Es(...ss) {
```

#### 1852. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14780-L14781` → after: `L13995-L14004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13995-L14004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L13995-L14004) · [Before (L14780-L14781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14780-L14781)

```diff
-                     for (On(NN[aN[12]] = aN[2], NN[aN[2]] = [], NN[aN[84]] = aN[1], NN[aN[32]] = NN[aN[1]].length, NN[aN[50]] = aN[17], NN[aN[15]] = aN[17]); NN[aN[84]] < NN[aN[32]];) On(NN[aN[50]] = NN[aN[1]].charCodeAt(NN[aN[84]]++), NN[aN[50]] >= aN[89] && NN[aN[50]] <= aN[119 … [truncated]
-                     return NN[aN[2]]
+                     for (Uw(ss[fs[13]] = fs[2], ss[fs[50]] = ',}.BA54(yC^6|3{`~@TfoH/VU)dF8cPEvI0bl#iJ7aMz[L91XGKmxS"DZgO&WuQq>$2hk_w?!;+Y<N%enj]t*pR=:sr', ss[-fs[48]] = "" + (ss[fs[1]] || ""), ss[-fs[15]] = ss[-fs[48]].length, ss[fs[7]] = [], ss[-fs[6]] = fs[1], ss[fs[39]] = fs[ … [truncated]
+                       if (ss[fs[28]] = ss[fs[50]].indexOf(ss[-fs[48]][ss[-fs[49]]]), ss[fs[28]] !== -fs[2])
+                         if (ss[fs[47]] < fs[1]) ss[fs[47]] = ss[fs[28]];
+                         else {
+                           Uw(ss[fs[47]] += ss[fs[28]] * fs[30], ss[-fs[6]] |= ss[fs[47]] << ss[fs[39]], ss[fs[39]] += (ss[fs[47]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                           do {
+                             Uw(ss[fs[7]].push(ss[-fs[6]] & fs[12]), ss[-fs[6]] >>= fs[11], ss[fs[39]] -= fs[11])
+                           } while (ss[fs[39]] > fs[22]);
+                           ss[fs[47]] = -fs[2]
+                         } return ss[fs[47]] > -fs[2] && ss[fs[7]].push((ss[-fs[6]] | ss[fs[47]] << ss[fs[39]]) & fs[12]), Xs(ss[fs[7]])
```

#### 1853. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14785-L14803` → after: `L14008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14008) · [Before (L14785-L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14785-L14803)

```diff
-                     if (NN[aN[12]] = aN[2], NN[aN[1]] >= aN[89] && NN[aN[1]] <= aN[120]) {
-                       function nN(...NN) {
-                         for (On(NN[aN[12]] = aN[2], NN[aN[5]] = '`(,<{@w)+8;*v|!uCD1Hx]hWONy$glmiF=EK}6Va5X%ezZIsGpBr4"LQJobk/U.qn[tPcS?7A03T~f2R>9M_#&:dYj^', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[aN[4]] = NN[aN[0]].length, NN[aN[10]] = [], NN[-aN[93]] = aN[1], NN[aN[91]] = aN[1 … [truncated]
-                           if (NN[aN[34]] = NN[aN[5]].indexOf(NN[aN[0]][NN[aN[92]]]), NN[aN[34]] !== -aN[2])
-                             if (NN[aN[13]] < aN[1]) NN[aN[13]] = NN[aN[34]];
-                             else {
-                               On(NN[aN[13]] += NN[aN[34]] * aN[26], NN[-aN[93]] |= NN[aN[13]] << NN[aN[91]], NN[aN[91]] += (NN[aN[13]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                               do {
-                                 On(NN[aN[10]].push(NN[-aN[93]] & aN[11]), NN[-aN[93]] >>= aN[3], NN[aN[91]] -= aN[3])
-                               } while (NN[aN[91]] > aN[22]);
-                               NN[aN[13]] = -aN[2]
-                             } return NN[aN[13]] > -aN[2] && NN[aN[10]].push((NN[-aN[93]] | NN[aN[13]] << NN[aN[91]]) & aN[11]), EN(NN[aN[10]])
-                       }
- 
-                       function eN(...NN) {
-                         return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = nN(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
- ... (3 more removed lines; see GitHub link above)
+                     return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = ws(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
```

#### 1854. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14807` → after: `L14021-L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14021-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14021-L14030) · [Before (L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14807)

```diff
-                     return nN[aN[12]] = aN[13], NN[-aN[87]](nN[aN[1]] >> nN[aN[2]] & aN[19] | aN[65])
+                     for (Uw(ss[fs[13]] = fs[2], ss[fs[5]] = 'A$PH/`x"utS&N;4~oXbsVW^}n.m+65fMQFK{wJ7L?a[cB*|I_z@)T9l0!ZEODv%],k(1CYi>832p=h:y#jqed<RrGUg', ss[fs[14]] = "" + (ss[fs[1]] || ""), ss[fs[15]] = ss[fs[14]].length, ss[fs[54]] = [], ss[fs[42]] = fs[1], ss[fs[39]] = fs[1], … [truncated]
+                       if (ss[fs[6]] = ss[fs[5]].indexOf(ss[fs[14]][ss[fs[11]]]), ss[fs[6]] !== -fs[2])
+                         if (ss[fs[47]] < fs[1]) ss[fs[47]] = ss[fs[6]];
+                         else {
+                           Uw(ss[fs[47]] += ss[fs[6]] * fs[30], ss[fs[42]] |= ss[fs[47]] << ss[fs[39]], ss[fs[39]] += (ss[fs[47]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                           do {
+                             Uw(ss[fs[54]].push(ss[fs[42]] & fs[12]), ss[fs[42]] >>= fs[11], ss[fs[39]] -= fs[11])
+                           } while (ss[fs[39]] > fs[22]);
+                           ss[fs[47]] = -fs[2]
+                         } return ss[fs[47]] > -fs[2] && ss[fs[54]].push((ss[fs[42]] | ss[fs[47]] << ss[fs[39]]) & fs[12]), Xs(ss[fs[54]])
```

#### 1855. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14811` → after: `L14034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14034) · [Before (L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14811)

```diff
-                     return nN[aN[12]] = aN[2], (4294967168 & nN[aN[1]]) == aN[1] ? NN[-aN[87]](nN[aN[1]]) : (nN[aN[2]] = "", (4294965248 & nN[aN[1]]) == aN[1] ? nN[aN[2]] = NN[-aN[87]](nN[aN[1]] >> aN[20] & aN[94] | aN[44]) : (4294901760 & nN[aN[1]]) == aN[1] ? On(eN(nN[aN[1]]),  … [truncated]
+                     return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = Es(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
```

#### 1856. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14814-L14833` → after: `L14045-L14058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14045-L14058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14045-L14058) · [Before (L14814-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14814-L14833)

```diff
-                   function uN() {
-                     var nN;
-                     if (NN[aN[13]] >= NN[-aN[94]]) {
-                       function eN(...NN) {
-                         for (On(NN[aN[12]] = aN[2], NN[aN[5]] = 'N/6|]Dgxq(1<*I~zQe72{RHJZ8#w,BdyXj}^K4V3M[9;Y+)$rOE=%&v:@5WTmFhUnkbpslcASoif!"L>uG0`PC_?t.a', NN[aN[13]] = "" + (NN[aN[1]] || ""), NN[aN[4]] = NN[aN[13]].length, NN[aN[10]] = [], NN[aN[15]] = aN[1], NN[aN[20]] = aN[ … [truncated]
-                           if (NN[aN[34]] = NN[aN[5]].indexOf(NN[aN[13]][NN[aN[29]]]), NN[aN[34]] !== -aN[2])
-                             if (NN[aN[22]] < aN[1]) NN[aN[22]] = NN[aN[34]];
-                             else {
-                               On(NN[aN[22]] += NN[aN[34]] * aN[26], NN[aN[15]] |= NN[aN[22]] << NN[aN[20]], NN[aN[20]] += (NN[aN[22]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                               do {
-                                 On(NN[aN[10]].push(NN[aN[15]] & aN[11]), NN[aN[15]] >>= aN[3], NN[aN[20]] -= aN[3])
-                               } while (NN[aN[20]] > aN[22]);
-                               NN[aN[22]] = -aN[2]
-                             } return NN[aN[22]] > -aN[2] && NN[aN[10]].push((NN[aN[15]] | NN[aN[22]] << NN[aN[20]]) & aN[11]), EN(NN[aN[10]])
-                       }
- 
- ... (4 more removed lines; see GitHub link above)
+                 function bs(...ws) {
+                   function Gs(ss) {
+                     var ws, Gs, us, ns, cs, Es, Ks, bs = 'J6HpgErXbGqaQdVKzDk1nUitFN{#uYR+MI,9hWv}0S?OToms>L8/(l7&"@jxe5C.cB;A~fw4!*PZ_23y`|%<):^=$][';
+                     for (Uw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = fs[1], cs = fs[1], Es = -fs[2]), Ks = fs[1]; Ks < Gs; Ks++) {
+                       var os = bs.indexOf(ws[Ks]);
+                       if (os !== -fs[2])
+                         if (Es < fs[1]) Es = os;
+                         else {
+                           Uw(Es += os * fs[30], ns |= Es << cs, cs += (Es & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                           do {
+                             Uw(us.push(ns & fs[12]), ns >>= fs[11], cs -= fs[11])
+                           } while (cs > fs[22]);
+                           Es = -fs[2]
+                         }
```

#### 1857. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14835-L14849` → after: `L14060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14060) · [Before (L14835-L14849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14835-L14849)

```diff
-                     if (On(nN = NN[aN[102]][NN[aN[13]]] & aN[11], NN[aN[13]]++), (nN & aN[44]) == aN[65]) return nN & aN[19];
-                     throw Error(function(...NN) {
-                       return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-                         for (On(NN[aN[12]] = aN[2], NN[aN[5]] = 'vKJnqkjbOHexNZ&y@l~?LiAQ[|X.V*:%Y(d#"7TBMCr},a38256mGhc!;9fP>]u4s^{D1FwSE<+0UWg`_/R$o=ptz)I', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[aN[4]] = NN[aN[0]].length, NN[aN[63]] = [], NN[aN[15]] = aN[1], NN[aN[20]] = aN[1] … [truncated]
-                           if (NN[aN[6]] = NN[aN[5]].indexOf(NN[aN[0]][NN[aN[99]]]), NN[aN[6]] !== -aN[2])
-                             if (NN[aN[100]] < aN[1]) NN[aN[100]] = NN[aN[6]];
-                             else {
-                               On(NN[aN[100]] += NN[aN[6]] * aN[26], NN[aN[15]] |= NN[aN[100]] << NN[aN[20]], NN[aN[20]] += (NN[aN[100]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                               do {
-                                 On(NN[aN[63]].push(NN[aN[15]] & aN[11]), NN[aN[15]] >>= aN[3], NN[aN[20]] -= aN[3])
-                               } while (NN[aN[20]] > aN[22]);
-                               NN[aN[100]] = -aN[2]
-                             } return NN[aN[100]] > -aN[2] && NN[aN[63]].push((NN[aN[15]] | NN[aN[100]] << NN[aN[20]]) & aN[11]), EN(NN[aN[63]])
-                       }(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
-                     }(aN[152]))
+                     return Es > -fs[2] && us.push((ns | Es << cs) & fs[12]), Xs(us)
```

#### 1858. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14853-L14865` → after: `L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14064) · [Before (L14853-L14865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14853-L14865)

```diff
-                     if (On(nN[aN[12]] = aN[1], nN[aN[5]] = aN[17], nN[-aN[101]] = aN[17], nN[aN[13]] = aN[17], nN[aN[4]] = aN[17], nN[aN[10]] = aN[17]), NN[aN[13]] > NN[-aN[94]]) throw Error(ON(169));
-                     if (NN[aN[13]] == NN[-aN[94]]) return aN[42];
-                     if (On(nN[aN[5]] = NN[aN[102]][NN[aN[13]]] & aN[11], NN[aN[13]]++), (nN[aN[5]] & aN[65]) == aN[1]) return nN[aN[5]];
-                     if ((nN[aN[5]] & aN[103]) == aN[44]) {
-                       if (On(nN[-aN[101]] = uN(), nN[aN[10]] = (nN[aN[5]] & aN[94]) << aN[20] | nN[-aN[101]]), nN[aN[10]] >= aN[65]) return nN[aN[10]];
-                       throw Error(ON(aN[39]))
-                     }
-                     if ((nN[aN[5]] & aN[104]) == aN[103]) {
-                       if (On(nN[-aN[101]] = uN(), nN[aN[13]] = uN(), nN[aN[10]] = (nN[aN[5]] & aN[69]) << aN[23] | nN[-aN[101]] << aN[20] | nN[aN[13]]), nN[aN[10]] >= 2048) return eN(nN[aN[10]]), nN[aN[10]];
-                       throw Error(ON(aN[39]))
-                     }
-                     if ((nN[aN[5]] & aN[178]) == aN[104] && (On(nN[-aN[101]] = uN(), nN[aN[13]] = uN(), nN[aN[4]] = uN(), nN[aN[10]] = (nN[aN[5]] & aN[22]) << aN[95] | nN[-aN[101]] << aN[23] | nN[aN[13]] << aN[20] | nN[aN[4]]), nN[aN[10]] >= aN[86] && nN[aN[10]] <= 1114111)) retu … [truncated]
-                     throw Error(ON(aN[112]))
+                     return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = Gs(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
```

#### 1859. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14867-L14908` → after: `L14066-L14074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14066-L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14066-L14074) · [Before (L14867-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14867-L14908)

```diff
-                   NN[aN[12]] = aN[2], NN[-aN[87]] = String.fromCharCode, On(NN[aN[102]] = aN[17], NN[-aN[94]] = aN[17], NN[aN[13]] = aN[17]), On(NN[aN[1]].version = function(...NN) {
-                     return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-                       for (On(NN[aN[12]] = aN[2], NN[aN[5]] = 'JOQxD8N~^#+E:Zwk1]![zjF$}yqdS4T*Ybp|Bh592lmrgv{%W0@K(i?,s7LCP>Ve.3u6&=`UXfatRAoM<IHGc)/;"_n', NN[aN[13]] = "" + (NN[aN[1]] || ""), NN[aN[82]] = NN[aN[13]].length, NN[aN[50]] = [], NN[aN[8]] = aN[1], NN[aN[20]] = aN[1] … [truncated]
-                         if (NN[aN[34]] = NN[aN[5]].indexOf(NN[aN[13]][NN[aN[3]]]), NN[aN[34]] !== -aN[2])
-                           if (NN[-aN[83]] < aN[1]) NN[-aN[83]] = NN[aN[34]];
-                           else {
-                             On(NN[-aN[83]] += NN[aN[34]] * aN[26], NN[aN[8]] |= NN[-aN[83]] << NN[aN[20]], NN[aN[20]] += (NN[-aN[83]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                             do {
-                               On(NN[aN[50]].push(NN[aN[8]] & aN[11]), NN[aN[8]] >>= aN[3], NN[aN[20]] -= aN[3])
-                             } while (NN[aN[20]] > aN[22]);
-                             NN[-aN[83]] = -aN[2]
-                           } return NN[-aN[83]] > -aN[2] && NN[aN[50]].push((NN[aN[8]] | NN[-aN[83]] << NN[aN[20]]) & aN[11]), EN(NN[aN[50]])
-                     }(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
-                   }(aN[157]), NN[aN[1]].encode = function(...NN) {
-                     for (On(NN[aN[12]] = aN[2], NN[aN[2]] = nN(NN[aN[1]]), NN[aN[0]] = NN[aN[2]].length, NN[aN[96]] = -aN[2], NN[aN[97]] = aN[17], NN[aN[98]] = ""); ++NN[aN[96]] < NN[aN[0]];) On(NN[aN[97]] = NN[aN[2]][NN[aN[96]]], NN[aN[98]] += VN(NN[aN[97]]));
-                     return NN[aN[98]]
- ... (26 more removed lines; see GitHub link above)
+                   ws[fs[13]] = fs[2];
+                   try {
+                     ss[fs[4]]
+                   } catch (ns) {
+                     ss[fs[4]] = ""
+                   }
+                   for (Uw(ws[fs[2]] = us(99) + us(fs[366]) + us(101) + us(fs[230]) + us(103), ws[fs[16]] = "", ws[fs[15]] = ws[fs[1]].length), ws[fs[7]] = fs[1]; ws[fs[7]] < ws[fs[15]]; ws[fs[7]] += fs[15])
+                     for (ws[fs[42]] = ws[fs[1]].charCodeAt(ws[fs[7]]) << fs[52] | (ws[fs[7]] + fs[2] < ws[fs[15]] ? ws[fs[1]].charCodeAt(ws[fs[7]] + fs[2]) << fs[11] : fs[1]) | (ws[fs[7]] + fs[14] < ws[fs[15]] ? ws[fs[1]].charCodeAt(ws[fs[7]] + fs[14]) : fs[1]), ws[-fs[57]] = fs[ … [truncated]
+                   return ws[fs[16]]
```

#### 1860. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14913-L14915` → after: `L14077-L14087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14077-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14077-L14087) · [Before (L14913-L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14913-L14915)

```diff
-               function KN(NN) {
-                 return typeof MN[NN] === aN[16] ? MN[NN] = uN(DN[NN]) : MN[NN]
-               }
+                 function os(ss, ws) {
+                   var Gs, us, ns, cs, Es, Ks, bs, os, Zs = ws.length;
+                   for (Gs = Array(), us = Array(Math.ceil(ss.length / fs[14])), Es = fs[1]; Es < us.length; Es++) us[Es] = ss.charCodeAt(Es * fs[14]) << fs[11] | ss.charCodeAt(Es * fs[14] + fs[2]);
+                   for (; us.length > fs[1];) {
+                     for (Uw(os = Array(), bs = fs[1]), Es = fs[1]; Es < us.length; Es++) Uw(bs = (bs << fs[52]) + us[Es], Ks = Math.floor(bs / Zs), bs -= Ks * Zs), (os.length > fs[1] || Ks > fs[1]) && (os[os.length] = Ks);
+                     Uw(Gs[Gs.length] = bs, us = os)
+                   }
+                   for (ns = "", Es = Gs.length - fs[2]; Es >= fs[1]; Es--) ns += ws.charAt(Gs[Es]);
+                   for (cs = Math.ceil(ss.length * fs[11] / (Math.log(ws.length) / Math.log(fs[14]))), Es = ns.length; Es < cs; Es++) ns = ws[fs[1]] + ns;
+                   return ns
+                 }
```

#### 1861. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14917-L14920` → after: `L14089-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14089-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14089-L14143) · [Before (L14917-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14917-L14920)

```diff
-               function HN(...NN) {
-                 On(NN[aN[12]] = aN[1], NN[aN[128]] = function(...NN) {
-                   function nN(...NN) {
-                     return NN[aN[12]] = aN[13], VN(tN(uN(NN[aN[1]]), uN(NN[aN[2]])))
+                 function Zs(...ss) {
+                   var ws, Gs;
+                   for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = "", ss[fs[16]] = -fs[2]); ++ss[fs[16]] < ss[fs[1]].length;) Uw(ws = ss[fs[1]].charCodeAt(ss[fs[16]]), Gs = ss[fs[16]] + fs[2] < ss[fs[1]].length ? ss[fs[1]].charCodeAt(ss[fs[16]] + fs[2]) : fs[1]), fs[85] <= ws && ws <= fs … [truncated]
+                   return ss[fs[2]]
+                 }
+ 
+                 function Us(...ss) {
+                   for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = Array(ss[fs[1]].length >> fs[14])), ss[fs[62]] = fs[1]; ss[fs[62]] < ss[fs[2]].length; ss[fs[62]]++) ss[fs[2]][ss[fs[62]]] = fs[1];
+                   for (ss[fs[62]] = fs[1]; ss[fs[62]] < ss[fs[1]].length * fs[11]; ss[fs[62]] += fs[11]) ss[fs[2]][ss[fs[62]] >> fs[8]] |= (ss[fs[1]].charCodeAt(ss[fs[62]] / fs[11]) & fs[12]) << fs[63] - ss[fs[62]] % fs[64];
+                   return ss[fs[2]]
+                 }
+ 
+                 function Ps(ss) {
+                   var ws, Gs = "";
+                   for (ws = fs[1]; ws < ss.length * fs[64]; ws += fs[11]) Gs += String.fromCharCode(ss[ws >> fs[8]] >>> fs[63] - ws % fs[64] & fs[12]);
+                   return Gs
+ ... (39 more added lines; see GitHub link above)
```

#### 1862. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14924` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14170) · [Before (L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14924)

```diff
-                     return NN[aN[12]] = aN[4],
+                     return ws[fs[13]] = fs[14],
```

#### 1863. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14926-L14930` → after: `L14172-L14190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14172-L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14172-L14190) · [Before (L14926-L14930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14926-L14930)

```diff
-                         var nN, eN, tN, ON;
-                         for (On(NN[aN[12]] = aN[13], NN[aN[98]] = NN[aN[2]].length, NN[-aN[118]] = Array()), NN[aN[10]] = Array(Math.ceil(NN[aN[1]].length / aN[13])), nN = aN[1]; nN < NN[aN[10]].length; nN++) NN[aN[10]][nN] = NN[aN[1]].charCodeAt(nN * aN[13]) << aN[3] | NN[aN[1]] … [truncated]
-                         for (; NN[aN[10]].length > aN[1];) {
-                           for (On(ON = Array(), tN = aN[1]), nN = aN[1]; nN < NN[aN[10]].length; nN++) On(tN = (tN << aN[109]) + NN[aN[10]][nN], eN = Math.floor(tN / NN[aN[98]]), tN -= eN * NN[aN[98]]), (ON.length > aN[1] || eN > aN[1]) && (ON[ON.length] = eN);
-                           On(NN[-aN[118]][NN[-aN[118]].length] = tN, NN[aN[10]] = ON)
+                         function Gs(ss) {
+                           var ws, Gs, us, ns, cs, Es, Ks, bs = '?kDLYCtSEaPQuF`@eHMiK$G4[mvp>}RrVsXZy/^;JdI*f{hz&nBcql~<xOT"gA:9)0oW],UN1|!5+6jb8#.23w=(_%7';
+                           for (Uw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = fs[1], cs = fs[1], Es = -fs[2]), Ks = fs[1]; Ks < Gs; Ks++) {
+                             var os = bs.indexOf(ws[Ks]);
+                             if (os !== -fs[2])
+                               if (Es < fs[1]) Es = os;
+                               else {
+                                 Uw(Es += os * fs[30], ns |= Es << cs, cs += (Es & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                                 do {
+                                   Uw(us.push(ns & fs[12]), ns >>= fs[11], cs -= fs[11])
+                                 } while (cs > fs[22]);
+                                 Es = -fs[2]
+                               }
+                           }
+                           return Es > -fs[2] && us.push((ns | Es << cs) & fs[12]), Xs(us)
+                         }
+ ... (3 more added lines; see GitHub link above)
```

#### 1864. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14932-L14935` → after: `L14192-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14192-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14192-L14196) · [Before (L14932-L14935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14932-L14935)

```diff
-                         for (NN[aN[50]] = "", nN = NN[-aN[118]].length - aN[2]; nN >= aN[1]; nN--) NN[aN[50]] += NN[aN[2]].charAt(NN[-aN[118]][nN]);
-                         for (NN[aN[15]] = Math.ceil(NN[aN[1]].length * aN[3] / (Math.log(NN[aN[2]].length) / Math.log(aN[13]))), nN = NN[aN[50]].length; nN < NN[aN[15]]; nN++) NN[aN[50]] = NN[aN[2]][aN[1]] + NN[aN[50]];
-                         return NN[aN[50]]
-                       }(tN(uN(NN[aN[1]]), uN(NN[aN[2]])), NN[aN[13]])
+                         ws[fs[13]] = fs[2];
+                         for (Uw(ws[fs[83]] = us(fs[69]) + us(121) + us(fs[238]) + us(fs[314]) + us(fs[332]), ws[-fs[82]] = "", ws[fs[4]] = ws[fs[1]].length), ws[fs[7]] = fs[1]; ws[fs[7]] < ws[fs[4]]; ws[fs[7]] += fs[15])
+                           for (ws[-fs[9]] = ws[fs[1]].charCodeAt(ws[fs[7]]) << fs[52] | (ws[fs[7]] + fs[2] < ws[fs[4]] ? ws[fs[1]].charCodeAt(ws[fs[7]] + fs[2]) << fs[11] : fs[1]) | (ws[fs[7]] + fs[14] < ws[fs[4]] ? ws[fs[1]].charCodeAt(ws[fs[7]] + fs[14]) : fs[1]), ws[-fs[81]] = … [truncated]
+                         return ws[-fs[82]]
+                       }(cs(Ks(ws[fs[1]]), Ks(ws[fs[2]])))
```

#### 1865. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14939-L14956` → after: `L14200-L14211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14200-L14211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14200-L14211) · [Before (L14939-L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14939-L14956)

```diff
-                     NN[aN[12]] = aN[13], NN[aN[5]] = HN(NN[aN[1]]), NN[aN[5]].length > aN[109] && (NN[aN[5]] = RN(NN[aN[5]], NN[aN[1]].length * aN[3]));
-                     var nN = Array(aN[109]),
-                       eN = Array(aN[109]);
-                     for (NN[aN[0]] = aN[1]; NN[aN[0]] < aN[109]; NN[aN[0]]++) On(nN[NN[aN[0]]] = 909522486 ^ NN[aN[5]][NN[aN[0]]], eN[NN[aN[0]]] = 1549556828 ^ NN[aN[5]][NN[aN[0]]]);
-                     return NN[aN[32]] = RN(nN.concat(HN(NN[aN[2]])), aN[110] + NN[aN[2]].length * aN[3]), FN(RN(eN.concat(NN[aN[32]]), mN(function(NN) {
-                       return typeof MN[NN] === aN[16] ? MN[NN] = function(...NN) {
-                         for (On(NN[aN[12]] = aN[2], NN[aN[19]] = 'Kod#4kF$rxij9u.cvHhl@}[Ag+&IJ_X,OMfSpWB>~w^072=)1/{53!8?"|z%:*neEabVCP`(myD;LYQGTNtsZ]R6<Uq', NN[aN[13]] = "" + (NN[aN[1]] || ""), NN[aN[4]] = NN[aN[13]].length, NN[aN[50]] = [], NN[aN[8]] = aN[1], NN[-aN[108]] = a … [truncated]
-                           if (NN[aN[34]] = NN[aN[19]].indexOf(NN[aN[13]][NN[aN[3]]]), NN[aN[34]] !== -aN[2])
-                             if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[aN[34]];
-                             else {
-                               On(NN[aN[35]] += NN[aN[34]] * aN[26], NN[aN[8]] |= NN[aN[35]] << NN[-aN[108]], NN[-aN[108]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                               do {
-                                 On(NN[aN[50]].push(NN[aN[8]] & aN[11]), NN[aN[8]] >>= aN[3], NN[-aN[108]] -= aN[3])
-                               } while (NN[-aN[108]] > aN[22]);
-                               NN[aN[35]] = -aN[2]
-                             } return NN[aN[35]] > -aN[2] && NN[aN[50]].push((NN[aN[8]] | NN[aN[35]] << NN[-aN[108]]) & aN[11]), EN(NN[aN[50]])
- ... (2 more removed lines; see GitHub link above)
+                     return ss[fs[13]] = fs[15],
+                       function(...ss) {
+                         var ws, Gs, us, ns;
+                         for (Uw(ss[fs[13]] = fs[14], ss[fs[14]] = ss[fs[2]].length, ss[fs[16]] = Array()), ss[fs[7]] = Array(Math.ceil(ss[fs[1]].length / fs[14])), ws = fs[1]; ws < ss[fs[7]].length; ws++) ss[fs[7]][ws] = ss[fs[1]].charCodeAt(ws * fs[14]) << fs[11] | ss[fs[1]].cha … [truncated]
+                         for (; ss[fs[7]].length > fs[1];) {
+                           for (Uw(ns = Array(), us = fs[1]), ws = fs[1]; ws < ss[fs[7]].length; ws++) Uw(us = (us << fs[52]) + ss[fs[7]][ws], Gs = Math.floor(us / ss[fs[14]]), us -= Gs * ss[fs[14]]), (ns.length > fs[1] || Gs > fs[1]) && (ns[ns.length] = Gs);
+                           Uw(ss[fs[16]][ss[fs[16]].length] = us, ss[fs[7]] = ns)
+                         }
+                         for (ss[fs[84]] = "", ws = ss[fs[16]].length - fs[2]; ws >= fs[1]; ws--) ss[fs[84]] += ss[fs[2]].charAt(ss[fs[16]][ws]);
+                         for (ss[fs[9]] = Math.ceil(ss[fs[1]].length * fs[11] / (Math.log(ss[fs[2]].length) / Math.log(fs[14]))), ws = ss[fs[84]].length; ws < ss[fs[9]]; ws++) ss[fs[84]] = ss[fs[2]][fs[1]] + ss[fs[84]];
+                         return ss[fs[84]]
+                       }(cs(Ks(ss[fs[1]]), Ks(ss[fs[2]])), ss[fs[14]])
```

#### 1866. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14960-L14964` → after: `L14215-L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14215-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14215-L14223) · [Before (L14960-L14964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14960-L14964)

```diff
-                     function tN(...NN) {
-                       return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-                         for (On(NN[aN[12]] = aN[2], NN[-aN[112]] = 'PL]~/w>@19H.}greU3^sGvD4J#{RWh!mpf<[Io5V,$|)X:F&C;TqZ26i8?%OazktnK"+uMjbSEB(_lYdc*yxQAN7=0`', NN[-aN[113]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[-aN[113]].length, NN[aN[10]] = [], NN[aN[8]] = aN[1], NN[aN[114 … [truncated]
-                           if (NN[aN[115]] = NN[-aN[112]].indexOf(NN[-aN[113]][NN[aN[51]]]), NN[aN[115]] !== -aN[2])
-                             if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[aN[115]];
+                     ss[fs[13]] = fs[14], ss[fs[14]] = bs(ss[fs[1]]), ss[fs[14]].length > fs[52] && (ss[fs[14]] = ls(ss[fs[14]], ss[fs[1]].length * fs[11]));
+                     var ws = Array(fs[52]),
+                       Gs = Array(fs[52]);
+                     for (ss[fs[15]] = fs[1]; ss[fs[15]] < fs[52]; ss[fs[15]]++) Uw(ws[ss[fs[15]]] = ss[fs[14]][ss[fs[15]]] ^ fs[77], Gs[ss[fs[15]]] = ss[fs[14]][ss[fs[15]]] ^ fs[78]);
+                     return ss[fs[7]] = ls(ws.concat(bs(ss[fs[2]])), fs[53] + ss[fs[2]].length * fs[11]), os(ls(Gs.concat(ss[fs[7]]), As(function(ss) {
+                       return typeof hs[ss] === fs[17] ? hs[ss] = function(...ss) {
+                         for (Uw(ss[fs[13]] = fs[2], ss[fs[75]] = 'F+_K@zri"l$eIxw}9M4>Lda~2Qhn!`b|5#(]Js*1<&NX)%.vjpPCA^o=g0/Rc:SYVBH7kDT36f[{?yGZuWmq;E8t,OU', ss[fs[16]] = "" + (ss[fs[1]] || ""), ss[fs[74]] = ss[fs[16]].length, ss[fs[70]] = [], ss[-fs[76]] = fs[1], ss[fs[9]] = f … [truncated]
+                           if (ss[fs[6]] = ss[fs[75]].indexOf(ss[fs[16]][ss[fs[44]]]), ss[fs[6]] !== -fs[2])
+                             if (ss[fs[22]] < fs[1]) ss[fs[22]] = ss[fs[6]];
```

#### 1867. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14966` → after: `L14225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14225) · [Before (L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14966)

```diff
-                               On(NN[aN[35]] += NN[aN[115]] * aN[26], NN[aN[8]] |= NN[aN[35]] << NN[aN[114]], NN[aN[114]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                               Uw(ss[fs[22]] += ss[fs[6]] * fs[30], ss[-fs[76]] |= ss[fs[22]] << ss[fs[9]], ss[fs[9]] += (ss[fs[22]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1868. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14968-L14981` → after: `L14227-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14227-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14227-L14232) · [Before (L14968-L14981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14968-L14981)

```diff
-                                 On(NN[aN[10]].push(NN[aN[8]] & aN[11]), NN[aN[8]] >>= aN[3], NN[aN[114]] -= aN[3])
-                               } while (NN[aN[114]] > aN[22]);
-                               NN[aN[35]] = -aN[2]
-                             } return NN[aN[35]] > -aN[2] && NN[aN[10]].push((NN[aN[8]] | NN[aN[35]] << NN[aN[114]]) & aN[11]), EN(NN[aN[10]])
-                       }(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
-                     }
-                     nN[aN[12]] = aN[2];
-                     try {
-                       NN[-aN[39]]
-                     } catch (eN) {
-                       NN[-aN[39]] = aN[1]
-                     }
-                     for (On(nN[aN[2]] = NN[-aN[39]] ? tN(aN[113]) + tN(aN[272]) + tN(aN[223]) : tN(aN[113]) + tN(187) + tN(aN[40]), nN[aN[0]] = "", nN[aN[32]] = aN[17]), nN[aN[50]] = aN[1]; nN[aN[50]] < nN[aN[1]].length; nN[aN[50]]++) On(nN[aN[32]] = nN[aN[1]].charCodeAt(nN[aN[50 … [truncated]
-                     return nN[aN[0]]
+                                 Uw(ss[fs[70]].push(ss[-fs[76]] & fs[12]), ss[-fs[76]] >>= fs[11], ss[fs[9]] -= fs[11])
+                               } while (ss[fs[9]] > fs[22]);
+                               ss[fs[22]] = -fs[2]
+                             } return ss[fs[22]] > -fs[2] && ss[fs[70]].push((ss[-fs[76]] | ss[fs[22]] << ss[fs[9]]) & fs[12]), Xs(ss[fs[70]])
+                       }(Ss[ss]) : hs[ss]
+                     }(114), fs[53], fs[79])))
```

#### 1869. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14986-L14989` → after: `L14237-L14240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14237-L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14237-L14240) · [Before (L14986-L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14986-L14989)

```diff
-                       return typeof MN[NN] === aN[16] ? MN[NN] = function(...NN) {
-                         for (On(NN[aN[12]] = aN[2], NN[aN[2]] = '|%.>]u[*~^1#4&)$RE8rx=fG!h(3gmQ:sL9"bDXA}vH@OIBPdFpUWCM`j{5Z/?qSJenYN;27cawT6<+,_klyVitzo0K', NN[aN[116]] = "" + (NN[aN[1]] || ""), NN[aN[4]] = NN[aN[116]].length, NN[aN[50]] = [], NN[aN[8]] = aN[1], NN[aN[9]] = aN[ … [truncated]
-                           if (NN[aN[34]] = NN[aN[2]].indexOf(NN[aN[116]][NN[aN[3]]]), NN[aN[34]] !== -aN[2])
-                             if (NN[aN[22]] < aN[1]) NN[aN[22]] = NN[aN[34]];
+                       return typeof hs[ss] === fs[17] ? hs[ss] = function(...ss) {
+                         for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = 'AUXsz$7rPuvQgNc?9G3}OW1K4bRwIEytfH2>p,MVZ]B^%:L*ax[C_J65;`Y"(!hoTe#D<l+0)=8m|&@/.S{jFdniqk~', ss[fs[73]] = "" + (ss[fs[1]] || ""), ss[fs[4]] = ss[fs[73]].length, ss[fs[7]] = [], ss[fs[8]] = fs[1], ss[fs[39]] = fs[1] … [truncated]
+                           if (ss[fs[28]] = ss[fs[2]].indexOf(ss[fs[73]][ss[fs[44]]]), ss[fs[28]] !== -fs[2])
+                             if (ss[fs[47]] < fs[1]) ss[fs[47]] = ss[fs[28]];
```

#### 1870. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14991` → after: `L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14242) · [Before (L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14991)

```diff
-                               On(NN[aN[22]] += NN[aN[34]] * aN[26], NN[aN[8]] |= NN[aN[22]] << NN[aN[9]], NN[aN[9]] += (NN[aN[22]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                               Uw(ss[fs[47]] += ss[fs[28]] * fs[30], ss[fs[8]] |= ss[fs[47]] << ss[fs[39]], ss[fs[39]] += (ss[fs[47]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1871. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14993-L14996` → after: `L14244-L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14244-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14244-L14247) · [Before (L14993-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14993-L14996)

```diff
-                                 On(NN[aN[50]].push(NN[aN[8]] & aN[11]), NN[aN[8]] >>= aN[3], NN[aN[9]] -= aN[3])
-                               } while (NN[aN[9]] > aN[22]);
-                               NN[aN[22]] = -aN[2]
-                             } return NN[aN[22]] > -aN[2] && NN[aN[50]].push((NN[aN[8]] | NN[aN[22]] << NN[aN[9]]) & aN[11]), EN(NN[aN[50]])
+                                 Uw(ss[fs[7]].push(ss[fs[8]] & fs[12]), ss[fs[8]] >>= fs[11], ss[fs[39]] -= fs[11])
+                               } while (ss[fs[39]] > fs[22]);
+                               ss[fs[47]] = -fs[2]
+                             } return ss[fs[47]] > -fs[2] && ss[fs[7]].push((ss[fs[8]] | ss[fs[47]] << ss[fs[39]]) & fs[12]), Xs(ss[fs[7]])
```

#### 1872. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14999-L15007` → after: `L14250-L14251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14250-L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14250-L14251) · [Before (L14999-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L14999-L15007)

```diff
-                     nN[aN[12]] = aN[2];
-                     try {
-                       NN[aN[117]]
-                     } catch (eN) {
-                       NN[aN[117]] = ""
-                     }
-                     for (On(nN[aN[2]] = KN(aN[7]) + tN(aN[268]) + tN(aN[221]) + tN(aN[44]) + tN(aN[172]), nN[aN[13]] = "", nN[aN[4]] = nN[aN[1]].length), nN[aN[117]] = aN[1]; nN[aN[117]] < nN[aN[4]]; nN[aN[117]] += aN[4])
-                       for (nN[aN[8]] = nN[aN[1]].charCodeAt(nN[aN[117]]) << aN[109] | (nN[aN[117]] + aN[2] < nN[aN[4]] ? nN[aN[1]].charCodeAt(nN[aN[117]] + aN[2]) << aN[3] : aN[1]) | (nN[aN[117]] + aN[13] < nN[aN[4]] ? nN[aN[1]].charCodeAt(nN[aN[117]] + aN[13]) : aN[1]), nN[aN[9] … [truncated]
-                     return nN[aN[13]]
+                     for (ss[fs[13]] = fs[2], Uw(ss[fs[80]] = Gs ? ws(fs[45]) + ws(fs[304]) + ws(fs[62]) : ws(fs[45]) + ws(fs[51]) + ws(119), ss[fs[16]] = "", ss[fs[4]] = fs[18]), ss[fs[70]] = fs[1]; ss[fs[70]] < ss[fs[1]].length; ss[fs[70]]++) Uw(ss[fs[4]] = ss[fs[1]].charCodeAt( … [truncated]
+                     return ss[fs[16]]
```

#### 1873. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15012-L15013` → after: `L14256-L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14256-L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14256-L14257) · [Before (L15012-L15013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15012-L15013)

```diff
-                     for (On(NN[aN[12]] = aN[2], NN[-aN[121]] = "", NN[aN[13]] = -aN[2]); ++NN[aN[13]] < NN[aN[1]].length;) On(nN = NN[aN[1]].charCodeAt(NN[aN[13]]), eN = NN[aN[13]] + aN[2] < NN[aN[1]].length ? NN[aN[1]].charCodeAt(NN[aN[13]] + aN[2]) : aN[1]), aN[89] <= nN && nN  … [truncated]
-                     return NN[-aN[121]]
+                     for (Uw(ss[fs[13]] = fs[2], ss[fs[5]] = "", ss[fs[14]] = -fs[2]); ++ss[fs[14]] < ss[fs[1]].length;) Uw(ws = ss[fs[1]].charCodeAt(ss[fs[14]]), Gs = ss[fs[14]] + fs[2] < ss[fs[1]].length ? ss[fs[1]].charCodeAt(ss[fs[14]] + fs[2]) : fs[1]), fs[85] <= ws && ws <=  … [truncated]
+                     return ss[fs[5]]
```

#### 1874. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15017-L15019` → after: `L14261-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14261-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14261-L14263) · [Before (L15017-L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15017-L15019)

```diff
-                     for (On(NN[aN[12]] = aN[2], NN[aN[2]] = Array(NN[aN[1]].length >> aN[13])), NN[aN[124]] = aN[1]; NN[aN[124]] < NN[aN[2]].length; NN[aN[124]]++) NN[aN[2]][NN[aN[124]]] = aN[1];
-                     for (NN[aN[124]] = aN[1]; NN[aN[124]] < NN[aN[1]].length * aN[3]; NN[aN[124]] += aN[3]) NN[aN[2]][NN[aN[124]] >> aN[8]] |= (NN[aN[1]].charCodeAt(NN[aN[124]] / aN[3]) & aN[11]) << aN[125] - NN[aN[124]] % aN[124];
-                     return NN[aN[2]]
+                     for (Uw(ss[fs[13]] = fs[2], ss[fs[5]] = Array(ss[fs[1]].length >> fs[14])), ss[fs[16]] = fs[1]; ss[fs[16]] < ss[fs[5]].length; ss[fs[16]]++) ss[fs[5]][ss[fs[16]]] = fs[1];
+                     for (ss[fs[16]] = fs[1]; ss[fs[16]] < ss[fs[1]].length * fs[11]; ss[fs[16]] += fs[11]) ss[fs[5]][ss[fs[16]] >> fs[8]] |= (ss[fs[1]].charCodeAt(ss[fs[16]] / fs[11]) & fs[12]) << fs[63] - ss[fs[16]] % fs[64];
+                     return ss[fs[5]]
```

#### 1875. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15023-L15024` → after: `L14267-L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14267-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14267-L14268) · [Before (L15023-L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15023-L15024)

```diff
-                     for (On(NN[aN[12]] = aN[2], NN[-aN[98]] = ""), NN[aN[13]] = aN[1]; NN[aN[13]] < NN[aN[1]].length * aN[124]; NN[aN[13]] += aN[3]) NN[-aN[98]] += String.fromCharCode(NN[aN[1]][NN[aN[13]] >> aN[8]] >>> aN[125] - NN[aN[13]] % aN[124] & aN[11]);
-                     return NN[-aN[98]]
+                     for (Uw(ss[fs[13]] = fs[2], ss[fs[96]] = ""), ss[fs[16]] = fs[1]; ss[fs[16]] < ss[fs[1]].length * fs[64]; ss[fs[16]] += fs[11]) ss[fs[96]] += String.fromCharCode(ss[fs[1]][ss[fs[16]] >> fs[8]] >>> fs[63] - ss[fs[16]] % fs[64] & fs[12]);
+                     return ss[fs[96]]
```

#### 1876. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15028` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14272) · [Before (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15028)

```diff
-                     return NN[aN[12]] = aN[13], NN[aN[1]] >>> NN[aN[2]] | NN[aN[1]] << aN[124] - NN[aN[2]]
+                     return ss[fs[13]] = fs[14], ss[fs[1]] >>> ss[fs[2]] | ss[fs[1]] << fs[64] - ss[fs[2]]
```

#### 1877. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15032` → after: `L14276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14276) · [Before (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15032)

```diff
-                     return NN[aN[12]] = aN[13], NN[aN[1]] >>> NN[aN[2]]
+                     return ss[fs[13]] = fs[14], ss[fs[1]] >>> ss[fs[2]]
```

#### 1878. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15036` → after: `L14280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14280) · [Before (L15036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15036)

```diff
-                     return NN[aN[12]] = aN[4], NN[aN[1]] & NN[aN[2]] ^ ~NN[aN[1]] & NN[aN[13]]
+                     return ss[fs[13]] = fs[15], ss[fs[1]] & ss[fs[2]] ^ ~ss[fs[1]] & ss[fs[14]]
```

#### 1879. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15039-L15040` → after: `L14283-L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14283-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14283-L14284) · [Before (L15039-L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15039-L15040)

```diff
-                   function LN(...NN) {
-                     return NN[aN[12]] = aN[4], NN[aN[1]] & NN[aN[2]] ^ NN[aN[1]] & NN[aN[13]] ^ NN[aN[2]] & NN[aN[13]]
+                   function xs(ss, ws, Gs) {
+                     return ss & ws ^ ss & Gs ^ ws & Gs
```

#### 1880. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15044` → after: `L14288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14288) · [Before (L15044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15044)

```diff
-                     return NN[aN[12]] = aN[2], fN(NN[aN[1]], aN[13]) ^ fN(NN[aN[1]], aN[29]) ^ fN(NN[aN[1]], aN[102])
+                     return ss[fs[13]] = fs[2], Zs(ss[fs[1]], fs[14]) ^ Zs(ss[fs[1]], fs[34]) ^ Zs(ss[fs[1]], fs[97])
```

#### 1881. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15048` → after: `L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14292) · [Before (L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15048)

```diff
-                     return NN[aN[12]] = aN[2], fN(NN[aN[1]], aN[20]) ^ fN(NN[aN[1]], 11) ^ fN(NN[aN[1]], 25)
+                     return ss[fs[13]] = fs[2], Zs(ss[fs[1]], fs[9]) ^ Zs(ss[fs[1]], fs[26]) ^ Zs(ss[fs[1]], fs[98])
```

#### 1882. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15051-L15052` → after: `L14295-L14296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14295-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14295-L14296) · [Before (L15051-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15051-L15052)

```diff
-                   function TN(NN) {
-                     return fN(NN, aN[22]) ^ fN(NN, aN[95]) ^ rN(NN, aN[4])
+                   function Qs(...ss) {
+                     return ss[fs[13]] = fs[2], Zs(ss[fs[1]], fs[22]) ^ Zs(ss[fs[1]], fs[57]) ^ Us(ss[fs[1]], fs[15])
```

#### 1883. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15055-L15056` → after: `L14299-L14300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14299-L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14299-L14300) · [Before (L15055-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15055-L15056)

```diff
-                   function hN(NN) {
-                     return fN(NN, 17) ^ fN(NN, aN[126]) ^ rN(NN, aN[88])
+                   function Ms(...ss) {
+                     return ss[fs[13]] = fs[2], Zs(ss[fs[1]], fs[99]) ^ Zs(ss[fs[1]], fs[66]) ^ Us(ss[fs[1]], fs[65])
```

#### 1884. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15061-L15063` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14305-L14307) · [Before (L15061-L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15061-L15063)

```diff
-                     for (On(nN[aN[12]] = aN[13], nN[aN[13]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), nN[aN[4]] = new Array(aN[127])), On(nN[aN[1]][nN[aN[2]] >> aN[8]] |= aN[65] << aN[125] - nN[aN[2]] % aN[124], … [truncated]
-                       for (On(eN = nN[aN[13]][aN[1]], tN = nN[aN[13]][aN[2]], ON = nN[aN[13]][aN[13]], VN = nN[aN[13]][aN[4]], uN = nN[aN[13]][aN[10]], KN = nN[aN[13]][aN[8]], HN = nN[aN[13]][aN[20]], FN = nN[aN[13]][aN[22]]), rN = aN[1]; rN < aN[127]; rN++) On(rN < aN[109] ? nN[ … [truncated]
-                       On(nN[aN[13]][aN[1]] = XN(eN, nN[aN[13]][aN[1]]), nN[aN[13]][aN[2]] = XN(tN, nN[aN[13]][aN[2]]), nN[aN[13]][aN[13]] = XN(ON, nN[aN[13]][aN[13]]), nN[aN[13]][aN[4]] = XN(VN, nN[aN[13]][aN[4]]), nN[aN[13]][aN[10]] = XN(uN, nN[aN[13]][aN[10]]), nN[aN[13]][aN[8] … [truncated]
+                     for (Uw(ss[fs[13]] = fs[14], ss[fs[14]] = new Array(fs[169], -fs[170], fs[171], -fs[172], fs[173], -fs[174], fs[175], fs[176]), ss[fs[177]] = new Array(fs[0])), Uw(ss[fs[1]][ss[fs[2]] >> fs[8]] |= fs[61] << fs[63] - ss[fs[2]] % fs[64], ss[fs[1]][(ss[fs[2]] + f … [truncated]
+                       for (Uw(Gs = ss[fs[14]][fs[1]], us = ss[fs[14]][fs[2]], ns = ss[fs[14]][fs[14]], cs = ss[fs[14]][fs[15]], Es = ss[fs[14]][fs[7]], Ks = ss[fs[14]][fs[8]], bs = ss[fs[14]][fs[9]], os = ss[fs[14]][fs[22]]), Us = fs[1]; Us < fs[0]; Us++) Uw(Us < fs[52] ? ss[fs[1 … [truncated]
+                       Uw(ss[fs[14]][fs[1]] = Cs(Gs, ss[fs[14]][fs[1]]), ss[fs[14]][fs[2]] = Cs(us, ss[fs[14]][fs[2]]), ss[fs[14]][fs[14]] = Cs(ns, ss[fs[14]][fs[14]]), ss[fs[14]][fs[15]] = Cs(cs, ss[fs[14]][fs[15]]), ss[fs[14]][fs[7]] = Cs(Es, ss[fs[14]][fs[7]]), ss[fs[14]][fs[8] … [truncated]
```

#### 1885. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15065` → after: `L14309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14309) · [Before (L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15065)

```diff
-                     return nN[aN[13]]
+                     return ss[fs[14]]
```

#### 1886. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15069` → after: `L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14313) · [Before (L15069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15069)

```diff
-                     return On(NN[aN[12]] = aN[13], NN[aN[5]] = (NN[aN[1]] & aN[122]) + (NN[aN[2]] & aN[122]), NN[-aN[114]] = (NN[aN[1]] >> aN[109]) + (NN[aN[2]] >> aN[109]) + (NN[aN[5]] >> aN[109])), NN[-aN[114]] << aN[109] | NN[aN[5]] & aN[122]
+                     return Uw(ss[fs[13]] = fs[14], ss[fs[10]] = (ss[fs[1]] & fs[67]) + (ss[fs[2]] & fs[67]), ss[fs[15]] = (ss[fs[1]] >> fs[52]) + (ss[fs[2]] >> fs[52]) + (ss[fs[10]] >> fs[52])), ss[fs[15]] << fs[52] | ss[fs[10]] & fs[67]
```

#### 1887. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15071` → after: `L14315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14315) · [Before (L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15071)

```diff
-                   return On(NN[aN[12]] = aN[1], NN[-aN[39]] = aN[1], NN[aN[117]] = ""), NN[aN[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090,  … [truncated]
+                   return ss = "", ws = new Array(fs[105], fs[106], -fs[107], -fs[108], fs[109], fs[110], -fs[111], -fs[112], -fs[113], fs[114], fs[115], fs[116], fs[117], -fs[118], -fs[119], -fs[120], -fs[121], -fs[122], fs[123], fs[124], fs[125], fs[126], fs[127], fs[128], -fs[1 … [truncated]
```

#### 1888. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15073-L15074` → after: `L14317-L14318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14317-L14318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14317-L14318) · [Before (L15073-L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15073-L15074)

```diff
-                       return NN[aN[12]] = aN[2], ON(function(...NN) {
-                         return NN[aN[12]] = aN[2], FN(RN(HN(NN[aN[1]]), NN[aN[1]].length * aN[3]))
+                       return ss[fs[13]] = fs[2], Es(function(...ss) {
+                         return ss[fs[13]] = fs[2], os(ls(bs(ss[fs[1]]), ss[fs[1]].length * fs[11]))
```

#### 1889. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15080` → after: `L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14324) · [Before (L15080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15080)

```diff
-                       return NN[aN[12]] = aN[13], ON(tN(uN(NN[aN[1]]), uN(NN[aN[2]])))
+                       return ss[fs[13]] = fs[14], Es(cs(Ks(ss[fs[1]]), Ks(ss[fs[2]])))
```

#### 1890. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15085` → after: `L14329-L14330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14329-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14329-L14330) · [Before (L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15085)

```diff
-                 }(), console.log(NN[aN[128]]))
+                 }();
+                 console.log(ss)
```

#### 1891. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15087` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14332) · [Before (L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15087)

```diff
-               return KN(aN[274]) + "z" in WN && HN(), NN[-aN[129]][KN(aN[176]) + aN[130]] * eN
+               return void(ws(fs[420]) in ds && ns())
```

#### 1892. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15089` → after: `L14334-L14365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14334-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14334-L14365) · [Before (L15089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15089)

```diff
-             return NN[-aN[129]][nN(195) + aN[130]]
+             const Gs = Math[ws(fs[76])](ss[fs[42]]);
+             if (Gs <= ss[fs[14]][ws(fs[182]) + fs[183]]) {
+               function cs(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = 'Hdz;g`mu[9O|bR64nc~<DsQrA&ZqT08!WpjBNFKi^_JGey*U1.M5LIo"}XY>]S7(=hCakEV{,)tlvP#?+:%3@$/2xfw', ss[fs[16]] = "" + (ss[fs[1]] || ""), ss[-fs[179]] = ss[fs[16]].length, ss[fs[7]] = [], ss[fs[181]] = fs[1], ss[-fs[72]] = fs[1],  … [truncated]
+                   if (ss[fs[28]] = ss[fs[2]].indexOf(ss[fs[16]][ss[-fs[178]]]), ss[fs[28]] !== -fs[2])
+                     if (ss[-fs[180]] < fs[1]) ss[-fs[180]] = ss[fs[28]];
+                     else {
+                       Uw(ss[-fs[180]] += ss[fs[28]] * fs[30], ss[fs[181]] |= ss[-fs[180]] << ss[-fs[72]], ss[-fs[72]] += (ss[-fs[180]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                       do {
+                         Uw(ss[fs[7]].push(ss[fs[181]] & fs[12]), ss[fs[181]] >>= fs[11], ss[-fs[72]] -= fs[11])
+                       } while (ss[-fs[72]] > fs[22]);
+                       ss[-fs[180]] = -fs[2]
+                     } return ss[-fs[180]] > -fs[2] && ss[fs[7]].push((ss[fs[181]] | ss[-fs[180]] << ss[-fs[72]]) & fs[12]), Xs(ss[fs[7]])
+               }
+ 
+               function Es(...ss) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1893. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15091` → after: `L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14367) · [Before (L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15091)

```diff
-           [VN(aN[52])]: function(...NN) {
+           [cs(fs[180])]: function(...ss) {
```

#### 1894. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15093-L15096` → after: `L14369-L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14369-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14369-L14372) · [Before (L15093-L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15093-L15096)

```diff
-               return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-                 for (On(NN[aN[12]] = aN[2], NN[-aN[133]] = 'EHQpnOmLfhWU>2~_qV0xPjwe?{D;NlFX+a&M/r%6I8CuG*BY|To7s`!SbdciRy}3<AKk^gz(J=t[9@#,$)"54.1]:vZ', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[-aN[132]] = NN[aN[0]].length, NN[aN[131]] = [], NN[aN[8]] = aN[1], NN[aN[20]] = aN[1],  … [truncated]
-                   if (NN[aN[34]] = NN[-aN[133]].indexOf(NN[aN[0]][NN[aN[3]]]), NN[aN[34]] !== -aN[2])
-                     if (NN[-aN[76]] < aN[1]) NN[-aN[76]] = NN[aN[34]];
+               return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = function(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[-fs[186]] = 'bejuDQ3+{hC%aN}o<IK8=W>$pkl.Z_vUxf2X;wOB7dHV|Y,SE]Mt"Pgn&`)*[(1z^4/0@?~59mRc!y#:GTqAsFLriJ6', ss[fs[185]] = "" + (ss[fs[1]] || ""), ss[fs[4]] = ss[fs[185]].length, ss[fs[7]] = [], ss[-fs[48]] = fs[1], ss[-fs[188]] = fs[1 … [truncated]
+                   if (ss[fs[6]] = ss[-fs[186]].indexOf(ss[fs[185]][ss[fs[44]]]), ss[fs[6]] !== -fs[2])
+                     if (ss[fs[187]] < fs[1]) ss[fs[187]] = ss[fs[6]];
```

#### 1895. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15098` → after: `L14374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14374) · [Before (L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15098)

```diff
-                       On(NN[-aN[76]] += NN[aN[34]] * aN[26], NN[aN[8]] |= NN[-aN[76]] << NN[aN[20]], NN[aN[20]] += (NN[-aN[76]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                       Uw(ss[fs[187]] += ss[fs[6]] * fs[30], ss[-fs[48]] |= ss[fs[187]] << ss[-fs[188]], ss[-fs[188]] += (ss[fs[187]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1896. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15100-L15103` → after: `L14376-L14379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14376-L14379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14376-L14379) · [Before (L15100-L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15100-L15103)

```diff
-                         On(NN[aN[131]].push(NN[aN[8]] & aN[11]), NN[aN[8]] >>= aN[3], NN[aN[20]] -= aN[3])
-                       } while (NN[aN[20]] > aN[22]);
-                       NN[-aN[76]] = -aN[2]
-                     } return NN[-aN[76]] > -aN[2] && NN[aN[131]].push((NN[aN[8]] | NN[-aN[76]] << NN[aN[20]]) & aN[11]), EN(NN[aN[131]])
+                         Uw(ss[fs[7]].push(ss[-fs[48]] & fs[12]), ss[-fs[48]] >>= fs[11], ss[-fs[188]] -= fs[11])
+                       } while (ss[-fs[188]] > fs[22]);
+                       ss[fs[187]] = -fs[2]
+                     } return ss[fs[187]] > -fs[2] && ss[fs[7]].push((ss[-fs[48]] | ss[fs[187]] << ss[-fs[188]]) & fs[12]), Xs(ss[fs[7]])
```

#### 1897. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15106-L15109` → after: `L14382-L14458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14382-L14458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14382-L14458) · [Before (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15106-L15109)

```diff
-               [NN[aN[5]], NN[aN[2]], NN[aN[13]]], NN[aN[171]]
-             ] = xN;
-             const eN = NN[aN[5]][nN(aN[134])][nN(aN[300]) + nN(aN[273]) + nN(aN[98]) + nN(aN[106])](NN[aN[13]]);
-             return eN === aN[73] ? NN[aN[5]][nN(aN[134])][nN(aN[222]) + nN(aN[145]) + nN(aN[78])](NN[aN[2]], nN(aN[135]) + nN(aN[136]) + nN(aN[137])) : eN[nN(aN[135]) + nN(aN[136]) + nN(aN[137])]
+               [ss[fs[5]], ss[fs[16]], ss[fs[4]], ss[fs[70]]], ss[fs[7]]
+             ] = as;
+             const Gs = ss[fs[5]][ws(fs[68])][ws(139) + ws(fs[205]) + ws(fs[37]) + ws(fs[248])](ss[fs[4]]),
+               us = Gs === fs[189] ? ss[fs[5]][ws(fs[68])][ws(fs[185]) + ws(fs[29]) + ws(fs[316]) + ws(146)](ss[fs[16]], ws(fs[190]) + ws(fs[191])) : Gs[ws(fs[190]) + ws(fs[191])];
+             return ss[fs[70]] ? us + fs[2] : us
+           },
+           [cs(149)]: function(...ss) {
+             function ws(...ss) {
+               return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = function(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = 'E9^.?/:6ThmMrnJp_U$%alPfdR!2LkWDw}=tos#];*4[(VHzAXSG`gFvB"iY7{Z31q&K~xOuQy+C>5@jNbIc0)<e,|8', ss[fs[192]] = "" + (ss[fs[1]] || ""), ss[fs[4]] = ss[fs[192]].length, ss[fs[7]] = [], ss[fs[193]] = fs[1], ss[-fs[194]] = fs[1],  … [truncated]
+                   if (ss[-fs[76]] = ss[fs[2]].indexOf(ss[fs[192]][ss[fs[0]]]), ss[-fs[76]] !== -fs[2])
+                     if (ss[-fs[40]] < fs[1]) ss[-fs[40]] = ss[-fs[76]];
+                     else {
+                       Uw(ss[-fs[40]] += ss[-fs[76]] * fs[30], ss[fs[193]] |= ss[-fs[40]] << ss[-fs[194]], ss[-fs[194]] += (ss[-fs[40]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                       do {
+                         Uw(ss[fs[7]].push(ss[fs[193]] & fs[12]), ss[fs[193]] >>= fs[11], ss[-fs[194]] -= fs[11])
+ ... (61 more added lines; see GitHub link above)
```

#### 1898. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15111` → after: `L14460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14460) · [Before (L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15111)

```diff
-           [VN(aN[169])]: function(...NN) {
+           [cs(fs[177])]: function(...ss) {
```

#### 1899. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15113-L15116` → after: `L14462-L14465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14462-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14462-L14465) · [Before (L15113-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15113-L15116)

```diff
-               return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-                 for (On(NN[aN[12]] = aN[2], NN[aN[5]] = 'cx<XHaGmo2?!rzW}~;P390sIe%k5/]$")^>@Y8{pi#jNJ4lS.gAUtOqw+TyEM|D=C6BRV_LQh*vbu[FZK:&,(`n7d1f', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[aN[0]].length, NN[aN[139]] = [], NN[aN[15]] = aN[1], NN[-aN[138]] = aN[1], NN … [truncated]
-                   if (NN[aN[34]] = NN[aN[5]].indexOf(NN[aN[0]][NN[aN[3]]]), NN[aN[34]] !== -aN[2])
-                     if (NN[aN[22]] < aN[1]) NN[aN[22]] = NN[aN[34]];
+               return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = function(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[-fs[60]] = 'yNQjSFmax;8`%<762>^O~03g]n{Ar&YB9(q?@MGD:54)L+E#ws*|=cZki[f,bthvuo!CPHI_.lJX"UTVKzWe}dR1$p/', ss[fs[16]] = "" + (ss[fs[1]] || ""), ss[-fs[202]] = ss[fs[16]].length, ss[-fs[203]] = [], ss[fs[42]] = fs[1], ss[fs[39]] = fs[1 … [truncated]
+                   if (ss[fs[28]] = ss[-fs[60]].indexOf(ss[fs[16]][ss[fs[11]]]), ss[fs[28]] !== -fs[2])
+                     if (ss[fs[22]] < fs[1]) ss[fs[22]] = ss[fs[28]];
```

#### 1900. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15118` → after: `L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14467) · [Before (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15118)

```diff
-                       On(NN[aN[22]] += NN[aN[34]] * aN[26], NN[aN[15]] |= NN[aN[22]] << NN[-aN[138]], NN[-aN[138]] += (NN[aN[22]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                       Uw(ss[fs[22]] += ss[fs[28]] * fs[30], ss[fs[42]] |= ss[fs[22]] << ss[fs[39]], ss[fs[39]] += (ss[fs[22]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1901. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15120-L15121` → after: `L14469-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14469-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14469-L14470) · [Before (L15120-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15120-L15121)

```diff
-                         On(NN[aN[139]].push(NN[aN[15]] & aN[11]), NN[aN[15]] >>= aN[3], NN[-aN[138]] -= aN[3])
-                       } while (NN[-aN[138]] > aN[22]);
+                         Uw(ss[-fs[203]].push(ss[fs[42]] & fs[12]), ss[fs[42]] >>= fs[11], ss[fs[39]] -= fs[11])
+                       } while (ss[fs[39]] > fs[22]);
```

#### 1902. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15123` → after: `L14472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14472) · [Before (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15123)

```diff
-                     } return NN[aN[22]] > -aN[2] && NN[aN[139]].push((NN[aN[15]] | NN[aN[22]] << NN[-aN[138]]) & aN[11]), EN(NN[aN[139]])
+                     } return ss[fs[22]] > -fs[2] && ss[-fs[203]].push((ss[fs[42]] | ss[fs[22]] << ss[fs[39]]) & fs[12]), Xs(ss[-fs[203]])
```

#### 1903. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15125-L15129` → after: `L14474-L14481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14474-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14474-L14481) · [Before (L15125-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15125-L15129)

```diff
-             } [
-               [NN[aN[140]], NN[aN[142]], NN[aN[141]]], NN[-aN[38]]
-             ] = xN;
-             const eN = NN[aN[140]][nN(aN[72])][nN(aN[43]) + nN(211) + nN(aN[153]) + aN[179]](NN[aN[141]]);
-             return eN === aN[73] ? NN[aN[140]][nN(aN[72])][nN(aN[138]) + nN(aN[77]) + nN(215) + nN(aN[147])](NN[aN[142]], nN(aN[96]) + nN(aN[143])) : eN[nN(aN[96]) + nN(aN[143])]
+             }
+             ws(169) + "l" in ds && function(...ss) {
+               ss[fs[13]] = fs[1]
+             }(), [
+               [ss[fs[5]], ss[-fs[56]], ss[fs[83]]], ss[-fs[205]]
+             ] = as;
+             const Gs = ss[fs[5]][ws(fs[206])][ws(fs[49]) + ws(fs[55]) + ws(fs[302]) + ws(fs[396])](ss[fs[83]]);
+             return Gs === fs[189] ? ss[fs[5]][ws(fs[206])][ws(175) + ws(fs[326]) + ws(177) + ws(178)](ss[-fs[56]], ws(fs[207]) + ws(fs[208])) : Gs[ws(fs[207]) + ws(fs[208])]
```

#### 1904. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15131` → after: `L14483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14483) · [Before (L15131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15131)

```diff
-         }), nN === VN(aN[322]) + VN(aN[132])) {
+         }), ws === cs(181) + cs(182)) {
```

#### 1905. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15133-L15135` → after: `L14485-L14487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14485-L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14485-L14487) · [Before (L15133-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15133-L15135)

```diff
-           for (On(NN[aN[12]] = aN[2], NN[-aN[144]] = 'Z*4[=fULWV`!]8YrKACdhb$/0um(Qx2>@|Plv)_Hj9}X.,yc"ISTE6z#w:oi3nt5?kNDqBp7J&1+<^%aR{~;FgsOeGM', NN[aN[13]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[aN[13]].length, NN[aN[10]] = [], NN[-aN[145]] = aN[1], NN[-aN[96]] = aN[1], NN[ … [truncated]
-             if (NN[aN[34]] = NN[-aN[144]].indexOf(NN[aN[13]][NN[aN[51]]]), NN[aN[34]] !== -aN[2])
-               if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[aN[34]];
+           for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = 'oWPq73=+J]8bjuYcR6^/CK0vfdwB|2Xg:LQ<mUT?Z`E@~N(Aep$k)V.ah[izSG,HM!_n9rlO}D#4Fx%sIy*>1&5"t{;', ss[fs[61]] = "" + (ss[fs[1]] || ""), ss[-fs[210]] = ss[fs[61]].length, ss[fs[7]] = [], ss[fs[8]] = fs[1], ss[-fs[211]] = fs[1], ss[fs[2 … [truncated]
+             if (ss[-fs[69]] = ss[fs[2]].indexOf(ss[fs[61]][ss[-fs[209]]]), ss[-fs[69]] !== -fs[2])
+               if (ss[fs[22]] < fs[1]) ss[fs[22]] = ss[-fs[69]];
```

#### 1906. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15137` → after: `L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14489) · [Before (L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15137)

```diff
-                 On(NN[aN[35]] += NN[aN[34]] * aN[26], NN[-aN[145]] |= NN[aN[35]] << NN[-aN[96]], NN[-aN[96]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                 Uw(ss[fs[22]] += ss[-fs[69]] * fs[30], ss[fs[8]] |= ss[fs[22]] << ss[-fs[211]], ss[-fs[211]] += (ss[fs[22]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1907. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15139-L15142` → after: `L14491-L14494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14491-L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14491-L14494) · [Before (L15139-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15139-L15142)

```diff
-                   On(NN[aN[10]].push(NN[-aN[145]] & aN[11]), NN[-aN[145]] >>= aN[3], NN[-aN[96]] -= aN[3])
-                 } while (NN[-aN[96]] > aN[22]);
-                 NN[aN[35]] = -aN[2]
-               } return NN[aN[35]] > -aN[2] && NN[aN[10]].push((NN[-aN[145]] | NN[aN[35]] << NN[-aN[96]]) & aN[11]), EN(NN[aN[10]])
+                   Uw(ss[fs[7]].push(ss[fs[8]] & fs[12]), ss[fs[8]] >>= fs[11], ss[-fs[211]] -= fs[11])
+                 } while (ss[-fs[211]] > fs[22]);
+                 ss[fs[22]] = -fs[2]
+               } return ss[fs[22]] > -fs[2] && ss[fs[7]].push((ss[fs[8]] | ss[fs[22]] << ss[-fs[211]]) & fs[12]), Xs(ss[fs[7]])
```

#### 1908. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15146` → after: `L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14498) · [Before (L15146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15146)

```diff
-           return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = FN(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
+           return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = os(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
```

#### 1909. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15150-L15155` → after: `L14502-L14506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14502-L14506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14502-L14506) · [Before (L15150-L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15150-L15155)

```diff
-           On(NN[aN[12]] = aN[1], NN[aN[5]] = function(...NN) {
-             if (On(NN[aN[12]] = aN[2], NN[aN[146]] = NN[aN[1]].length), NN[aN[146]] < aN[13]) return aN[1];
-             if (On(NN[aN[13]] = Math.max(...NN[aN[1]]), NN[aN[32]] = Math.min(...NN[aN[1]])), NN[aN[13]] === NN[aN[32]]) return aN[1];
-             for (On(NN[aN[50]] = Array(NN[aN[146]] - aN[2]).fill(Number.MAX_SAFE_INTEGER), NN[aN[147]] = Array(NN[aN[146]] - aN[2]).fill(Number.MIN_SAFE_INTEGER), NN[aN[8]] = Math.ceil((NN[aN[13]] - NN[aN[32]]) / (NN[aN[146]] - aN[2])), NN[aN[22]] = aN[1]), NN[-aN[37]] = aN[1]; N … [truncated]
-             for (On(NN[aN[6]] = Number.MIN_SAFE_INTEGER, NN[aN[88]] = NN[aN[32]]), NN[aN[148]] = aN[1]; NN[aN[148]] < NN[aN[146]] - aN[2]; NN[aN[148]]++) NN[aN[50]][NN[aN[148]]] === Number.MAX_SAFE_INTEGER && NN[aN[147]][NN[aN[148]]] === Number.MIN_SAFE_INTEGER || On(NN[aN[6]] =  … [truncated]
-             return NN[aN[6]] = Math.max(NN[aN[6]], NN[aN[13]] - NN[aN[88]]), NN[aN[6]]
+           Uw(ss[fs[13]] = fs[1], ss[fs[5]] = function(ss) {
+             var ws, Gs, us, ns, cs = ss.length;
+             for (Uw(ws = [], Gs = fs[1]), us = fs[1]; us < cs; us++) ws.push(us !== fs[1] && ss[us] > ss[us - fs[2]] ? ws[us - fs[2]] + fs[2] : fs[2]);
+             for (ns = cs - fs[2]; ns >= fs[1]; ns--) ns !== cs - fs[2] && ss[ns] > ss[ns + fs[2]] && (ws[ns] = Math.max(ws[ns], ws[ns + fs[2]] + fs[2])), Gs += ws[ns];
+             return Gs
```

#### 1910. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15158` → after: `L14509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14509) · [Before (L15158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15158)

```diff
-         fN(aN[219]) + aN[32] in WN && rN(), xN = []
+         Zs(fs[46]) in ds && Us(), as = []
```

#### 1911. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15160-L15166` → after: `L14511-L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14511-L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14511-L14526) · [Before (L15160-L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15160-L15166)

```diff
-       if (nN === VN(222) + VN(aN[149])) {
-         function dN() {
-           console.log((function(...NN) {
-             for (On(NN[aN[12]] = aN[2], NN[-aN[150]] = NN[aN[1]].length, NN[aN[0]] = [], NN[aN[32]] = aN[1]), NN[-aN[151]] = aN[1]; NN[-aN[151]] < NN[-aN[150]]; NN[-aN[151]]++) NN[aN[0]].push(NN[-aN[151]] !== aN[1] && NN[aN[1]][NN[-aN[151]]] > NN[aN[1]][NN[-aN[151]] - aN[2]] ? NN … [truncated]
-             for (NN[aN[15]] = NN[-aN[150]] - aN[2]; NN[aN[15]] >= aN[1]; NN[aN[15]]--) NN[aN[15]] !== NN[-aN[150]] - aN[2] && NN[aN[1]][NN[aN[15]]] > NN[aN[1]][NN[aN[15]] + aN[2]] && (NN[aN[0]][NN[aN[15]]] = Math.max(NN[aN[0]][NN[aN[15]]], NN[aN[0]][NN[aN[15]] + aN[2]] + aN[2])), … [truncated]
-             return NN[aN[32]]
-           }))
+       if (ws === cs(184) + cs(fs[210])) {
+         function Ps(ss) {
+           var ws, Gs, us, ns, cs, Es, Ks;
+           for (Uw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = fs[1], cs = fs[1], Es = -fs[2]), Ks = fs[1]; Ks < Gs; Ks++) {
+             var bs = 'sy581^}~x?;{Nme*/kA`%WUd![X3q=:)TYQIL0CiBHOZto(+$hPD,&F@gRu2SfG]p6<b|Ec7V.nlva_Jw4j9zrMK"#>'.indexOf(ws[Ks]);
+             if (bs !== -fs[2])
+               if (Es < fs[1]) Es = bs;
+               else {
+                 Uw(Es += bs * fs[30], ns |= Es << cs, cs += (Es & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                 do {
+                   Uw(us.push(ns & fs[12]), ns >>= fs[11], cs -= fs[11])
+                 } while (cs > fs[22]);
+                 Es = -fs[2]
+               }
+           }
+           return Es > -fs[2] && us.push((ns | Es << cs) & fs[12]), Xs(us)
```

#### 1912. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15170` → after: `L14530-L14531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14530-L14531) · [Before (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15170)

```diff
-           var eN;
+           return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = Ps(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
+         }
```

#### 1913. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15172-L15232` → after: `L14533-L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14533-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14533-L14566) · [Before (L15172-L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15172-L15232)

```diff
-           function ON(...NN) {
-             return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(...NN) {
-               for (On(NN[aN[12]] = aN[2], NN[aN[5]] = 'EUhWCNnipmZjVatBDQdbMfHFekcqgXYSAPlGrIoJT&RK1?O[7;x32sw{"8.+!`(5/|]6<yz^0~v%#4:$u,*@9_>=})L', NN[aN[152]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[aN[152]].length, NN[aN[153]] = [], NN[-aN[91]] = aN[1], NN[aN[154]] = aN[1],  … [truncated]
-                 if (NN[-aN[63]] = NN[aN[5]].indexOf(NN[aN[152]][NN[aN[3]]]), NN[-aN[63]] !== -aN[2])
-                   if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[-aN[63]];
-                   else {
-                     On(NN[aN[35]] += NN[-aN[63]] * aN[26], NN[-aN[91]] |= NN[aN[35]] << NN[aN[154]], NN[aN[154]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                     do {
-                       On(NN[aN[153]].push(NN[-aN[91]] & aN[11]), NN[-aN[91]] >>= aN[3], NN[aN[154]] -= aN[3])
-                     } while (NN[aN[154]] > aN[22]);
-                     NN[aN[35]] = -aN[2]
-                   } return NN[aN[35]] > -aN[2] && NN[aN[153]].push((NN[-aN[91]] | NN[aN[35]] << NN[aN[154]]) & aN[11]), EN(NN[aN[153]])
-             }(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
-           }
-           if (nN[aN[12]] = aN[1], ON(aN[139]) in WN && function(...NN) {
-               NN[aN[12]] = aN[1];
- ... (45 more removed lines; see GitHub link above)
+         function qs(...ss) {
+           ss[fs[13]] = fs[1]
+         }
+ 
+         function ks() {
+           var ws, Gs = function(...ws) {
+             return function(ss) {
+               return typeof hs[ss] === fs[17] ? hs[ss] = function(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[fs[5]] = 'C;ATqanfesKHbRrulZX7#`oG?)@/Y>9h8j_v5!k3{J[Q+}~wSpx.OPzmWy]N6LF*24&t0=gciBVE1%ID^"M<,d$:|U(', ss[fs[14]] = "" + (ss[fs[1]] || ""), ss[-fs[219]] = ss[fs[14]].length, ss[fs[7]] = [], ss[fs[8]] = fs[1], ss[-fs[218]] = fs[1], s … [truncated]
+                   if (ss[fs[220]] = ss[fs[5]].indexOf(ss[fs[14]][ss[fs[6]]]), ss[fs[220]] !== -fs[2])
+                     if (ss[fs[47]] < fs[1]) ss[fs[47]] = ss[fs[220]];
+                     else {
+                       Uw(ss[fs[47]] += ss[fs[220]] * fs[30], ss[fs[8]] |= ss[fs[47]] << ss[-fs[218]], ss[-fs[218]] += (ss[fs[47]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                       do {
+                         Uw(ss[fs[7]].push(ss[fs[8]] & fs[12]), ss[fs[8]] >>= fs[11], ss[-fs[218]] -= fs[11])
+                       } while (ss[-fs[218]] > fs[22]);
+ ... (18 more added lines; see GitHub link above)
```

#### 1914. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15234-L15263` → after: `L14568-L14578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14568-L14578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14568-L14578) · [Before (L15234-L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15234-L15263)

```diff
-               }, module.exports = NN[aN[100]])
-             }(), On(eN = function(...nN) {
-               return function(NN) {
-                 return typeof MN[NN] === aN[16] ? MN[NN] = function(...NN) {
-                   for (On(NN[aN[12]] = aN[2], NN[-aN[64]] = 'uTphRlG9gZt?%03VM)X.AYi~2rev"K}@+<(oHWPBm{FC`1I!#4|=&[*/Nz5;,q>wxEObJ8y:QsSkc]^nL$jf7_U6Dda', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[aN[0]].length, NN[aN[157]] = [], NN[-aN[158]] = aN[1], NN[-aN[159]] = aN[ … [truncated]
-                     if (NN[aN[34]] = NN[-aN[64]].indexOf(NN[aN[0]][NN[aN[3]]]), NN[aN[34]] !== -aN[2])
-                       if (NN[aN[22]] < aN[1]) NN[aN[22]] = NN[aN[34]];
-                       else {
-                         On(NN[aN[22]] += NN[aN[34]] * aN[26], NN[-aN[158]] |= NN[aN[22]] << NN[-aN[159]], NN[-aN[159]] += (NN[aN[22]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                         do {
-                           On(NN[aN[157]].push(NN[-aN[158]] & aN[11]), NN[-aN[158]] >>= aN[3], NN[-aN[159]] -= aN[3])
-                         } while (NN[-aN[159]] > aN[22]);
-                         NN[aN[22]] = -aN[2]
-                       } return NN[aN[22]] > -aN[2] && NN[aN[157]].push((NN[-aN[158]] | NN[aN[22]] << NN[-aN[159]]) & aN[11]), EN(NN[aN[157]])
-                 }(DN[NN]) : MN[NN]
-               }(aN[163]) + "K" in WN && function(...NN) {
- ... (14 more removed lines; see GitHub link above)
+               }
+               let Gs = ss([fs[14], fs[7]]),
+                 us = ss([fs[2], fs[14]]),
+                 ns = Gs + us,
+                 cs = ns - us,
+                 Es = cs * fs[14],
+                 Ks = Es / fs[14];
+               Uw(console.log(ws(ns)), console.log(ws(cs)), console.log(ws(Es)), console.log(ws(Ks)))
+             }(), as = ws, bs[ss].apply(this)
+           };
+           if (ws = us[ss]) {
```

#### 1915. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15265-L15279` → after: `L14580-L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14580-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14580-L14585) · [Before (L15265-L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15265-L15279)

```diff
-               On(NN[aN[12]] = aN[1], NN[aN[127]] = function(...nN) {
-                 return On(nN[aN[12]] = aN[2], nN[aN[5]] = []), (nN[aN[1]] === aN[2] || nN[aN[1]] >= aN[10]) && NN[aN[161]](nN[aN[5]], [], nN[aN[1]], aN[1]), nN[aN[5]]
-               }, NN[aN[161]] = function(...nN) {
-                 for (nN[aN[12]] = aN[10], nN[aN[5]] = nN[aN[4]]; nN[aN[5]] < nN[aN[13]]; nN[aN[5]]++) {
-                   if (nN[aN[2]].length !== nN[aN[5]]) return;
-                   for (nN[aN[116]] = aN[1]; nN[aN[116]] < nN[aN[13]]; nN[aN[116]]++) NN[aN[50]](nN[aN[2]], [nN[aN[5]], nN[aN[116]]]) && (On(nN[aN[2]].push([nN[aN[5]], nN[aN[116]]]), NN[aN[161]](nN[aN[1]], nN[aN[2]], nN[aN[13]], nN[aN[5]] + aN[2])), nN[aN[2]].length === nN[aN[13]] … [truncated]
-                 }
-               }, NN[aN[162]] = function(...NN) {
-                 for (On(NN[aN[12]] = aN[2], NN[aN[5]] = [], NN[aN[0]] = NN[aN[1]].length), NN[aN[4]] = aN[1]; NN[aN[4]] < NN[aN[0]]; NN[aN[4]]++)
-                   for (NN[aN[5]][NN[aN[4]]] = "", NN[-aN[163]] = aN[1]; NN[-aN[163]] < NN[aN[0]]; NN[-aN[163]]++) NN[aN[5]][NN[aN[4]]] += NN[aN[1]][NN[aN[4]]][aN[2]] === NN[-aN[163]] ? aN[164] : aN[165];
-                 return NN[aN[5]]
-               }, NN[aN[50]] = function(...NN) {
-                 for (On(NN[aN[12]] = aN[13], NN[aN[13]] = NN[aN[1]].length), NN[-aN[166]] = aN[1]; NN[-aN[166]] < NN[aN[13]]; NN[-aN[166]]++) {
-                   if (NN[aN[1]][NN[-aN[166]]][aN[1]] === NN[aN[2]][aN[1]] || NN[aN[1]][NN[-aN[166]]][aN[2]] === NN[aN[2]][aN[2]]) return aN[42];
-                   if (Math.abs((NN[aN[1]][NN[-aN[166]]][aN[1]] - NN[aN[2]][aN[1]]) / (NN[aN[1]][NN[-aN[166]]][aN[2]] - NN[aN[2]][aN[2]])) === aN[2]) return aN[42]
+               Uw(ss[fs[13]] = fs[1], ss[fs[223]] = function(...ws) {
+                 return Uw(ws[fs[13]] = fs[14], ws[fs[5]] = [], ws[fs[15]] = ws[fs[1]].length, ws[fs[1]].sort(((ss, ws) => ss - ws)), ss[fs[2]](ws[fs[5]], [], fs[1], ws[fs[15]], ws[fs[1]], ws[fs[2]])), ws[fs[5]]
+               }, ss[fs[2]] = function(...ws) {
+                 if (Uw(ws[fs[13]] = fs[9], ws[fs[5]] = fs[189]), !(ws[fs[8]] < fs[1])) {
+                   if (ws[fs[8]] === fs[1]) return ws[fs[1]].push(ws[fs[2]]);
+                   for (ws[-fs[64]] = ws[fs[14]]; ws[-fs[64]] < ws[fs[15]] && !(ws[fs[7]][ws[-fs[64]]] > ws[fs[8]]); ws[-fs[64]]++) ws[-fs[64]] > ws[fs[14]] && ws[fs[7]][ws[-fs[64]]] === ws[fs[7]][ws[-fs[64]] - fs[2]] || Uw(ws[fs[5]] = Array.from(ws[fs[2]]), ws[fs[5]].push(ws[fs[7 … [truncated]
```

#### 1916. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15281-L15282` → after: `L14587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14587) · [Before (L15281-L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15281-L15282)

```diff
-                 return aN[68]
-               }, console.log(NN[aN[127]]))
+               }, console.log(ss[fs[223]]))
```

#### 1917. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15284-L15297` → after: `L14589-L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14589-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14589-L14607) · [Before (L15284-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15284-L15297)

```diff
-             ON(aN[150]) + "8" in WN && VN(),
-               function(...NN) {
-                 function nN(...NN) {
-                   for (On(NN[aN[12]] = aN[2], NN[-aN[173]] = 'bA#;iun>Yv&wG{)T@}QKz<!LqB9Fg?+V,CpN=W|/jd35Oeahrcy7$R~tXZ^842ksEU(I1*J:.x`_%mo"f6HD][SMlP0', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[aN[32]] = NN[aN[0]].length, NN[aN[10]] = [], NN[aN[171]] = aN[1], NN[aN[20]] = aN[1], … [truncated]
-                     if (NN[aN[34]] = NN[-aN[173]].indexOf(NN[aN[0]][NN[aN[172]]]), NN[aN[34]] !== -aN[2])
-                       if (NN[aN[35]] < aN[1]) NN[aN[35]] = NN[aN[34]];
-                       else {
-                         On(NN[aN[35]] += NN[aN[34]] * aN[26], NN[aN[171]] |= NN[aN[35]] << NN[aN[20]], NN[aN[20]] += (NN[aN[35]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                         do {
-                           On(NN[aN[10]].push(NN[aN[171]] & aN[11]), NN[aN[171]] >>= aN[3], NN[aN[20]] -= aN[3])
-                         } while (NN[aN[20]] > aN[22]);
-                         NN[aN[35]] = -aN[2]
-                       } return NN[aN[35]] > -aN[2] && NN[aN[10]].push((NN[aN[171]] | NN[aN[35]] << NN[aN[20]]) & aN[11]), EN(NN[aN[10]])
-                 }
+             xs(190) in ds && ns(), sw(Gs, ws)
+           }
+           return Gs
+         }
+         xs(fs[198]) in ds && qs(), Ks = Ys[ss] || (Ys[ss] = ks())
+       } else Ks = bs[ss]();
+       if (Gs === cs(191) + cs(fs[91])) {
+         function Qs(...ss) {
+           for (Uw(ss[fs[13]] = fs[2], ss[fs[5]] = 'B0ez)*jxF3qb9SfGQ;![H6C:N=rp24Tu,K8"v~wL`|]Dk^A}PdR1lXO+<>?5$s7cMa(_{noUIEYZm/gy%VJih.t@&#W', ss[fs[16]] = "" + (ss[fs[1]] || ""), ss[fs[224]] = ss[fs[16]].length, ss[fs[70]] = [], ss[fs[42]] = fs[1], ss[fs[219]] = fs[1], ss[-fs[ … [truncated]
+             if (ss[fs[6]] = ss[fs[5]].indexOf(ss[fs[16]][ss[fs[11]]]), ss[fs[6]] !== -fs[2])
+               if (ss[-fs[3]] < fs[1]) ss[-fs[3]] = ss[fs[6]];
+               else {
+                 Uw(ss[-fs[3]] += ss[fs[6]] * fs[30], ss[fs[42]] |= ss[-fs[3]] << ss[fs[219]], ss[fs[219]] += (ss[-fs[3]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                 do {
+                   Uw(ss[fs[70]].push(ss[fs[42]] & fs[12]), ss[fs[42]] >>= fs[11], ss[fs[219]] -= fs[11])
+                 } while (ss[fs[219]] > fs[22]);
+ ... (3 more added lines; see GitHub link above)
```

#### 1918. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15299-L15302` → after: `L14609-L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14609-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14609-L14627) · [Before (L15299-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15299-L15302)

```diff
-                 function eN(NN) {
-                   return typeof MN[NN] === aN[16] ? MN[NN] = nN(DN[NN]) : MN[NN]
-                 }
-                 NN[aN[12]] = aN[1], eN(aN[314]) in WN && tN();
+         function Ms(...ss) {
+           return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = Qs(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
+         }
+         return {
+           [cs(193) + Ms(fs[237])]: Ks
+         }
+       } {
+         function ls(...ss) {
+           for (Uw(ss[fs[13]] = fs[2], ss[fs[2]] = 'D?9Pvu71f&{5*]EI#g)tiJeRdCB`xNs=~,(V[L.XOF^|/}3p;:_cz%j<@+G4yQMbYZA$6WrwhSq2>"0n!8HkmUKTloa', ss[fs[14]] = "" + (ss[fs[1]] || ""), ss[fs[226]] = ss[fs[14]].length, ss[fs[70]] = [], ss[fs[42]] = fs[1], ss[fs[9]] = fs[1], ss[fs[22] … [truncated]
+             if (ss[fs[6]] = ss[fs[2]].indexOf(ss[fs[14]][ss[fs[225]]]), ss[fs[6]] !== -fs[2])
+               if (ss[fs[22]] < fs[1]) ss[fs[22]] = ss[fs[6]];
+               else {
+                 Uw(ss[fs[22]] += ss[fs[6]] * fs[30], ss[fs[42]] |= ss[fs[22]] << ss[fs[9]], ss[fs[9]] += (ss[fs[22]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                 do {
+                   Uw(ss[fs[70]].push(ss[fs[42]] & fs[12]), ss[fs[42]] >>= fs[11], ss[fs[9]] -= fs[11])
+                 } while (ss[fs[9]] > fs[22]);
+ ... (3 more added lines; see GitHub link above)
```

#### 1919. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15304-L15307` → after: `L14629-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14629-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14629-L14631) · [Before (L15304-L15307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15304-L15307)

```diff
-                 function tN(...NN) {
-                   function nN(...NN) {
-                     return NN[aN[12]] = aN[2], NN[aN[1]][aN[2]] * aN[168] + (NN[aN[1]][aN[1]] < aN[1] ? aN[167] | NN[aN[1]][aN[1]] : NN[aN[1]][aN[1]])
-                   }
+         function Cs(...ss) {
+           return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = ls(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
+         }
```

#### 1920. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15309-L15323` → after: `L14633-L14688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14633-L14688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14633-L14688) · [Before (L15309-L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15309-L15323)

```diff
-                   function eN(...NN) {
-                     switch (NN[aN[12]] = aN[2], ((NN[aN[1]] & aN[167]) !== aN[1]) * aN[2] + (NN[aN[1]] < aN[1]) * aN[13]) {
-                       case aN[1]:
-                         return [NN[aN[1]] % aN[167], Math.trunc(NN[aN[1]] / aN[168])];
-                       case aN[2]:
-                         return [NN[aN[1]] % aN[167] - aN[167], Math.trunc(NN[aN[1]] / aN[168]) + aN[2]];
-                       case aN[13]:
-                         return [((NN[aN[1]] + aN[167]) % aN[167] + aN[167]) % aN[167], Math.round(NN[aN[1]] / aN[168])];
-                       case aN[4]:
-                         return [NN[aN[1]] % aN[167], Math.trunc(NN[aN[1]] / aN[168])]
-                     }
-                   }
-                   NN[aN[12]] = aN[1], On(NN[aN[174]] = nN([aN[13], aN[10]]), NN[aN[2]] = nN([aN[2], aN[13]]), NN[aN[50]] = NN[aN[174]] + NN[aN[2]], NN[-aN[23]] = NN[aN[50]] - NN[aN[2]], NN[aN[9]] = NN[-aN[23]] * aN[13], NN[aN[8]] = NN[aN[9]] / aN[13], console.log(eN(NN[aN[50]])), … [truncated]
-                 }
-               }(eN, nN[-aN[10]])
+         function ms(...ss) {
+           Uw(ss[fs[13]] = fs[1], ss[fs[227]] = function(...ws) {
+             return Uw(ws[fs[13]] = fs[15], ws[fs[5]] = {}), ws[fs[14]].length !== ws[fs[1]].length + ws[fs[2]].length ? fs[204] : ss[fs[42]](ws[fs[1]], ws[fs[2]], ws[fs[14]], fs[1], fs[1], fs[1], ws[fs[5]])
+           }, ss[fs[42]] = function(...ws) {
+             return Uw(ws[fs[13]] = fs[22], ws[fs[5]] = fs[204]), ws[fs[8]] >= ws[fs[14]].length ? fs[269] : ws[fs[9]]["" + ws[fs[15]] + ws[fs[7]] + ws[fs[8]]] !== fs[18] ? ws[fs[9]]["" + ws[fs[15]] + ws[fs[7]] + ws[fs[8]]] : (ws[fs[14]][ws[fs[8]]] === ws[fs[1]][ws[fs[15]]] && ws[ … [truncated]
+           }, console.log(ss[fs[227]]))
+         }
+         return Cs(fs[294]) in ds && ms(), Ks
+       }
+     }
+ 
+     function sw(...ss) {
+       ss[fs[13]] = fs[1], Ns(196) in ds && function(...ss) {
+         function ws() {}
+         ss[fs[13]] = fs[1], Uw(ss[fs[5]] = function(...ss) {
+           for (Uw(ss[fs[13]] = fs[14], ss[fs[14]] = fs[1], ss[fs[15]] = fs[1], ss[fs[7]] = new ws(fs[1]), ss[fs[8]] = ss[fs[7]], ss[fs[228]] = ss[fs[1]], ss[fs[65]] = ss[fs[2]]); ss[fs[228]] !== fs[189] || ss[fs[65]] !== fs[189];) Uw(ss[fs[15]] = (ss[fs[228]] ? ss[fs[228]].val :  … [truncated]
+ ... (40 more added lines; see GitHub link above)
```

#### 1921. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15325` → after: `L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14690) · [Before (L15325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15325)

```diff
-           return eN
+           return Es > -fs[2] && us.push((ns | Es << cs) & fs[12]), Xs(us)
```

#### 1922. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15327-L15332` → after: `L14692-L14705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14692-L14705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14692-L14705) · [Before (L15327-L15332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15327-L15332)

```diff
-         VN(aN[103]) in WN && dN(), KN = lN[NN] || (lN[NN] = LN())
-       } else KN = HN[NN]();
-       if (eN === VN(aN[159]) + VN(aN[105])) return {
-         [VN(aN[87]) + VN(231)]: KN
-       };
-       {
+ 
+         function bs(...ss) {
+           return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = Ks(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
+         }
+ 
+         function os(...ss) {
+           ss[fs[13]] = fs[1]
+         }
+         bs(199) in ds && os()
+       }
+     }
+ 
+     function Gw([ss, ws, Gs], us, ns, cs, Es) {
+       Es || (Es = function() {
```

#### 1923. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15335` → after: `L14721-L14722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14721-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14721-L14722) · [Before (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15335)

```diff
-             return NN[aN[12]] = aN[2], NN[aN[1]][aN[2]] * aN[168] + (NN[aN[1]][aN[1]] < aN[1] ? aN[167] | NN[aN[1]][aN[1]] : NN[aN[1]][aN[1]])
+             for (Uw(ss[fs[13]] = fs[2], ss[fs[234]] = [], ss[fs[14]] = fs[1], ss[-fs[233]] = ss[fs[1]].length, ss[fs[7]] = fs[18], ss[fs[42]] = fs[18]); ss[fs[14]] < ss[-fs[233]];) Uw(ss[fs[7]] = ss[fs[1]].charCodeAt(ss[fs[14]]++), ss[fs[7]] >= fs[85] && ss[fs[7]] <= fs[86] && ss … [truncated]
+             return ss[fs[234]]
```

#### 1924. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15339-L15347` → after: `L14726-L14743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14726-L14743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14726-L14743) · [Before (L15339-L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15339-L15347)

```diff
-             switch (NN[aN[12]] = aN[2], ((NN[aN[1]] & aN[167]) !== aN[1]) * aN[2] + (NN[aN[1]] < aN[1]) * aN[13]) {
-               case aN[1]:
-                 return [NN[aN[1]] % aN[167], Math.trunc(NN[aN[1]] / aN[168])];
-               case aN[2]:
-                 return [NN[aN[1]] % aN[167] - aN[167], Math.trunc(NN[aN[1]] / aN[168]) + aN[2]];
-               case aN[13]:
-                 return [((NN[aN[1]] + aN[167]) % aN[167] + aN[167]) % aN[167], Math.round(NN[aN[1]] / aN[168])];
-               case aN[4]:
-                 return [NN[aN[1]] % aN[167], Math.trunc(NN[aN[1]] / aN[168])]
+             if (ss[fs[13]] = fs[2], ss[fs[1]] >= fs[85] && ss[fs[1]] <= fs[88]) {
+               function ws(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[-fs[195]] = 'u}0x&:+.#cV@fWav,hN"kq[25A%Ky|^XL?ps`QU~R6BF*tmdMiP(/!Cr;9I)3jz>lO4wHYo=1Z<TDbEn]7_Je{$GgS8', ss[fs[16]] = "" + (ss[fs[1]] || ""), ss[fs[203]] = ss[fs[16]].length, ss[-fs[237]] = [], ss[-fs[2]] = fs[1], ss[fs[9]] = fs[1] … [truncated]
+                   if (ss[fs[239]] = ss[-fs[195]].indexOf(ss[fs[16]][ss[fs[11]]]), ss[fs[239]] !== -fs[2])
+                     if (ss[-fs[238]] < fs[1]) ss[-fs[238]] = ss[fs[239]];
+                     else {
+                       Uw(ss[-fs[238]] += ss[fs[239]] * fs[30], ss[-fs[2]] |= ss[-fs[238]] << ss[fs[9]], ss[fs[9]] += (ss[-fs[238]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                       do {
+                         Uw(ss[-fs[237]].push(ss[-fs[2]] & fs[12]), ss[-fs[2]] >>= fs[11], ss[fs[9]] -= fs[11])
+                       } while (ss[fs[9]] > fs[22]);
+                       ss[-fs[238]] = -fs[2]
+                     } return ss[-fs[238]] > -fs[2] && ss[-fs[237]].push((ss[-fs[2]] | ss[-fs[238]] << ss[fs[9]]) & fs[12]), Xs(ss[-fs[237]])
+               }
+ 
+               function Gs(...ss) {
+                 return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = ws(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
+ ... (2 more added lines; see GitHub link above)
```

#### 1925. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15350-L15356` → after: `L14746-L14855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14746-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14746-L14855) · [Before (L15350-L15356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15350-L15356)

```diff
-           NN[aN[12]] = aN[1], On(NN[-aN[169]] = nN([aN[13], aN[10]]), NN[-aN[72]] = nN([aN[2], aN[13]]), NN[-aN[126]] = NN[-aN[169]] + NN[-aN[72]], NN[aN[50]] = NN[-aN[126]] - NN[-aN[72]], NN[aN[170]] = NN[aN[50]] * aN[13], NN[aN[9]] = NN[aN[170]] / aN[13], console.log(eN(NN[-aN[ … [truncated]
-         }
-         return VN(aN[239]) + "C" in WN && BN(), KN
-       }
-     }
-     On(MN = {}, DN = ['4yA)09"DR|RhXO+C?j?SCP&e!vIC*[7dy5xSB8Hr1,', ")JO)/}kQnf}bQ_iy;.Z3i+c=x;1pXgq", "5ji?dG_,]^J$pCKlV]WC1]!,1LMROkCI|fs=Yj2mm.Mjm}A6T[DgLZw@?Yy", ">5qV}W<5nfV08&_lord={vYD]JPN[_vDW;rbQlT6V", "!LQj^&PA", "^v3BJ|zQ+z9QhO,p1x0", ">D;H`!ILw;mCuQ}D2#KDtHL2C|UrxO%d% … [truncated]
-       On(NN[aN[12]] = aN[1], NN[aN[5]] = [function() {
+ 
+           function us(...ws) {
+             return ws[fs[13]] = fs[14], ss[fs[178]](ws[fs[1]] >> ws[fs[2]] & fs[20] | fs[61])
+           }
+ 
+           function ns(...ws) {
+             return ws[fs[13]] = fs[2], (ws[fs[1]] & fs[320]) == fs[1] ? ss[fs[178]](ws[fs[1]]) : (ws[fs[5]] = "", (ws[fs[1]] & fs[321]) == fs[1] ? ws[fs[5]] = ss[fs[178]](ws[fs[1]] >> fs[9] & fs[60] | fs[91]) : (ws[fs[1]] & fs[322]) == fs[1] ? Uw(Gs(ws[fs[1]]), ws[fs[5]] = ss[fs[ … [truncated]
+           }
+ 
+           function Es(...ws) {
+             if (ws[fs[13]] = fs[1], ss[fs[16]] >= ss[fs[15]]) {
+               function Gs(...ss) {
+                 for (Uw(ss[fs[13]] = fs[2], ss[fs[5]] = 'Ywx5z|42!)=LGl_+f<KW]n?C{EiO[6yP0qbAe1k"IpRu>;:#Jvs/7M$3%BV8D9m`dgHhZUrFa^@.QX&jo(NS}T,t*c~', ss[-fs[185]] = "" + (ss[fs[1]] || ""), ss[fs[15]] = ss[-fs[185]].length, ss[fs[240]] = [], ss[fs[42]] = fs[1], ss[-fs[71]] = fs[1 … [truncated]
+                   if (ss[fs[241]] = ss[fs[5]].indexOf(ss[-fs[185]][ss[fs[44]]]), ss[fs[241]] !== -fs[2])
+                     if (ss[fs[47]] < fs[1]) ss[fs[47]] = ss[fs[241]];
+                     else {
+ ... (94 more added lines; see GitHub link above)
```

#### 1926. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15364` → after: `L14863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14863) · [Before (L15364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15364)

```diff
-       }], NN[aN[2]] = aN[17], NN[aN[13]] = []);
+       }], ss[fs[2]] = fs[18], ss[fs[14]] = []);
```

#### 1927. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15366` → after: `L14865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14865) · [Before (L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15366)

```diff
-         On(NN[aN[2]] = Object, NN[aN[13]][aN[24]]("".__proto__.constructor.name))
+         Uw(ss[fs[2]] = Object, ss[fs[14]][fs[24]]("".__proto__.constructor.name))
```

#### 1928. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15368-L15370` → after: `L14867-L14869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14867-L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14867-L14869) · [Before (L15368-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15368-L15370)

```diff
-       NN: for (NN[aN[14]] = aN[1]; NN[aN[14]] < NN[aN[5]][aN[12]]; NN[aN[14]]++) try {
-         for (NN[aN[2]] = NN[aN[5]][NN[aN[14]]](), NN[aN[15]] = aN[1]; NN[aN[15]] < NN[aN[13]][aN[12]]; NN[aN[15]]++)
-           if (typeof NN[aN[2]][NN[aN[13]][NN[aN[15]]]] === aN[16]) continue NN;
+       ss: for (ss[fs[15]] = fs[1]; ss[fs[15]] < ss[fs[16]][fs[13]]; ss[fs[15]]++) try {
+         for (ss[fs[2]] = ss[fs[16]][ss[fs[15]]](), ss[fs[7]] = fs[1]; ss[fs[7]] < ss[fs[14]][fs[13]]; ss[fs[7]]++)
+           if (typeof ss[fs[2]][ss[fs[14]][ss[fs[7]]]] === fs[17]) continue ss;
```

#### 1929. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15374-L15375` → after: `L14873-L14874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14873-L14874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14873-L14874) · [Before (L15374-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15374-L15375)

```diff
-     }() || {}, vN = pN.TextDecoder, IN = pN.Uint8Array, SN = pN.Lr, kN = pN.String || String, UN = pN.Array || Array, QN = function(...NN) {
-       return On(NN[aN[12]] = aN[1], NN[-aN[25]] = new UN(aN[65]), NN[aN[2]] = kN[aN[21]] || kN.fromCharCode, NN[aN[13]] = []),
+     }() || {}, Rs = ts.TextDecoder, Ws = ts.Uint8Array, Vs = ts.oo, Ls = ts.String || String, ps = ts.Array || Array, vs = function(...ss) {
+       return Uw(ss[fs[13]] = fs[1], ss[fs[5]] = new ps(fs[61]), ss[-fs[25]] = Ls[fs[21]] || Ls.fromCharCode, ss[fs[14]] = []),
```

#### 1930. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15377-L15378` → after: `L14876-L14877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14876-L14877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14876-L14877) · [Before (L15377-L15378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15377-L15378)

```diff
-           for (On(nN[aN[12]] = aN[2], nN[aN[2]] = aN[17], nN[aN[13]] = aN[17], nN[aN[18]] = nN[aN[1]][aN[12]], NN[aN[13]][aN[12]] = aN[1]), nN[aN[10]] = aN[1]; nN[aN[10]] < nN[aN[18]];) On(nN[aN[13]] = nN[aN[1]][nN[aN[10]]++], nN[aN[13]] <= aN[64] ? nN[aN[2]] = nN[aN[13]] : nN[aN … [truncated]
-           return NN[aN[13]].join("")
+           for (Uw(ws[fs[13]] = fs[2], ws[fs[19]] = fs[18], ws[fs[14]] = fs[18], ws[fs[4]] = ws[fs[1]][fs[13]], ss[fs[14]][fs[13]] = fs[1]), ws[fs[7]] = fs[1]; ws[fs[7]] < ws[fs[4]];) Uw(ws[fs[14]] = ws[fs[1]][ws[fs[7]]++], ws[fs[14]] <= fs[59] ? ws[fs[19]] = ws[fs[14]] : ws[fs[14 … [truncated]
+           return ss[fs[14]].join("")
```

#### 1931. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15380-L15381` → after: `L14879-L14880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14879-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14879-L14880) · [Before (L15380-L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15380-L15381)

```diff
-     }()), On(lN = Object[PN(aN[123])](aN[73]), xN = void 0);
-     const qN = (aN[1], FN[aN[347]])(PN(aN[305]));
+     }()), Uw(Ys = Object[Ns(83)](fs[189]), as = void 0);
+     const uw = (fs[1], os[fs[220]])(Ns(230));
```

#### 1932. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15384` → after: `L14883-L14899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14883-L14899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14883-L14899) · [Before (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15384)

```diff
-         return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = function(NN) {
+         return ss[fs[13]] = fs[2], typeof hs[ss[fs[1]]] === fs[17] ? hs[ss[fs[1]]] = function(...ss) {
+           for (Uw(ss[fs[13]] = fs[2], ss[-fs[247]] = 'fejD9WX%H,&Kc;(7#[ltCvQ!m.*<|4hdG>sgo=P_ZuY3T:VO^1B2`y0/a)~{IzMxAbE"U?i5J8}6n]F+w$@pSrRqNkL', ss[-fs[243]] = "" + (ss[fs[1]] || ""), ss[fs[15]] = ss[-fs[243]].length, ss[fs[70]] = [], ss[fs[208]] = fs[1], ss[-fs[249]] = fs[1], … [truncated]
+             if (ss[fs[28]] = ss[-fs[247]].indexOf(ss[-fs[243]][ss[-fs[248]]]), ss[fs[28]] !== -fs[2])
+               if (ss[fs[22]] < fs[1]) ss[fs[22]] = ss[fs[28]];
+               else {
+                 Uw(ss[fs[22]] += ss[fs[28]] * fs[30], ss[fs[208]] |= ss[fs[22]] << ss[-fs[249]], ss[-fs[249]] += (ss[fs[22]] & fs[32]) > fs[33] ? fs[34] : fs[35]);
+                 do {
+                   Uw(ss[fs[70]].push(ss[fs[208]] & fs[12]), ss[fs[208]] >>= fs[11], ss[-fs[249]] -= fs[11])
+                 } while (ss[-fs[249]] > fs[22]);
+                 ss[fs[22]] = -fs[2]
+               } return ss[fs[22]] > -fs[2] && ss[fs[70]].push((ss[fs[208]] | ss[fs[22]] << ss[-fs[249]]) & fs[12]), Xs(ss[fs[70]])
+         }(Ss[ss[fs[1]]]) : hs[ss[fs[1]]]
+       }
+       if (ss[Ns(fs[250])][Ns(fs[83]) + fs[229]] && ws !== ss.FY && ws !== Gs[fs[409]]) throw new Error(Ns(fs[80]));
+       const ks = ss[Ns(fs[250])][Ns(234) + fs[42]](ws);
+       if (Es[Ns(235) + Ns(236)] = ks, !ks) {
+ ... (1 more added lines; see GitHub link above)
```

#### 1933. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15387` → after: `L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14902) · [Before (L15387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15387)

```diff
-             var HN = 'D"%7w0)!+94*#yC|HB/as.?dLj}o>J^WEFNZ6fV2AbtvugM$rK8{hI:[(mz1q<kX@QP&~G=p3,x`RcYeinO5T;US]l_'.indexOf(nN[KN]);
+             var bs = 'DwBxCaKq*8boIuZOp9dE7U![NF]k}1tL+0YzGef@%j>r2Wm;HhR|T^Vn?=S{JPXclv,4).(QAg#`s_~i/6"y<$&:35M'.indexOf(ws[Ks]);
```

#### 1934. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15391` → after: `L14906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14906) · [Before (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15391)

```diff
-                 On(uN += HN * aN[26], ON |= uN << VN, VN += (uN & aN[27]) > aN[28] ? aN[29] : aN[30]);
+                 Uw(Es += bs * fs[30], ns |= Es << cs, cs += (Es & fs[32]) > fs[33] ? fs[34] : fs[35]);
```

#### 1935. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15393` → after: `L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14908) · [Before (L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15393)

```diff
-                   On(tN.push(ON & aN[11]), ON >>= aN[3], VN -= aN[3])
+                   Uw(us.push(ns & fs[12]), ns >>= fs[11], cs -= fs[11])
```

#### 1936. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15398-L15412` → after: `L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14913) · [Before (L15398-L15412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15398-L15412)

```diff
-           return uN > -aN[2] && tN.push((ON | uN << VN) & aN[11]), EN(tN)
-         }(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
-       }
-       if (NN[PN(aN[173])][PN(aN[277]) + aN[55]] && nN !== NN.cW && nN !== eN[aN[343]]) {
-         function En(...NN) {
-           for (On(NN[aN[12]] = aN[2], NN[aN[2]] = '1fYgu=aA/KDit3|7%R~HqXe`xj(2o5nW4#.hBk"VC]8lzEN;r6Ov$Fb&w_Td>Lp*9yG0!PMS@s+cQ)I[^?Z}U,mJ:{<', NN[aN[0]] = "" + (NN[aN[1]] || ""), NN[-aN[157]] = NN[aN[0]].length, NN[aN[10]] = [], NN[aN[140]] = aN[1], NN[aN[107]] = aN[1], NN[aN[2 … [truncated]
-             if (NN[aN[81]] = NN[aN[2]].indexOf(NN[aN[0]][NN[aN[51]]]), NN[aN[81]] !== -aN[2])
-               if (NN[aN[22]] < aN[1]) NN[aN[22]] = NN[aN[81]];
-               else {
-                 On(NN[aN[22]] += NN[aN[81]] * aN[26], NN[aN[140]] |= NN[aN[22]] << NN[aN[107]], NN[aN[107]] += (NN[aN[22]] & aN[27]) > aN[28] ? aN[29] : aN[30]);
-                 do {
-                   On(NN[aN[10]].push(NN[aN[140]] & aN[11]), NN[aN[140]] >>= aN[3], NN[aN[107]] -= aN[3])
-                 } while (NN[aN[107]] > aN[22]);
-                 NN[aN[22]] = -aN[2]
-               } return NN[aN[22]] > -aN[2] && NN[aN[10]].push((NN[aN[140]] | NN[aN[22]] << NN[aN[107]]) & aN[11]), EN(NN[aN[10]])
+           return Es > -fs[2] && us.push((ns | Es << cs) & fs[12]), Xs(us)
```

#### 1937. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15415-L15416` → after: `L14916-L14917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14916-L14917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14916-L14917) · [Before (L15415-L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15415-L15416)

```diff
-         function mn(...NN) {
-           return NN[aN[12]] = aN[2], typeof MN[NN[aN[1]]] === aN[16] ? MN[NN[aN[1]]] = En(DN[NN[aN[1]]]) : MN[NN[aN[1]]]
+         function Xw(ss) {
+           return typeof hs[ss] === fs[17] ? hs[ss] = Nw(Ss[ss]) : hs[ss]
```

#### 1938. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15420-L15426` → after: `L14921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14921) · [Before (L15420-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15420-L15426)

```diff
-           On(NN[aN[12]] = aN[1], NN[aN[5]] = function(...NN) {
-             for (On(NN[aN[12]] = aN[2], NN[aN[5]] = aN[1], NN[aN[0]] = {}, NN[-aN[175]] = aN[1], NN[aN[50]] = aN[1], NN[aN[15]] = aN[1], NN[aN[176]] = NN[aN[1]].length), NN[aN[177]] = aN[1]; NN[aN[177]] < NN[aN[176]]; NN[aN[177]]++) {
-               for (On(NN[aN[0]] = {}, NN[-aN[175]] = aN[1], NN[aN[50]] = aN[2]), NN[aN[51]] = NN[aN[177]] + aN[2]; NN[aN[51]] < NN[aN[176]]; NN[aN[51]]++) NN[aN[1]][NN[aN[177]]].x !== NN[aN[1]][NN[aN[51]]].x || NN[aN[1]][NN[aN[177]]].y !== NN[aN[1]][NN[aN[51]]].y ? (NN[aN[1]][NN[ … [truncated]
-               On(NN[-aN[175]] += NN[aN[50]], NN[aN[5]] = Math.max(NN[aN[5]], NN[-aN[175]]))
-             }
-             return NN[aN[5]]
-           }, console.log(NN[aN[5]]))
+           ss[fs[13]] = fs[1]
```

#### 1939. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15428` → after: `L14923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14923) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15428)

```diff
-         throw mn(aN[31]) + aN[164] in WN && Wn(), new Error(mn(aN[46]))
+         return Xw(237) in ds && Aw(), void Ks()[Xw(fs[27])](Es[Xw(fs[251]) + Xw(fs[94]) + Xw(241)], fs[1], fs[1], fs[1])
```

#### 1940. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15430-L15440` → after: `L14925-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14925-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14925-L14928) · [Before (L15430-L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15430-L15440)

```diff
-       const jN = NN[BN(aN[14])][BN(aN[104]) + aN[15]](nN);
-       if (uN[BN(aN[82]) + BN(aN[306])] = jN, !jN) {
-         function zn(...NN) {
-           NN[aN[12]] = aN[1]
-         }
-         return BN(aN[38]) in WN && zn(), void KN()[BN(aN[54])](uN[BN(aN[356]) + BN(aN[97]) + BN(aN[117])], aN[1], aN[1], aN[1])
-       }
-       const TN = eN[BN(aN[178]) + BN(249)],
-         RN = TN[BN(aN[245])],
-         XN = NN[BN(aN[14])][BN(251)](nN, TN),
-         YN = NN[BN(aN[14])][BN(252) + BN(253) + BN(254) + BN(aN[11])](nN, TN),
+       const Qs = Gs[qs(fs[243]) + qs(fs[236])],
+         ls = Qs[qs(fs[196])],
+         Cs = ss[qs(fs[252])][qs(246)](ws, Qs),
+         ms = ss[qs(fs[252])][qs(247) + qs(fs[253]) + qs(fs[339]) + qs(250)](ws, Qs),
```

#### 1941. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15442-L15448` → after: `L14930-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14930-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L14930-L14938) · [Before (L15442-L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L15442-L15448)

```diff
-           [BN(aN[111]) + aN[215]]: gN,
-           [BN(257) + BN(258) + BN(259) + aN[179]]: JN,
-           [BN(260) + BN(261) + BN(262) + BN(263)]: iN,
-           [BN(264) + BN(265) + BN(266)]: CN,
-           [BN(267)]: pN,
-           [BN(268)]: vN,
-           [BN(aN[337]) + aN[338]]: IN,
+           [qs(251) + fs[290]]: gs,
+           [qs(252) + qs(253) + qs(254) + fs[266]]: rs,
+           [qs(fs[12]) + qs(fs[79]) + qs(257)]: Ds,
+           [qs(258) + qs(259) + qs(260)]: Ts,
+           [qs(261)]: ts,
+           [qs(262)]: Rs,
+           [qs(fs[403]) + fs[404]]: Ws,
+           [qs(264) + qs(265)]: Vs,
+           [qs(266) + qs(267) + qs(268) + qs(fs[424])]: Ls,
```
