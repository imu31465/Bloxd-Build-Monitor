# Changed — Bundle Modifications Report (Part 038 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `38 / 87` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 037](part-037.md) · [Part 039 →](part-039.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (511 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 110. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4573-L4632` → after: `L3817-L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3817-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3817-L3823) · [Before (L4573-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4573-L4632)

```diff
-       (0, qU.useEffect)((() => {
-         if (null === nU) return;
-         let UU;
-         const oU = () => {
-             TU(null)
-           },
-           yU = setTimeout((() => {
-             UU = setInterval((() => {
-               pU(nU);
-               const UU = ZU.current;
-               (nU > 0 ? UU >= DU : UU <= RU) && oU()
-             }), 70)
-           }), 380);
-         return window.addEventListener("pointerup", oU), window.addEventListener("pointercancel", oU), window.addEventListener("blur", oU), () => {
-           clearTimeout(yU), clearInterval(UU), window.removeEventListener("pointerup", oU), window.removeEventListener("pointercancel", oU), window.removeEventListener("blur", oU)
-         }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function JU(UU, uU, FU, tU) {
+       var aU = UU.ie.pM(uU, FU, tU);
+       if (aU) {
+         var [gU, pU, nU] = aU;
+         gU === uU && pU === FU && nU === tU || (UU.haU.remove(gU, pU, nU), UU.EaU.remove(gU, pU, nU), UU.mL.remove(gU, pU, nU), MU(UU, gU, pU, nU))
+       }
```

#### 111. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4636` → after: `L3828-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3828-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3828-L3846) · [Before (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4636)

```diff
-       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, UU))) - 1))
+       var uU = UU.haU;
+       if (uU.zo()) return !0;
+       var FU = UU.EaU.count(),
+         tU = UU.yaU.count();
+       if (FU >= UU.AaU) return !0;
+       if (tU >= UU.oaU) return !0;
+       var [aU, gU, pU] = uU.pop();
+       return function(UU, uU, FU, tU) {
+         var aU = UU.yo,
+           gU = UU.vL.nWU(),
+           pU = UU.XW.dtU,
+           nU = [uU, FU, tU, pU].join("|"),
+           NU = uU * aU,
+           dU = FU * aU,
+           AU = tU * aU,
+           oU = UU.EaU.pM(uU, FU, tU);
+ ... (3 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4645-L4647` → after: `L3849-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3849-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3849-L3853) · [Before (L4645-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4645-L4647)

```diff
-     function Vk(UU, oU) {
-       var yU;
-       return oU && (null === (yU = UU[oU]) || void 0 === yU ? void 0 : yU.smp) || null
+     function jU(UU) {
+       var uU = UU.mL;
+       if (uU.zo() && (uU = UU.HL), uU.zo()) return !0;
+       var [FU, tU, aU] = uU.pop();
+       return MU(UU, FU, tU, aU), uU.zo()
```

#### 113. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4651-L4659` → after: `L3857-L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3857-L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3857-L3868) · [Before (L4651-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4651-L4659)

```diff
-       const yU = [];
-       for (const RU of (0, IV.p)(UU)) {
-         var qU;
-         const DU = UU[RU];
-         (null === (qU = DU.smp) || void 0 === qU ? void 0 : qU.kind) === oU && yU.push({
-           key: RU,
-           item: DU,
-           meta: DU.smp
-         })
+       var FU = UU.zaU.xo,
+         tU = FU.length > 0 ? FU[FU.length - 1] : null,
+         aU = tU ? UU.ML.XL(tU[0], tU[1], tU[2]) : null;
+       if (UU.XW.dJ.jL(!(aU && aU.qL))) return !0;
+       var gU = UU.zaU;
+       if (gU.zo() && (gU = UU.caU), gU.zo() && !uU && (gU = UU.yaU), gU.zo()) return !0;
+       var [pU, nU, NU] = gU.pop();
+       if (!UU.HL.includes(pU, nU, NU)) {
+         var dU = UU.ML.XL(pU, nU, NU);
+         dU && function(UU, uU) {
+           rU(UU, uU.i, uU.j, uU.k), uU.Rk(), Uu("mesh")
+         }(UU, dU)
```

#### 114. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4664-L4666` → after: `L3872-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3872-L3873) · [Before (L4664-L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4664-L4666)

```diff
-     function Mk(UU, oU) {
-       var yU;
-       return null !== (yU = kk(UU, oU)[0]) && void 0 !== yU ? yU : null
+     function rU(UU, uU, FU, tU) {
+       UU.yaU.remove(uU, FU, tU), UU.caU.remove(uU, FU, tU), UU.zaU.remove(uU, FU, tU)
```

#### 115. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4683-L4691` → after: `L3876-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3876-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3876-L3887) · [Before (L4683-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4683-L4691)

```diff
-     function Tk(UU) {
-       const oU = UU - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
-       for (const {
-           divisor: yU,
-           suffix: qU
-         }
-         of nk)
-         if (oU >= yU) return `${Math.floor(oU/yU)}${qU}`;
-       return "<1s"
+     function IU(UU, uU, FU) {
+       if (!uU.kL && !uU.bZ) return !1;
+       if (UU.zaU.includes(uU.i, uU.j, uU.k)) return !1;
+       if (FU) return UU.yaU.remove(uU.i, uU.j, uU.k), UU.caU.remove(uU.i, uU.j, uU.k), UU.zaU.add(uU.i, uU.j, uU.k), !0;
+       if (UU.yaU.includes(uU.i, uU.j, uU.k)) return !1;
+       if (UU.caU.includes(uU.i, uU.j, uU.k)) return !1;
+       var tU = 26 === uU.sZ ? UU.caU : UU.yaU;
+       if (tU.add(uU.i, uU.j, uU.k), UU.koU++, UU.koU > 20) {
+         var [aU, gU, pU] = hU(UU);
+         UU.loU.coU(tU, mU, aU, gU, pU), UU.koU = 0
+       }
+       return !0
```

#### 116. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4694-L4708` → after: `L3890-L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3890-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3890-L3891) · [Before (L4694-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4694-L4708)

```diff
-     function hk(UU) {
-       const oU = UU.map(aV.g),
-         yU = [];
-       return oU.forEach(((UU, qU) => {
-         const RU = function(UU) {
-             const oU = UU.match(/\d+/);
-             return oU ? Number(oU[0]) : 0
-           }(UU),
-           DU = qU === oU.length - 1;
-         (DU || 1 === RU || 10 === RU || 100 === RU) && yU.push({
-           label: UU,
-           quantity: RU,
-           isAll: DU
-         })
-       })), yU
+     function kU(UU, uU) {
+       return UU.vL.release(uU), !1
```

#### 117. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4710` → after: `L3893-L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3893-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3893-L3904) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4710)

```diff
-     let Pk = null;
+     CU.prototype.ugU = function() {
+       for (this.mL.XM(this.ie), this.HL.empty(), this.haU.empty(), this.yaU.empty(), this.caU.empty(), this.zaU.empty(), this.YoU.clear(), this.RoU.clear(), this.foU.clear(), this.YL = !1; !jU(this););
+       this.IoU = 0
+     };
+     var BU = [
+       [-1, 0, 0],
+       [0, -1, 0],
+       [0, 0, -1],
+       [1, 0, 0],
+       [0, 1, 0],
+       [0, 0, 1]
+     ];
```

#### 118. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4712-L4727` → after: `L3906-L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3906-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3906-L3910) · [Before (L4712-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4712-L4727)

```diff
-     function pk(UU, oU) {
-       const yU = oU.trim().toLowerCase();
-       if (!yU) return [];
-       const qU = UU => {
-           if (UU === yU) return 0;
-           if (UU.startsWith(yU)) return 1;
-           const oU = UU.indexOf(yU);
-           return -1 === oU ? -1 : 2 + oU
-         },
-         RU = [];
-       for (const kU of UU) {
-         const UU = [qU(kU.lowerLabel), qU(kU.lowerName)].filter((UU => -1 !== UU));
-         UU.length && RU.push({
-           item: kU,
-           rank: Math.min(...UU)
-         })
+     function MU(UU, uU, FU, tU) {
+       var aU = UU.ML.XL(uU, FU, tU);
+       if (aU) {
+         var gU = aU.NK;
+         UU.emit("chunkBeingRemoved", aU.aL, aU.NK, aU.kS), UU.XW.Io.uoU(aU), aU.dispose(), UU.vL.release(gU), Uu("dispose"), wU(UU, uU, FU, tU, null)
```

#### 119. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4729-L4739` → after: `L3912-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3912-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3912-L3922) · [Before (L4729-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4729-L4739)

```diff
-       if (RU.length > 0) return RU.sort(((UU, oU) => UU.rank - oU.rank)).map((UU => UU.item));
-       const DU = [...yU],
-         VU = UU => {
-           let oU = 0;
-           for (const yU of DU) {
-             if (oU = UU.indexOf(yU, oU), -1 === oU) return !1;
-             oU++
-           }
-           return !0
-         };
-       return UU.filter((UU => VU(UU.lowerLabel) || VU(UU.lowerName)))
+       UU.ML.gM(uU, FU, tU), UU.ie.remove(uU, FU, tU), UU.foU.size > 0 && UU.foU.delete(uU + "|" + FU + "|" + tU), UU.HL.remove(uU, FU, tU), rU(UU, uU, FU, tU),
+         function(UU, uU, FU, tU) {
+           var aU = uU + "|" + tU,
+             gU = UU.YoU.get(aU);
+           if (void 0 === gU) return;
+           if (FU < gU) return;
+           var pU = null;
+           UU.ie.xo.forEach((function(UU) {
+             UU[0] === uU && UU[2] === tU && UU[1] !== FU && (null === pU || UU[1] > pU) && (pU = UU[1])
+           })), null !== pU ? UU.YoU.set(aU, pU) : UU.YoU.delete(aU)
+         }(UU, uU, FU, tU), UU.XW.vtU()
```

#### 120. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4742-L4744` → after: `L3925-L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3925-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3925-L3926) · [Before (L4742-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4742-L4744)

```diff
-     function mk(UU, oU) {
-       var yU;
-       return null !== (yU = null === UU || void 0 === UU ? void 0 : UU[oU]) && void 0 !== yU ? yU : oU
+     function XU(UU, uU, FU) {
+       return [this.ToU(UU), this.ToU(uU), this.ToU(FU)]
```

#### 121. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4747-L4754` → after: `L3929-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3929-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3929-L3930) · [Before (L4747-L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4747-L4754)

```diff
-     function Ck(UU, oU) {
-       const yU = UU.userInput;
-       return void 0 !== oU && "dropdown" === (null === yU || void 0 === yU ? void 0 : yU.type) && yU.dropdownOptions.map(aV.g).includes(oU) ? oU : function(UU) {
-         const oU = UU.userInput;
-         if ("dropdown" !== (null === oU || void 0 === oU ? void 0 : oU.type) || 0 === oU.dropdownOptions.length) return null;
-         const yU = oU.dropdownOptions.map(aV.g);
-         return oU.initialValue && yU.includes(oU.initialValue) ? oU.initialValue : yU[yU.length - 1]
-       }(UU)
+     function RU(UU, uU, FU) {
+       return [this.HoU(UU), this.HoU(uU), this.HoU(FU)]
```

#### 122. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4758` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3934) · [Before (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4758)

```diff
-       return void 0 === UU ? "" : JSON.stringify(UU)
+       return 0 | Math.floor(UU / this.yo)
```

#### 123. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4762-L4936` → after: `L3937-L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3937-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3937-L3940) · [Before (L4762-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4762-L4936)

```diff
-     function Fk() {
-       return (0, qU.useContext)(Kk)
-     }
-     var ek = yU(4187);
-     const lk = (0, qU.memo)((function(UU) {
-         let {
-           name: oU,
-           label: yU,
-           onPick: qU
-         } = UU;
-         return (0, hU.jsxs)("button", {
-           type: "button",
-           className: "SmpCatalogueTile",
-           title: yU,
-           onClick: () => {
-             qU(oU)
- ... (159 more removed lines; see GitHub link above)
+     function lU(UU) {
+       var uU = this.yo,
+         FU = UU % uU | 0;
+       return FU < 0 && (FU += uU), FU
```

#### 124. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4940-L4967` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3944) · [Before (L4940-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4940-L4967)

```diff
-       let {
-         browser: oU,
-         children: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), RU = Fk();
-       return (0, hU.jsxs)("div", {
-         className: "SmpTopBar",
-         children: [(0, hU.jsx)("div", {
-           className: "SmpSearch",
-           children: (0, hU.jsx)(OU.d, {
-             className: "SmpSearchInput",
-             placeholderText: qU("smpShop:searchPlaceholder"),
-             defaultValue: oU.query,
-             onValueChange: UU => {
- ... (12 more removed lines; see GitHub link above)
+       return UU >> this.moU
```

#### 125. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4971-L4993` → after: `L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3948) · [Before (L4971-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4971-L4993)

```diff
-       let {
-         browser: oU,
-         recentLabel: yU,
-         children: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: "SmpViewBar",
-         children: [(0, hU.jsx)(cV, {
-           options: [{
-             value: "recent",
-             label: yU
-           }, {
-             value: "browse",
- ... (7 more removed lines; see GitHub link above)
+       return UU & this.woU
```

#### 126. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4996-L5024` → after: `L3951-L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3951-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3951-L3953) · [Before (L4996-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L4996-L5024)

```diff
-     function Jk(UU) {
-       let {
-         item: oU,
-         names: yU,
-         summary: qU,
-         onBack: RU,
-         children: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: "SmpItemHeader",
-         children: [(0, hU.jsx)(nU.c, {
-           className: "SmpBackButton",
-           onClick: RU,
- ... (13 more removed lines; see GitHub link above)
+     function HU(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       void 0 === FU && ([FU, tU, aU] = hU(UU)), uU.YM(((UU, uU, gU) => mU(FU - UU, tU - uU, aU - gU)), gU)
```

#### 127. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5027-L5063` → after: `L3957-L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3957-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3957-L3968) · [Before (L5027-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5027-L5063)

```diff
-     function Gk(UU) {
-       let {
-         browser: oU,
-         className: yU,
-         action: qU,
-         above: RU,
-         list: DU,
-         summary: kU,
-         recentLabel: MU,
-         listControls: ZU,
-         onBack: nU
-       } = UU;
-       return (0, hU.jsxs)("div", {
-         className: VU()("SmpScreen", yU),
-         children: [(0, hU.jsx)(ak, {
-           browser: oU,
- ... (21 more removed lines; see GitHub link above)
+     function wU(UU, uU, FU, tU, aU) {
+       for (var gU = !aU || aU && !aU.Bx, pU = -1; pU <= 1; pU++)
+         for (var nU = -1; nU <= 1; nU++)
+           for (var NU = -1; NU <= 1; NU++)
+             if (0 !== (pU | nU | NU)) {
+               var dU = UU.ML.XL(uU + pU, FU + nU, tU + NU);
+               if (dU) {
+                 gU && (dU.kL = !0, dU.fL = !0, UU.XW.dJ.eL(dU)), aU && !aU.lx.get(pU, nU, NU) && (aU.sZ++, aU.lx.set(pU, nU, NU, dU));
+                 var AU = dU.lx.get(-pU, -nU, -NU);
+                 aU && !AU && (dU.sZ++, dU.lx.set(-pU, -nU, -NU, aU), 26 === dU.sZ && IU(UU, dU)), !aU && AU && (dU.sZ--, dU.lx.set(-pU, -nU, -NU, null))
+               }
+             }
```

#### 128. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5067-L5073` → after: `L3972-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3972-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3972-L3977) · [Before (L5067-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5067-L5073)

```diff
-       const yU = UU.map((UU => {
-         let {
-           meta: oU
-         } = UU;
-         return oU.pricePerItem
-       }));
-       return "min" === oU ? Math.min(...yU) : Math.max(...yU)
+       var FU = UU * UU,
+         tU = uU * uU;
+       return UU === uU ? (UU, uU, tU) => UU * UU + uU * uU + tU * tU <= FU : UU > uU ? (UU, tU, aU) => !(Math.abs(tU) > uU) && UU * UU + tU * tU + aU * aU <= FU : (UU, uU, aU) => {
+         var gU = UU * UU + aU * aU;
+         return !(gU > FU) && gU + uU * uU <= tU
+       }
```

#### 129. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5075-L5076` → after: `L3979-L4027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3979-L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L3979-L4027) · [Before (L5075-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5075-L5076)

```diff
-     var Qk = yU(8068);
-     const Ak = (0, qU.memo)((function(UU) {
+ 
+     function VU(UU, uU, FU, tU) {
+       var aU = 0,
+         gU = 0,
+         pU = 0,
+         nU = 0,
+         NU = [];
+       FU.forEach((uU => {
+         var FU = UU.ML.XL(uU[0], uU[1], uU[2]);
+         FU && (pU++, NU.push(FU.Ce), FU.jx && aU++, FU.Bx && gU++, 26 === FU.sZ && nU++)
+       }));
+       var dU = FU.length.toString().padEnd(8);
+       if (dU += ("exist: " + pU).padEnd(12), dU += ("full: " + aU).padEnd(12), dU += ("empty: " + gU).padEnd(12), dU += ("surr: " + nU).padEnd(12), tU) {
+         var AU = NU.reduce(((UU, uU) => UU + uU), 0),
+           oU = NU.reduce(((UU, uU) => Math.max(UU, uU)), 0),
+           WU = NU.reduce(((UU, uU) => Math.min(UU, uU)), 0);
+ ... (33 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5079-L5124` → after: `L4030-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4030-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4030-L4060) · [Before (L5079-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5079-L5124)

```diff
-         t: yU
-       } = (0, MU.J)(), qU = null === UU.seller, RU = UU.quantity * UU.pricePerItem;
-       return (0, hU.jsxs)("div", {
-         className: UU.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
-         children: [(0, hU.jsx)(dV, {
-           item: UU.item,
-           amount: UU.quantity,
-           size: UU.grid ? "big" : "normal",
-           tier: UU.tier
-         }), (0, hU.jsxs)("div", {
-           className: "SmpRowText",
-           children: [(0, hU.jsx)("b", {
-             children: (0, hU.jsx)(HV.c, {
-               text: null !== (oU = UU.title) && void 0 !== oU ? oU : `${UU.quantity}x ${UU.item}`
-             })
-           }), (0, hU.jsxs)("small", {
- ... (30 more removed lines; see GitHub link above)
+         isTouchScreen: uU,
+         clientEscMenuOptions: FU,
+         scriptedCameraFacing: gU,
+         crosshairShownOverride: LU,
+         crosshairGameView: bU
+       } = (0, nU.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), qU = (0, NU.i)("gunshotOrigin"), CU = (0, tU.useRef)(null), vU = (0, tU.useRef)(!1), [iU, GU] = (0, tU.useState)(eU);
+       (0, aU.d)("cameraZoomSet", GU), (0, tU.useEffect)((() => {
+         GU(eU())
+       }), []);
+       const PU = (0, pU.h)("heldItemAim"),
+         EU = PU.gun,
+         yU = (0, KU.h)(),
+         cU = (0, tU.useRef)(yU);
+       cU.current = yU;
+       const [zU, JU] = (0, tU.useState)(!1);
+       (0, tU.useEffect)((() => (0, AU.d)("crosshairAccuracy", sU)), []), (0, aU.d)("mouseState", (UU => {
+ ... (15 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5126` → after: `L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4062) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5126)

```diff
-       })
+       }) : null
```

#### 132. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5129-L5155` → after: `L4065-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4065-L4066) · [Before (L5129-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5129-L5155)

```diff
-     function Hk(UU) {
-       let {
-         view: oU,
-         onChange: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return (0, hU.jsx)(GD.d, {
-         className: "SmpChoice SmpViewToggle",
-         ariaLabel: qU("smpShop:layout"),
-         options: [{
-           value: "list",
-           label: (0, hU.jsx)(kU.c, {
-             name: "list"
-           }),
- ... (11 more removed lines; see GitHub link above)
+     function eU() {
+       return gU.gameBridge.lookup("cameraZoom", null)
```

#### 133. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5159-L5206` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4087) · [Before (L5159-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5159-L5206)

```diff
-       let {
-         entries: oU,
-         view: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), RU = Fk(), DU = "grid" === yU;
-       return (0, hU.jsxs)(hU.Fragment, {
-         children: [!DU && (0, hU.jsxs)("div", {
-           className: "SmpColumns",
-           "aria-hidden": "true",
-           children: [(0, hU.jsx)("span", {}), (0, hU.jsx)("span", {
-             children: qU("smpShop:columnItem")
-           }), (0, hU.jsx)("span", {
-             children: qU("smpShop:columnPriceEach")
-           }), (0, hU.jsx)("span", {
- ... (32 more removed lines; see GitHub link above)
+       iU = UU, bU[0].current || qU.current || CU.current ? PU(UU) : vU = UU
```

#### 134. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5212-L5427` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4091) · [Before (L5212-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5212-L5427)

```diff
-       var oU, yU, RU, DU, ZU, TU, PU, pU, mU, CU;
-       const {
-         t: wU
-       } = (0, MU.J)(), KU = Fk(), {
-         creator: FU,
-         mode: eU
-       } = UU, [lU, sU] = (0, qU.useState)(null !== (oU = null === FU || void 0 === FU ? void 0 : FU.meta.item) && void 0 !== oU ? oU : null), [rU, aU] = (0, qU.useState)(1), [JU, GU] = (0, qU.useState)(0), [YU, QU] = (0, qU.useState)(""), [AU, HU] = (0, qU.useState)(0), bU = (0,  … [truncated]
-       (0, qU.useEffect)((() => {
-         UU.searching || null === vU || vU === bU.current || (bU.current = vU, xU.current = !1, sU(vU), GU(0), aU("list" === eU ? Math.max(1, tU) : 1))
-       }), [vU, UU.searching]);
-       const gU = !!FU && !!lU && FU.meta.item === lU,
-         LU = gU ? FU.meta.owned : null !== (DU = null === (ZU = UU.inventory) || void 0 === ZU || null === (TU = ZU.find((UU => UU.item === lU))) || void 0 === TU ? void 0 : TU.quantity) && void 0 !== DU ? DU : 0,
-         IU = "list" === eU ? Math.max(1, LU) : 45954,
-         BU = null !== (PU = UU.prices[0]) && void 0 !== PU ? PU : null,
-         jU = UU.prices.length ? Math.round(UU.prices.reduce(((UU, oU) => UU + oU), 0) / UU.prices.length) : null,
-         SU = null === (pU = UU.inventory) || void 0 === pU || null === (mU = pU.find((UU => UU.item === lU))) || void 0 === mU ? void 0 : mU.sellPrice;
- ... (200 more removed lines; see GitHub link above)
+       return ((0, dU.i)(UU) - (0, dU.i)(0)) * window.innerHeight / 100
```

#### 135. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5430` → after: `L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4094) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5430)

```diff
-     function vk() {
+     function PU(UU) {
```

#### 136. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5432-L5532` → after: `L4096-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4096-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4096-L4100) · [Before (L5432-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5432-L5532)

```diff
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = Fk(), RU = null === (UU = yU.shopInfo[yU.categoryKey]) || void 0 === UU ? void 0 : UU.items, DU = Mk(RU, "search"), VU = Mk(RU, "creator"), kU = kk(RU, "enchantedCreator"), ZU = kk(RU, "listing"), TU = Mk(RU, "empty"), PU = rk(DU, ZU.length > 0 || null … [truncated]
-         searched: pU,
-         shown: mU,
-         loading: CU
-       } = PU, [wU, KU] = (0, qU.useState)(!1), [FU, eU] = function() {
-         const [UU, oU] = (0, Qk.d)("smpMarketView", "list");
-         return ["grid" === UU ? "grid" : "list", oU]
-       }(), lU = "grid" === FU, sU = (0, qU.useMemo)((() => ZU.filter((UU => {
-         let {
-           meta: oU
-         } = UU;
-         return null !== oU.seller && oU.item === pU
-       })).map((UU => {
-         let {
- ... (85 more removed lines; see GitHub link above)
+       if (null === (uU = CU.current) || void 0 === uU || uU.call(CU, GU(UU)), bU[0].current) {
+         const uU = `${(0,dU.i)(UU)}vh`;
+         bU[0].current.style.transform = `translateX(calc(0px - ${uU}))`, bU[1].current.style.transform = `translateX(calc(0px + ${uU}))`, bU[2].current.style.transform = `translateY(calc(0px - ${uU}))`, bU[3].current.style.transform = `translateY(calc(0px + ${uU}))`
+       }
+       qU.current && (qU.current.style.filter = `blur(${Math.round(UU/10)}px)`)
```

#### 137. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5537` → after: `L4105-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4105-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4105-L4106) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5537)

```diff
-         entries: oU
+         custom: uU,
+         touch: FU
```

#### 138. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5539-L5573` → after: `L4108-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4108-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4108-L4166) · [Before (L5539-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5539-L5573)

```diff
-       const {
-         t: yU
-       } = (0, MU.J)(), RU = Fk(), [DU, VU] = (0, qU.useState)({});
-       return (0, hU.jsx)("div", {
-         className: "SmpList",
-         children: oU.map((UU => {
-           var oU, qU, kU;
-           let {
-             key: MU,
-             item: ZU,
-             meta: TU
-           } = UU;
-           const PU = null !== (oU = DU[MU]) && void 0 !== oU ? oU : 1;
-           return (0, hU.jsxs)("div", {
-             className: "SmpRow",
-             children: [(0, hU.jsx)(dV, {
- ... (19 more removed lines; see GitHub link above)
+       const gU = (0, aU.h)("aimingOverlay", "none"),
+         pU = "1.2vh",
+         nU = "0.3vh";
+       (0, tU.useEffect)((() => {
+         vU && PU(vU)
+       }), []);
+       const NU = (0, tU.useRef)(null !== uU);
+       return (0, tU.useLayoutEffect)((() => {
+         var UU;
+         uU ? null === (UU = CU.current) || void 0 === UU || UU.call(CU, GU(iU)) : NU.current && PU(iU);
+         NU.current = null !== uU
+       }), [uU]), (0, xU.jsxs)(xU.Fragment, {
+         children: ["sniper" === gU && (0, xU.jsxs)("div", {
+           ref: qU,
+           className: "GunCrosshairOverlayWrapper",
+           children: [(0, xU.jsx)("div", {
+ ... (43 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5575-L5581` → after: `L4168-L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4168-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4168-L4175) · [Before (L5575-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5575-L5581)

```diff
-               max: 9999999,
-               step: Uk,
-               label: yU("smpShop:pricePerItem")
-             }), (0, hU.jsxs)(nU.q, {
-               loading: RU.isPending(MU),
-               onClick: () => {
-                 RU.act(MU, String(PU))
+               ref: bU[2]
+             }), (0, xU.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: nU,
+                 height: pU,
+                 top: "49.4vh",
+                 left: "calc(50vw - 0.15vh)"
```

#### 140. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5583-L5585` → after: `L4177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4177) · [Before (L5583-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5583-L5585)

```diff
-               children: [yU("smpShop:list"), " ", (0, hU.jsx)(uV, {
-                 amount: PU
-               })]
+               ref: bU[3]
```

#### 141. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5587-L5615` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4179) · [Before (L5587-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5587-L5615)

```diff
-           }, MU)
-         }))
-       })
-     }
-     const gk = (0, qU.memo)((function(UU) {
-       let {
-         itemKey: oU,
-         item: yU,
-         quantity: qU,
-         pricePerItem: RU,
-         tier: DU,
-         selected: kU,
-         onSelect: MU
-       } = UU;
-       return (0, hU.jsxs)("button", {
-         type: "button",
- ... (13 more removed lines; see GitHub link above)
+           })]
```

#### 142. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5618-L5638` → after: `L4182-L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4182-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4182-L4248) · [Before (L5618-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5618-L5638)

```diff
-     }));
- 
-     function Lk() {
-       var UU;
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = Fk(), RU = null === (UU = yU.shopInfo[yU.categoryKey]) || void 0 === UU ? void 0 : UU.items, DU = kk(RU, "sell"), kU = Mk(RU, "empty"), [ZU, nU] = (0, qU.useState)(null), [TU, PU] = (0, qU.useState)({}), pU = DU.find((UU => {
-         let {
-           key: oU
-         } = UU;
-         return oU === ZU
-       }));
-       return 0 === DU.length ? (0, hU.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, hU.jsx)(EV, {
-           title: kU ? (0, hU.jsx)(HV.c, {
- ... (5 more removed lines; see GitHub link above)
+     }
+   },
+   36691: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => LU,
+       f: () => xU
+     });
+     FU(36698);
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(55),
+       pU = FU(36682);
+ 
+     function nU(UU, uU) {
+       return Math.max(1, Math.round(UU * uU))
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5640-L5679` → after: `L4250-L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4250-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4250-L4274) · [Before (L5640-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5640-L5679)

```diff
-       }) : (0, hU.jsxs)("div", {
-         className: "SmpScreen SmpInstantSellTab",
-         children: [(0, hU.jsx)("div", {
-           className: "SmpInventoryGrid",
-           children: DU.map((UU => {
-             var oU, yU;
-             let {
-               key: qU,
-               item: RU,
-               meta: DU
-             } = UU;
-             return (0, hU.jsx)(gk, {
-               itemKey: qU,
-               item: DU.item,
-               quantity: DU.quantity,
-               pricePerItem: DU.pricePerItem,
- ... (24 more removed lines; see GitHub link above)
+       }
+       const KU = WU.map((UU => ({
+         ...UU,
+         x: UU.x - NU,
+         y: UU.y - NU,
+         w: UU.w + 2 * NU,
+         h: UU.h + 2 * NU
+       })));
+       let xU = null,
+         LU = null;
+       if (UU.circle) {
+         const uU = nU(UU.circleThickness, FU),
+           gU = function(UU, uU) {
+             return UU + (UU % 2 === uU ? 0 : 1)
+           }(dU(UU, FU), tU),
+           pU = (aU - gU) / 2;
+ ... (9 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5682-L5739` → after: `L4277-L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4277-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4277-L4278) · [Before (L5682-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5682-L5739)

```diff
-     function Ik(UU) {
-       var oU, yU, qU, RU;
-       let {
-         entry: DU,
-         choice: VU,
-         onChoose: kU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, MU.J)(), TU = Fk(), {
-         key: PU,
-         item: pU,
-         meta: mU
-       } = DU, CU = hk("dropdown" === (null === (oU = pU.userInput) || void 0 === oU ? void 0 : oU.type) ? pU.userInput.dropdownOptions : []), wU = null === VU ? 0 : -(0, aV.e)(pU, VU);
-       return (0, hU.jsxs)(hU.Fragment, {
-         children: [(0, hU.jsx)(dV, {
- ... (42 more removed lines; see GitHub link above)
+     function dU(UU, uU) {
+       return Math.round(UU.circleRadius * uU * 2 + nU(UU.circleThickness, uU))
```

#### 145. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5745-L5767` → after: `L4281-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4281-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4281-L4282) · [Before (L5745-L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5745-L5767)

```diff
-     function dk(UU) {
-       let {
-         count: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), qU = (0, KU.c)().userContext.getPlayerRanks().includes(uU.g.rank), RU = (0, jk.d)(), DU = qU ? Bk.l : Bk.f;
-       return (0, hU.jsxs)("h3", {
-         className: "SmpSectionTitle SmpListingsTitle",
-         children: [yU(oU > DU ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
-           count: oU,
-           limit: DU
-         }), !qU && RU && (0, hU.jsxs)("button", {
-           type: "button",
-           className: "SmpLink SmpHyperLimit",
-           onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       return Math.max(2 - uU, 2 * Math.round((UU - uU) / 2) + uU)
```

#### 146. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5770-L5866` → after: `L4285-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4285-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4285-L4299) · [Before (L5770-L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5770-L5866)

```diff
-     function uk() {
-       var UU;
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = Fk(), qU = null === (UU = yU.shopInfo[yU.categoryKey]) || void 0 === UU ? void 0 : UU.items, RU = kk(qU, "collect"), DU = kk(qU, "myListing"), VU = (UU, oU) => yU.isPending(UU) || !1 === oU.canBuy;
-       return (0, hU.jsxs)("div", {
-         className: "SmpScreen",
-         children: [(0, hU.jsx)("h3", {
-           className: "SmpSectionTitle",
-           children: oU("smpShop:readyToCollect")
-         }), RU.length > 0 ? (0, hU.jsx)("div", {
-           className: "SmpList",
-           children: RU.map((UU => {
-             var qU, RU;
-             let {
-               key: DU,
- ... (81 more removed lines; see GitHub link above)
+     function oU(UU, uU, FU) {
+       const tU = 2 * FU >= uU - 1;
+       return {
+         x: UU,
+         y: UU,
+         size: uU,
+         border: Math.min(FU, Math.floor(uU / 2)),
+         filled: tU
+       }
+     }
+     var WU = FU(1548);
+     const KU = 1.4;
+ 
+     function xU(UU, uU) {
+       return UU && uU ? `scale(${KU})` : "scale(1)"
```

#### 147. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5870-L5880` → after: `L4303-L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4303-L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4303-L4306) · [Before (L5870-L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5870-L5880)

```diff
-       let {
-         done: oU,
-         of: yU
-       } = UU;
-       return (0, hU.jsx)("span", {
-         className: "SmpProgress",
-         children: (0, hU.jsx)("i", {
-           style: {
-             width: `${Math.min(100,oU/Math.max(1,yU)*100)}%`
-           }
-         })
+       return "classic" === UU.settings.style ? (0, WU.jsx)(qU, {
+         ...UU
+       }) : (0, WU.jsx)(hU, {
+         ...UU
```

#### 148. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5887-L5889` → after: `L4327-L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4327-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4327-L4332) · [Before (L5887-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5887-L5889)

```diff
-         entry: RU,
-         choice: DU,
-         onChoose: VU
+         settings: uU,
+         touch: FU,
+         inPreview: tU,
+         inEditor: gU,
+         pressed: pU = !1,
+         pressRef: nU
```

#### 149. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5891-L5981` → after: `L4334-L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4334-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4334-L4338) · [Before (L5891-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5891-L5981)

```diff
-       const {
-         t: kU
-       } = (0, MU.J)(), ZU = Fk(), {
-         key: TU,
-         item: PU,
-         meta: pU
-       } = RU, mU = "dropdown" === (null === (oU = PU.userInput) || void 0 === oU ? void 0 : oU.type) ? PU.userInput.dropdownOptions : [], CU = !0 === pU.processing, wU = null !== pU.creator && (pU.owned > 0 || CU), KU = wU && pU.owned > 0 ? hk(mU) : [], FU = null === DU ? 0 : nul … [truncated]
-       return (0, hU.jsxs)("div", {
-         className: "SmpRow SmpOrderRow",
-         children: [(0, hU.jsx)(dV, {
-           item: pU.item
-         }), (0, hU.jsxs)("div", {
-           className: "SmpRowText",
-           children: [(0, hU.jsx)("b", {
-             children: (0, hU.jsx)(HV.c, {
-               text: PU.customTitle
- ... (75 more removed lines; see GitHub link above)
+       return (0, WU.jsx)("div", {
+         className: aU()("Crosshair", {
+           Touch: FU,
+           CrosshairInPreview: tU,
+           CrosshairInEditor: gU || tU
```

#### 150. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5983-L5984` → after: `L4340-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4340-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4340-L4343) · [Before (L5983-L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5983-L5984)

```diff
-         onBack: () => {
-           pU(!1)
+         ref: nU,
+         style: {
+           transform: xU(pU, uU.growOnClick),
+           ...bU(uU, FU)
```

#### 151. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5986-L6071` → after: `L4345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4345) · [Before (L5986-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L5986-L6071)

```diff
-         summary: kU.length > 0 && oU(1 === kU.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
-           count: kU.length,
-           price: jV(Yk(kU, "max"))
-         }),
-         list: TU.loading ? (0, hU.jsx)(XV, {}) : kU.length > 0 ? (0, hU.jsx)(ek.e, {
-           lazyLoadedClassName: "SmpList",
-           observerRoot: "SmpBody",
-           rootMargin: Zk,
-           observerUpdateDeps: [kU.length],
-           children: kU.map((UU => (0, hU.jsx)(Ek, {
-             entry: UU,
-             choice: Ck(UU.item, mU[UU.key]),
-             onChoose: oU => {
-               CU({
-                 ...mU,
-                 [UU.key]: oU
- ... (70 more removed lines; see GitHub link above)
+         children: "+"
```

#### 152. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6084-L6087` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4350) · [Before (L6084-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6084-L6087)

```diff
-       let yU = !1;
-       const qU = {};
-       for (const RU in UU) oU(RU, UU[RU]) ? qU[RU] = UU[RU] : yU = !0;
-       return yU ? qU : UU
+       return UU / uU + "px"
```

#### 153. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6090-L6281` → after: `L4353-L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4353-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4353-L4359) · [Before (L6090-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6090-L6281)

```diff
-     function oM(UU) {
-       var oU, yU, RU, DU;
-       const {
-         show: ZU,
-         shopInfo: nU,
-         selectedCategoryKey: TU
-       } = UU, {
-         t: PU
-       } = (0, MU.J)(), pU = null !== TU && void 0 !== TU ? TU : "", mU = Vk(nU, pU), CU = null === (oU = nU[pU]) || void 0 === oU ? void 0 : oU.items, wU = null !== mU, [KU, FU] = (0, qU.useState)({}), [eU, lU] = (0, qU.useState)([]), [sU, rU] = (0, qU.useState)(!1), [aU, OU] = ( … [truncated]
-         items: CU,
-         pending: KU,
-         shopInfo: nU,
-         active: wU,
-         show: ZU,
-         canAfford: UU.canAfford,
-         buy: UU.buy
- ... (176 more removed lines; see GitHub link above)
+     function vU(UU, uU, FU, tU) {
+       return {
+         ...GU(UU, uU, FU),
+         width: CU(UU.w, FU),
+         height: CU(UU.h, FU),
+         background: tU
+       }
```

#### 154. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6287-L6294` → after: `L4362-L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4362-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4362-L4370) · [Before (L6287-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6287-L6294)

```diff
-     function DM(UU) {
-       const oU = [];
-       for (const yU in UU) {
-         const qU = UU[yU].loadout;
-         qU && oU.push({
-           categoryKey: yU,
-           config: qU
-         })
+     function iU(UU, uU, FU) {
+       return {
+         left: CU(UU.x, uU),
+         top: CU(UU.y, uU),
+         width: CU(UU.size, uU),
+         height: CU(UU.size, uU),
+         borderWidth: CU(UU.border, uU),
+         borderColor: FU,
+         background: UU.filled ? FU : void 0
```

#### 155. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6299-L6300` → after: `L4380-L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4380-L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4380-L4385) · [Before (L6299-L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6299-L6300)

```diff
-     function VM(UU) {
-       return "gun" === UU.slot ? 0 : UU.tier
+     function GU(UU, uU, FU) {
+       const [tU, aU] = UU.arm ? sU[UU.arm] : [0, 0], gU = Math.round(uU * FU);
+       return {
+         left: CU(UU.x + tU * gU, FU),
+         top: CU(UU.y + aU * gU, FU)
+       }
```

#### 156. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6304-L6306` → after: `L4389-L4393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4389-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4389-L4393) · [Before (L6304-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6304-L6306)

```diff
-       const oU = [];
-       for (const yU of (0, IV.p)(UU)) UU[yU].loadout ? oU.includes(RM) || oU.push(RM) : oU.push(yU);
-       return oU
+       return UU.arm ? {
+         "data-arm": UU.arm,
+         "data-x": UU.x,
+         "data-y": UU.y
+       } : {}
```

#### 157. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6309-L6316` → after: `L4396-L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4396-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4396-L4504) · [Before (L6309-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6309-L6316)

```diff
-     function MM(UU, oU) {
-       const yU = [];
-       for (const qU in UU) {
-         const RU = UU[qU].loadout;
-         (null === RU || void 0 === RU ? void 0 : RU.kind) === oU && yU.push({
-           key: qU,
-           item: UU[qU],
-           meta: RU
+     function hU(UU) {
+       let {
+         settings: uU,
+         inPreview: FU,
+         inEditor: tU,
+         pressed: nU = !1,
+         spread: dU,
+         spreadRef: AU
+       } = UU;
+       const oU = (0, gU.useRef)(null),
+         {
+           box: xU,
+           dpr: LU
+         } = function(UU) {
+           const [uU, FU] = (0, gU.useState)({
+             box: {
+ ... (93 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6318-L6322` → after: `L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4506) · [Before (L6318-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6318-L6322)

```diff
-       }
-       return yU.sort(((UU, oU) => {
-         const yU = nM(UU.meta) - nM(oU.meta);
-         return 0 !== yU ? yU : UU.meta.free !== oU.meta.free ? UU.meta.free ? -1 : 1 : UU.key.localeCompare(oU.key)
-       }))
+       })
```

#### 159. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6324` → after: `L4508-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4508-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4508-L4522) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6324)

```diff
-     const ZM = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];
+   },
+   36700: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU,
+       e: () => eU,
+       h: () => LU
+     });
+     var tU = FU(36682);
+     const aU = "XH1-",
+       gU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
+       pU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
+       nU = ["color", "outlineColor"],
+       NU = 1 + 3 * nU.length + pU.length + 1,
+       dU = Math.ceil(8 * NU / Math.log2(62)),
+       AU = aU.length + dU;
```

#### 160. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6327` → after: `L4525-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4525-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4525-L4527) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6327)

```diff
-       return "gun" === UU.kind ? ZM.indexOf(UU.gunClass) : 0
+       let uU = 90;
+       for (const FU of UU) uU = 31 * uU + FU & 255;
+       return uU
```

#### 161. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6329` → after: `L4529-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4529-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4529-L4530) · [Before (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6329)

```diff
-     const TM = ["damage", "fireRate", "accuracy"];
+     const WU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
+       KU = BigInt(WU.length);
```

#### 162. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6332-L6343` → after: `L4533-L4537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4533-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4533-L4537) · [Before (L6332-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6332-L6343)

```diff
-       var yU, qU, RU;
-       const DU = qM.b[UU];
-       if (!DU) return null;
-       const VU = {
-         ...DU,
-         ...oU
-       };
-       return {
-         damage: VU.damage * (null !== (yU = VU.shotPelletCount) && void 0 !== yU ? yU : 1),
-         fireRate: PM(VU.fireRate, null !== (qU = VU.burstCount) && void 0 !== qU ? qU : 1, null !== (RU = VU.burstDelay) && void 0 !== RU ? RU : 0),
-         accuracy: -(VU.altInaccuracyStanding + VU.altInaccuracyFromShot),
-         clipSize: VU.clipSize
+       let FU = 0n;
+       for (const aU of UU) {
+         const UU = WU.indexOf(aU);
+         if (UU < 0) return null;
+         FU = FU * KU + BigInt(UU)
```

#### 163. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6347-L6354` → after: `L4545-L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4545-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4545-L4568) · [Before (L6347-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6347-L6354)

```diff
-     function PM(UU, oU, yU) {
-       return 6e4 * oU / (6e4 / UU + (oU - 1) * yU)
-     }
- 
-     function pM(UU, oU, yU, qU) {
-       if ("accuracy" !== UU) return yU <= 0 ? 1 : oU / yU;
-       const RU = Math.sqrt(-qU) - Math.sqrt(-yU);
-       return RU <= 0 ? 1 : 1 - (Math.sqrt(-oU) - Math.sqrt(-yU)) / RU * .94
+     function LU(UU) {
+       let uU = "shapes" === UU.style ? 1 : 0;
+       gU.forEach(((FU, tU) => {
+         UU[FU] && (uU |= 1 << tU + 1)
+       }));
+       const FU = [uU];
+       for (const aU of nU) {
+         const uU = (0, tU.e)(aU, UU[aU]);
+         FU.push(uU >> 16 & 255, uU >> 8 & 255, 255 & uU)
+       }
+       for (const aU of pU) {
+         const {
+           min: uU,
+           step: gU
+         } = tU.b[aU];
+         FU.push(Math.round(((0, tU.e)(aU, UU[aU]) - uU) / gU))
+ ... (8 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6358-L6367` → after: `L4572-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4572-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4572-L4576) · [Before (L6358-L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6358-L6367)

```diff
-       let {
-         iconName: oU
-       } = UU;
-       return sU.gameBridge.lookup("isItemName", oU) ? (0, hU.jsx)(GV.d, {
-         itemName: oU,
-         amount: 1
-       }) : (0, hU.jsx)(kU.c, {
-         name: oU,
-         className: "2x"
-       })
+       for (const uU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${dU}})`, "gi"))) {
+         const UU = bU(xU(uU[1], NU));
+         if (UU) return UU
+       }
+       return null
```

#### 165. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6371-L6385` → after: `L4580-L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4580-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4580-L4598) · [Before (L6371-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6371-L6385)

```diff
-       let {
-         currency: oU,
-         className: yU,
-         iconRef: qU
-       } = UU;
-       return (0, hU.jsx)("span", {
-         ref: qU,
-         className: yU,
-         style: {
-           color: oU.iconColour
-         },
-         children: (0, hU.jsx)(mM, {
-           iconName: oU.icon
-         })
-       })
+       if (!UU || UU.length !== NU || oU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
+       const uU = UU[0],
+         FU = {
+           ...tU.d,
+           style: 1 & uU ? "shapes" : "classic"
+         };
+       gU.forEach(((UU, tU) => {
+         FU[UU] = 0 !== (uU & 1 << tU + 1)
+       }));
+       let aU = 1;
+       for (const tU of nU) FU[tU] = UU[aU] << 16 | UU[aU + 1] << 8 | UU[aU + 2], aU += 3;
+       for (const gU of pU) {
+         const {
+           min: uU,
+           step: pU
+         } = tU.b[gU];
+ ... (3 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6388-L6511` → after: `L4613-L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4613-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4613-L4688) · [Before (L6388-L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6388-L6511)

```diff
-       assaultRifle: "loadoutShop:classAssaultRifle",
-       battleRifle: "loadoutShop:classBattleRifle",
-       smg: "loadoutShop:classSmg",
-       shotgun: "loadoutShop:classShotgun",
-       marksman: "loadoutShop:classMarksman",
-       sniper: "loadoutShop:classSniper",
-       machineGun: "loadoutShop:classMachineGun",
-       pistol: "loadoutShop:classPistol",
-       machinePistol: "loadoutShop:classMachinePistol"
-     };
- 
-     function KM(UU) {
-       let {
-         entry: oU,
-         stats: yU,
-         bars: qU,
- ... (108 more removed lines; see GitHub link above)
+         opacity: {
+           min: 5,
+           max: 100,
+           step: 1
+         },
+         outline: {
+           min: 0,
+           max: 4,
+           step: .1
+         },
+         size: {
+           min: 25,
+           max: 400,
+           step: 5
+         },
+         lineLength: {
+ ... (60 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6513-L6519` → after: `L4690-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4690-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4690-L4691) · [Before (L6513-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6513-L6519)

```diff
-     function eM(UU) {
-       let {
-         entry: oU,
-         buy: yU,
-         canAfford: qU,
-         currency: RU
-       } = UU;
+     function gU(UU, uU) {
+       var FU;
```

#### 168. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6521-L6561` → after: `L4693-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4693-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4693-L4700) · [Before (L6521-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6521-L6561)

```diff
-         t: DU
-       } = (0, MU.J)(), {
-         meta: ZU,
-         item: TU
-       } = oU, PU = () => {
-         yU(oU.key, TU)
-       };
-       return (0, hU.jsxs)("div", {
-         className: "LoadoutCardFoot",
-         children: [ZU.equipped && (0, hU.jsxs)("span", {
-           className: "LoadoutCardState LoadoutCardStateEquipped",
-           children: [(0, hU.jsx)(kU.c, {
-             name: "check"
-           }), DU("loadoutShop:equipped")]
-         }), ZU.unlocked && !ZU.equipped && (0, hU.jsxs)(hU.Fragment, {
-           children: [(0, hU.jsx)("span", {
- ... (25 more removed lines; see GitHub link above)
+         min: gU,
+         max: pU,
+         step: nU
+       } = tU[UU];
+       if (!Number.isFinite(uU)) return aU[UU];
+       const NU = (null !== (FU = String(nU).split(".")[1]) && void 0 !== FU ? FU : "").length,
+         dU = Number((Math.round(uU / nU) * nU).toFixed(NU));
+       return Math.min(pU, Math.max(gU, dU))
```

#### 169. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6564-L6643` → after: `L4703-L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4703-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4703-L4708) · [Before (L6564-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6564-L6643)

```diff
-     function lM(UU) {
-       let {
-         shopInfo: oU,
-         selectedCategoryKey: yU,
-         selectCategory: RU,
-         buy: DU,
-         canAfford: VU,
-         currencyAmounts: kU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, MU.J)(), nU = DM(oU), {
-         loadout: TU,
-         items: PU
-       } = oU[yU], pU = UU => VU(UU, (0, aV.e)(UU, null)), mU = {
-         buy: (UU, oU) => {
- ... (64 more removed lines; see GitHub link above)
+     function pU(UU, uU, FU) {
+       const tU = "number" === typeof FU ? gU(uU, FU) : FU;
+       return {
+         ...UU,
+         [uU]: tU
+       }
```

#### 170. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6647` → after: `L4712-L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4712-L4713) · [Before (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6647)

```diff
-       return oU.currency ? null === UU || void 0 === UU ? void 0 : UU[oU.currency] : void 0
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       return Object.keys(aU).every((tU => FU.includes(tU) || UU[tU] === uU[tU]))
```

#### 171. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6651-L6675` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4717) · [Before (L6651-L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6651-L6675)

```diff
-       let {
-         points: oU,
-         reached: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: VU()("LoadoutStep", {
-           LoadoutStepReached: yU
-         }),
-         title: qU("loadoutShop:pointsTooltip", {
-           points: oU
-         }),
-         children: [(0, hU.jsx)(kU.c, {
-           name: "arrow-right",
- ... (9 more removed lines; see GitHub link above)
+       return nU(UU, aU)
```

#### 172. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6679-L6721` → after: `L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4721) · [Before (L6679-L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6679-L6721)

```diff
-       let {
-         slot: oU,
-         items: yU,
-         selected: qU,
-         onClick: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), {
-         config: ZU
-       } = oU, nU = "gun" === ZU.slot ? OM(MM(yU, "gun")) : OM(MM(yU, "perk")), TU = "gun" === ZU.slot ? DU("loadoutShop:gun") : DU("loadoutShop:tier", {
-         tier: ZU.tier
-       });
-       return (0, hU.jsxs)("button", {
-         type: "button",
-         className: VU()("LoadoutSlot", {
- ... (27 more removed lines; see GitHub link above)
+       return `#${UU.toString(16).padStart(6,"0")}`
```

#### 173. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6725-L6726` → after: `L4725-L4726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4725-L4726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4725-L4726) · [Before (L6725-L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6725-L6726)

```diff
-       var oU;
-       return null !== (oU = UU.find((UU => UU.meta.equipped))) && void 0 !== oU ? oU : null
+       const uU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
+       return uU ? parseInt(uU[1], 16) : null
```

#### 174. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6729-L6745` → after: `L4742-L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4742-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4742-L4746) · [Before (L6729-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6729-L6745)

```diff
-     function JM(UU) {
-       let {
-         items: oU,
-         buy: yU,
-         affordable: qU,
-         currencyAmounts: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), VU = MM(oU, "gun"), kU = OM(VU), ZU = {};
-       for (const {
-           meta: MU
-         }
-         of VU) {
-         const UU = yM.d.get(`${MU.gun}GunStats`),
-           oU = hM(MU.gun, UU);
- ... (1 more removed lines; see GitHub link above)
+     function AU() {
+       if (null === NU) {
+         var UU;
+         const uU = aU.g.getItem(nU);
+         NU = null !== (UU = "string" === typeof uU ? (0, gU.e)(uU) : null) && void 0 !== UU ? UU : pU.d
```

#### 175. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6747-L6784` → after: `L4748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4748) · [Before (L6747-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6747-L6784)

```diff
-       const nU = function(UU) {
-           const oU = {},
-             yU = {};
-           for (const RU of TM) {
-             oU[RU] = -1 / 0, yU[RU] = 1 / 0;
-             for (const qU in UU) oU[RU] = Math.max(oU[RU], UU[qU][RU]), yU[RU] = Math.min(yU[RU], UU[qU][RU])
-           }
-           const qU = {};
-           for (const RU in UU) {
-             qU[RU] = {};
-             for (const DU of TM) qU[RU][DU] = Math.max(.06, pM(DU, UU[RU][DU], oU[DU], yU[DU]))
-           }
-           return qU
-         }(ZU),
-         TU = kU ? ZU[kU.meta.gun] : void 0,
-         [PU, pU] = DU("loadoutShop:comparing", {
- ... (22 more removed lines; see GitHub link above)
+       return NU
```

#### 176. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6794-L6854` → after: `L4752-L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4752-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4752-L4753) · [Before (L6794-L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6794-L6854)

```diff
-       let {
-         scrollerRef: oU
-       } = UU;
-       const yU = (0, qU.useRef)(null),
-         RU = (0, qU.useRef)(null);
-       (0, qU.useEffect)((() => {
-         const UU = oU.current,
-           qU = yU.current,
-           DU = RU.current;
-         if (!UU || !qU || !DU) return;
-         const VU = () => {
-           const oU = UU.clientHeight / Math.max(1, UU.scrollHeight);
-           qU.classList.toggle("BedwarsShopScrollbarIdle", UU.scrollHeight - UU.clientHeight <= 1);
-           const yU = Math.max(28, Math.round(qU.clientHeight * Math.min(1, oU))),
-             RU = Math.max(1, UU.scrollHeight - UU.clientHeight);
-           DU.style.height = `${yU}px`, DU.style.transform = `translateY(${Math.round((qU.clientHeight-yU)*UU.scrollTop/RU)}px)`
- ... (45 more removed lines; see GitHub link above)
+       NU = UU, (0, pU.g)(UU) ? aU.g.removeItem(nU) : aU.g.setItem(nU, (0, gU.h)(UU));
+       for (const uU of dU) uU()
```

#### 177. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6858-L6890` → after: `L4756-L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4756-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4756-L4766) · [Before (L6858-L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6858-L6890)

```diff
-     function xM(UU) {
-       let {
-         item: oU,
-         state: yU,
-         currency: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)();
-       if ("done" === yU || "lost" === yU) {
-         var DU;
-         const UU = null === (DU = oU.bedwars) || void 0 === DU ? void 0 : DU.tiers,
-           qU = void 0 !== UU && UU.owned >= UU.total;
-         return (0, hU.jsxs)("span", {
-           className: "BedwarsTilePrice",
-           children: [(0, hU.jsx)(kU.c, {
- ... (17 more removed lines; see GitHub link above)
+     function WU() {
+       const [UU, uU] = (0, tU.useState)(AU);
+       return (0, tU.useEffect)((() => {
+         const UU = () => {
+           uU(AU())
+         };
+         return UU(), FU = UU, dU.add(FU), () => {
+           dU.delete(FU)
+         };
+         var FU
+       }), []), UU
```

#### 178. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6894-L7008` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4789) · [Before (L6894-L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L6894-L7008)

```diff
-       var oU, yU, RU, DU, kU;
-       let {
-         itemKey: MU,
-         item: ZU,
-         state: nU,
-         currency: TU,
-         waiting: PU,
-         actions: pU
-       } = UU;
-       const mU = (0, qU.useRef)(null),
-         CU = (0, qU.useRef)({
-           itemKey: MU,
-           state: nU,
-           actions: pU
-         });
-       CU.current = {
- ... (99 more removed lines; see GitHub link above)
+       return UU * (1 - nU) / (1 - nU * UU)
```

#### 179. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7010-L7012` → after: `L4791-L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4791-L4792) · [Before (L7010-L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7010-L7012)

```diff
-     var zM = yU(36495),
-       vM = yU(36478),
-       tM = yU(36487);
+     const AU = .08,
+       oU = 4;
```

#### 180. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7014-L7031` → after: `L4794-L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4794-L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4794-L4809) · [Before (L7014-L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7014-L7031)

```diff
-     function gM(UU) {
-       let {
-         currencyAmounts: oU,
-         fx: yU,
-         onFxEnd: qU
-       } = UU;
-       return (0, hU.jsx)("div", {
-         className: "BedwarsShopWallet",
-         children: oU && LM(Object.keys(oU)).map((UU => {
-           const RU = oU[UU];
-           return RU.hidden ? null : (0, hU.jsx)(IM, {
-             currency: UU,
-             info: RU,
-             fx: yU.filter((oU => oU.currency === UU)),
-             onFxEnd: qU
-           }, UU)
- ... (2 more removed lines; see GitHub link above)
+     function WU() {
+       const UU = aU,
+         uU = gU,
+         FU = UU - uU / 2,
+         tU = (2 * UU - 2 * uU) / (2 * oU - 1),
+         pU = [];
+       for (const aU of [-FU, FU])
+         for (const gU of [-FU, FU])
+           for (let FU = 0; FU < oU; FU++) {
+             const nU = -UU + uU + tU * (2 * FU + .5);
+             pU.push([tU, uU, uU, nU, aU, gU]), pU.push([uU, tU, uU, aU, nU, gU]), pU.push([uU, uU, tU, aU, gU, nU])
+           }
+       for (const aU of [-FU, FU])
+         for (const UU of [-FU, FU])
+           for (const tU of [-FU, FU]) pU.push([uU, uU, uU, aU, UU, tU]);
+       return pU
```

#### 181. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7034-L7039` → after: `L4823-L4824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4823-L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4823-L4824) · [Before (L7034-L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7034-L7039)

```diff
-     function LM(UU) {
-       const oU = UU => {
-         const oU = tM.e.indexOf(UU);
-         return -1 === oU ? tM.e.length : oU
-       };
-       return [...UU].sort(((UU, yU) => oU(UU) - oU(yU)))
+     function dU() {
+       return "visible" === document.visibilityState && "inGame" === tU.d.get("gameState") && (0, gU.C)()
```

#### 182. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7042-L7068` → after: `L4827-L4842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4827-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4827-L4842) · [Before (L7042-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7042-L7068)

```diff
-     function IM(UU) {
-       var oU;
-       let {
-         currency: yU,
-         info: RU,
-         fx: DU,
-         onFxEnd: kU
-       } = UU;
-       const MU = (0, qU.useRef)(null),
-         ZU = (0, qU.useRef)(null);
-       (0, vM.h)(yU, ZU);
-       const nU = (0, vM.i)(yU, RU.amount),
-         TU = null === (oU = DU.findLast((UU => null === UU.amount))) || void 0 === oU ? void 0 : oU.id;
-       return (0, qU.useEffect)((() => {
-         var UU;
-         void 0 !== TU && (null === (UU = MU.current) || void 0 === UU || UU.animate([{
- ... (11 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       (0, pU.s)() || function(UU, uU, FU) {
+         let tU = 0;
+         const aU = setInterval((() => {
+           uU() && (tU += NU, tU >= UU && (clearInterval(aU), FU()))
+         }), NU)
+       }(nU, dU, (() => {
+         uU().then((() => {
+           UU(`saved for the player after ${nU/1e3} s of play`), (0, pU.E)(), aU.h.ao("chat", {
+             content: [{
+               str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
+               style: {
+                 color: "#ffd84a"
+               }
+             }]
+           })
```

#### 183. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7070-L7089` → after: `L4844-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4844-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4844-L4849) · [Before (L7070-L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7070-L7089)

```diff
-       }), [TU]), (0, hU.jsxs)("span", {
-         ref: MU,
-         className: VU()("BedwarsShopChip", {
-           BedwarsShopChipEmpty: 0 === nU
-         }),
-         title: yU,
-         children: [(0, hU.jsx)(CM, {
-           currency: RU,
-           className: "BedwarsShopChipIcon",
-           iconRef: ZU
-         }), (0, hU.jsx)("b", {
-           children: (0, zM.c)(nU, 4)
-         }), DU.map((UU => (0, hU.jsx)("i", {
-           className: null === UU.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
-           onAnimationEnd: () => {
-             kU(UU.id)
- ... (4 more removed lines; see GitHub link above)
+       }))
+     }
+   },
+   36568: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(uU * UU.length))]
```

#### 184. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7093-L7161` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4853) · [Before (L7093-L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7093-L7161)

```diff
-       let {
-         entry: oU,
-         actions: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), {
-         stat: RU,
-         itemKey: DU,
-         prices: ZU,
-         owned: nU,
-         item: TU,
-         state: PU,
-         currency: pU
-       } = oU;
-       return (0, hU.jsxs)("div", {
- ... (53 more removed lines; see GitHub link above)
+       return UU.toFixed(1)
```

#### 185. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7163-L7177` → after: `L4855-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4855-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4855-L4872) · [Before (L7163-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7163-L7177)

```diff
-     const jM = {
-         quickBuy: "thumbs-up",
-         blocks: "cubes",
-         combat: "sword",
-         utility: "gear",
-         upgrades: "arrow-up",
-         lucky: "clover",
-         luckyUpgrades: "angles-up"
-       },
-       SM = new Map([
-         [GM.e, "shield-halved"],
-         [GM.i, "gavel"],
-         [GM.l, "hammer"]
-       ]),
-       dM = ["upgrades", "luckyUpgrades"];
+     FU.d(uU, {
+       d: () => aU,
+       h: () => tU
+     })
+   },
+   41275: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => dU,
+       i: () => AU,
+       m: () => vU,
+       n: () => CU,
+       r: () => qU
+     });
+     var tU = FU(6263),
+       aU = FU(36568),
+       gU = FU(4437);
+ ... (2 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7180-L7440` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4875) · [Before (L7180-L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7180-L7440)

```diff
-       var oU, yU, RU;
-       const {
-         shopInfo: DU,
-         selectedCategoryKey: nU,
-         selectCategory: PU,
-         canAfford: pU,
-         currencyAmounts: mU,
-         awaitingPurchase: CU,
-         message: wU,
-         renderCategoryRows: KU,
-         manageLobby: FU
-       } = UU, {
-         t: eU
-       } = (0, MU.J)(), {
-         isTouchScreen: lU
-       } = (0, YU.q)(["isTouchScreen"]), sU = !0 === (null === (oU = (0, AM.g)()) || void 0 === oU ? void 0 : oU.goldDot), rU = (0, qU.useContext)(YM), aU = (0, fy.k)(TU.d) ? QM.b : QM.d, OU = (0, QM.r)(DU, aU), JU = OU > aU.maxRows, GU = (0, qU.useRef)(null), QU = (0, qU.useRef)( … [truncated]
- ... (245 more removed lines; see GitHub link above)
+       return [...UU].sort(((UU, uU) => UU - uU))
```

#### 187. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7443-L7475` → after: `L4879-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4879-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4879-L4880) · [Before (L7443-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7443-L7475)

```diff
-     function XM(UU) {
-       let {
-         currency: oU,
-         info: yU,
-         smaller: RU,
-         show: DU
-       } = UU;
-       const kU = (0, qU.useRef)(null);
-       (0, vM.h)(oU, kU, DU);
-       const MU = (0, vM.i)(oU, yU.amount);
-       return (0, hU.jsxs)("div", {
-         className: VU()("ShopCurrencyDiv", {
-           SmallText: RU
-         }),
-         children: [(0, hU.jsxs)("div", {
-           className: "ShopCurrencyDetails",
- ... (17 more removed lines; see GitHub link above)
+     function AU(UU, uU, FU) {
+       return `${UU},${uU},${FU}`
```

#### 188. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7478-L7479` → after: `L4883-L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4883-L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4883-L4884) · [Before (L7478-L7479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7478-L7479)

```diff
-       constructor(UU) {
-         this.info = UU
+       constructor() {
+         this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrip … [truncated]
```

#### 189. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7481-L7495` → after: `L4886-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4886-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4886-L4908) · [Before (L7481-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7481-L7495)

```diff
-       static fromShopInfo(UU) {
-         const oU = {};
-         for (const yU in UU) {
-           const qU = !0 === UU[yU].redDot && !0 !== UU[yU].forceRemoveRedDot;
-           oU[yU] = {
-             redDot: qU,
-             items: {}
-           };
-           for (const RU in UU[yU].items) {
-             const qU = UU[yU].items[RU],
-               DU = !0 === qU.redDot && !0 !== qU.forceRemoveRedDot;
-             oU[yU].items[RU] = {
-               redDot: DU
-             }
-           }
+       edit(UU, uU) {
+         var FU;
+         const tU = null !== (FU = this.pending.get(UU)) && void 0 !== FU ? FU : [];
+         tU.push({
+           editAt: uU,
+           meshJobId: 0
+         }), this.pending.set(UU, tU)
+       }
+       frame(UU) {
+         this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, UU - this.lastFrameAt)), this.lastFrameAt = UU, this.frames++, UU - this.windowStart >= 1e3 && this.summarise(UU)
+       }
+       sent(UU, uU, FU, tU, aU, gU, pU) {
+         this.jobs.set(uU, {
+           sentAt: pU,
+           receivedAt: 0,
+           ahead: FU,
+ ... (7 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7499-L7502` → after: `L4911-L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4911-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4911-L4984) · [Before (L7499-L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7499-L7502)

```diff
-       anyCategoryHasRedDots() {
-         for (const UU in this.info)
-           if (this.categoryHasRedDot(UU)) return !0;
-         return !1
+       received(UU, uU, FU) {
+         const tU = this.jobs.get(UU);
+         void 0 !== tU && (this.roundTrips.push(FU - tU.sentAt), tU.receivedAt = FU, tU.jobMs = uU)
+       }
+       failed(UU) {
+         this.jobs.delete(UU)
+       }
+       reassign(UU, uU, FU) {
+         this.jobs.delete(uU);
+         for (const aU of null !== (tU = this.pending.get(UU)) && void 0 !== tU ? tU : []) {
+           var tU;
+           aU.meshJobId === uU && (aU.meshJobId = FU)
+         }
+       }
+       applied(UU, uU, FU) {
+         const tU = this.jobs.get(uU);
+ ... (58 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7504-L7505` → after: `L4986-L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4986-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4986-L4988) · [Before (L7504-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7504-L7505)

```diff
-       doesCategoryExist(UU) {
-         return !(0, Ey.P)(this.info[UU])
+       dump() {
+         const UU = this.edits.map((UU => nU.map((uU => Math.round(10 * UU[uU]) / 10)).join(",")));
+         return [this.stats(), nU.join(","), ...UU].join("\n")
```

#### 192. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7507-L7508` → after: `L4990-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4990-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4990-L4993) · [Before (L7507-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7507-L7508)

```diff
-       categoryHasRedDot(UU) {
-         return !0 === this.info[UU].redDot
+     }
+     class WU {
+       constructor(UU, uU) {
+         this.log = UU, this.XW = uU
```

#### 193. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7510-L7511` → after: `L4995-L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4995-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4995-L4997) · [Before (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7510-L7511)

```diff
-       updateCategoryRedDot(UU, oU) {
-         this.info[UU].redDot = oU
+       edit(UU, uU, FU) {
+         const [tU, aU, gU] = this.XW.fo.RgU(UU, uU, FU), pU = this.XW.fo.ML.XL(tU, aU, gU);
+         pU && pU.kL && this.log.edit(AU(tU, aU, gU), performance.now())
```

#### 194. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7513-L7514` → after: `L4999-L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4999-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L4999-L5000) · [Before (L7513-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7513-L7514)

```diff
-       doesItemExist(UU, oU) {
-         return this.doesCategoryExist(UU) && !(0, Ey.P)(this.info[UU].items[oU])
+       sent(UU, uU, FU, tU, aU) {
+         this.log.sent(AU(UU.i, UU.j, UU.k), uU, FU, tU, aU, dU, performance.now())
```

#### 195. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7516-L7517` → after: `L5002-L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5002-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5002-L5003) · [Before (L7516-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7516-L7517)

```diff
-       itemHasRedDot(UU, oU) {
-         return !0 === this.info[UU].items[oU].redDot
+       received(UU) {
+         this.log.received(UU.meshJobId, UU.jobMs, performance.now())
```

#### 196. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7519-L7520` → after: `L5005-L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5005-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5005-L5006) · [Before (L7519-L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7519-L7520)

```diff
-       updateItemRedDot(UU, oU, yU) {
-         this.info[UU].items[oU].redDot = yU
+       failed(UU) {
+         this.log.failed(UU)
```

#### 197. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7522-L7523` → after: `L5008-L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5008-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5008-L5009) · [Before (L7522-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7522-L7523)

```diff
-       shallowCopy() {
-         return new EM(this.info)
+       applied(UU, uU) {
+         this.log.applied(AU(UU.i, UU.j, UU.k), uU, performance.now())
```

#### 198. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7527-L7528` → after: `L5017-L5020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5017-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5017-L5020) · [Before (L7527-L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7527-L7528)

```diff
-     function WM(UU, oU) {
-       return `${UU}\x1f${oU}`
+     function bU() {
+       return new Promise((UU => {
+         null !== KU && KU.reported >= pU ? UU() : xU = UU
+       }))
```

#### 199. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7531-L7543` → after: `L5023-L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5023-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5023-L5029) · [Before (L7531-L7543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7531-L7543)

```diff
-     function cM(UU, oU, yU) {
-       const qU = EM.fromShopInfo(UU);
-       for (const kU in UU) {
-         var RU;
-         if (yU.doesCategoryExist(kU)) {
-           (null === (RU = oU[kU]) || void 0 === RU ? void 0 : RU.redDot) === UU[kU].redDot && qU.updateCategoryRedDot(kU, yU.categoryHasRedDot(kU));
-           for (const RU in UU[kU].items) {
-             var DU, VU;
-             yU.doesItemExist(kU, RU) && ((null === (DU = oU[kU]) || void 0 === DU || null === (VU = DU.items[RU]) || void 0 === VU ? void 0 : VU.redDot) === UU[kU].items[RU].redDot && qU.updateItemRedDot(kU, RU, yU.itemHasRedDot(kU, RU)))
-           }
-         }
-       }
-       return qU
+     function qU() {
+       const UU = new oU;
+       return KU = UU, (0, gU.k)("remesh", (() => UU.dump())), (0, gU.c)("remeshStats", (() => {
+         console.log(UU.stats())
+       })), LU || (LU = !0, (0, tU.b)((UU => {
+         (0, gU.l)("remesh", UU)
+       }), bU)), UU
```

#### 200. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7546-L7552` → after: `L5032-L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5032-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5032-L5036) · [Before (L7546-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7546-L7552)

```diff
-     function iM(UU, oU, yU, qU, RU) {
-       if (null !== oU && !qU) return oU;
-       if (null === yU || !UU[yU] || RU && !qU) {
-         const oU = (0, QM.m)(UU);
-         return oU.length > 0 ? oU[0] : null
-       }
-       return yU
+     function CU(UU) {
+       const uU = qU();
+       eU = new WU(uU, UU), UU.dJ.meshProbe = eU, UU.on("beforeRender", (() => {
+         uU.frame(performance.now())
+       }))
```

#### 201. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7556-L7583` → after: `L5040-L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5040-L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5040-L5182) · [Before (L7556-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7556-L7583)

```diff
-       if ((0, Ey.P)(UU) || 0 === Object.keys(UU).length) return {
-         shopInfo: {},
-         redDotInfo: EM.fromShopInfo({}),
-         selectedCategoryKey: null
-       };
-       const {
-         shopInfo: qU,
-         autoSelectCategory: RU
-       } = function(UU) {
-         const oU = bU.siteUsedData[bU.siteUsed].adConfig.showRewardedAds,
-           yU = {};
-         let qU = null;
-         for (const RU in UU) {
-           const DU = UU[RU],
-             VU = {};
-           let kU = !1;
- ... (12 more removed lines; see GitHub link above)
+       var tU;
+       null === (tU = eU) || void 0 === tU || tU.edit(UU, uU, FU)
+     }
+   },
+   41533: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => AU
+     });
+     var tU = FU(41540),
+       aU = FU(41351),
+       gU = FU(2823),
+       pU = FU(2944),
+       nU = FU(39648),
+       NU = FU(2841),
+       dU = FU(41530);
+     let AU;
+ ... (127 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7585-L7589` → after: `L5184-L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5184-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5184-L5187) · [Before (L7585-L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7585-L7589)

```diff
-       }(UU);
-       return {
-         shopInfo: qU,
-         redDotInfo: cM(qU, oU.shopInfo, oU.redDotInfo),
-         selectedCategoryKey: iM(qU, RU, oU.selectedCategoryKey, yU, (0, QM.q)(qU) && !(0, QM.q)(oU.shopInfo))
+       }
+       if (!(0, tU.Q)(uU.ya)) {
+         const FU = UU.isEmitting();
+         uU.ya && !FU ? UU.start() : !uU.ya && FU && UU.stop()
```

#### 203. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7593-L7627` → after: `L5191-L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5191-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5191-L5237) · [Before (L7593-L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7593-L7627)

```diff
-     function UZ(UU, oU, yU, qU, RU) {
-       const DU = {},
-         VU = (UU, oU, VU, kU) => {
-           var MU, ZU;
-           const nU = WM(UU, oU),
-             TU = null !== (MU = yU[nU]) && void 0 !== MU ? MU : yU[oU];
-           if (null !== (ZU = kU.userInput) && void 0 !== ZU && ZU.type) switch (kU.userInput.type) {
-             case "dropdown": {
-               var hU;
-               const UU = !TU || !kU.userInput.dropdownOptions.some((UU => (0, aV.g)(UU) === TU)),
-                 oU = kU.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === VU || void 0 === VU || null === (hU = VU.userInput) || void 0 === hU ? void 0 : hU.type) || JSON.stringify(VU.userInput.dropdownOptions) !== JSON.stringify(kU.userInput.dropdownOpti … [truncated]
-                 yU = kU.userInput,
-                 qU = !(0, Ey.P)(yU.initialValue) && yU.dropdownOptions.some((UU => (0, aV.g)(UU) === yU.initialValue));
-               var PU;
-               if (UU || oU)
-                 if (qU) DU[nU] = null !== (PU = kU.userInput.initialValue) && void 0 !== PU ? PU : null;
- ... (19 more removed lines; see GitHub link above)
+     function oU(UU, uU) {
+       const FU = UU.aK;
+       uU.worldOffset.x = -FU[0], uU.worldOffset.y = -FU[1], uU.worldOffset.z = -FU[2]
+     }
+ 
+     function WU(UU, uU) {
+       const FU = UU.maxEmitBox.x - UU.minEmitBox.x;
+       UU.minEmitBox.x = uU[0], UU.minEmitBox.y = uU[1], UU.minEmitBox.z = uU[2], UU.maxEmitBox.x = uU[0] + FU, UU.maxEmitBox.y = uU[1] + FU, UU.maxEmitBox.z = uU[2] + FU
+     }
+ 
+     function KU(UU, uU, FU) {
+       UU.minEmitBox.x = uU[0], UU.minEmitBox.y = uU[1], UU.minEmitBox.z = uU[2], UU.maxEmitBox.x = FU[0], UU.maxEmitBox.y = FU[1], UU.maxEmitBox.z = FU[2]
+     }
+   },
+   41379: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (31 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7629-L7634` → after: `L5239-L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5239-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5239-L5297) · [Before (L7629-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7629-L7634)

```diff
-         };
-       for (const MU in UU)
-         for (const yU in UU[MU].items) {
-           var kU;
-           const qU = UU[MU].items[yU];
-           VU(MU, yU, null === (kU = oU[MU]) || void 0 === kU ? void 0 : kU.items[yU], qU)
+           of this.CU.values()) UU(uU[0], uU[1], uU[2])
+       }
+       addUnconfirmed(UU, uU, FU) {
+         this.add(UU, uU, FU, FU, !1)
+       }
+       removeIfUnconfirmed(UU, uU, FU) {
+         var tU;
+         0 !== this.CU.size && !1 === (null === (tU = this.CU.get(oU(UU, uU, FU))) || void 0 === tU ? void 0 : tU.confirmed) && this.remove(UU, uU, FU)
+       }
+       applyServerUpdate(UU) {
+         let {
+           CU: uU,
+           oU: FU
+         } = UU;
+         for (const tU of FU) this.remove(tU[0], tU[1], tU[2]);
+         for (const {
+ ... (43 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7636-L7678` → after: `L5299-L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5299-L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5299-L5316) · [Before (L7636-L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7636-L7678)

```diff
-       return DU
-     }
-     const oZ = (0, qU.memo)((function(UU) {
-       let {
-         show: oU
-       } = UU;
-       const yU = (0, py.g)("players", DZ),
-         RU = (0, py.g)("players", VZ),
-         DU = (0, gV.d)(),
-         [kU, MU] = (0, qU.useState)({
-           shopInfo: {},
-           userInputsPerItem: {},
-           redDotInfo: EM.fromShopInfo({}),
-           currencyAmounts: {},
-           selectedCategoryKey: null,
-           onBoughtInfo: null,
- ... (27 more removed lines; see GitHub link above)
+         if (pU().Zp(NU.Gy.mC(NU.pY), UU) > 64) return;
+         const eU = AU.k.itemsClient[uU].getGrowingMesh(),
+           bU = {
+             position: eU.position.clone(),
+             rotation: eU.rotation.clone(),
+             Qo: eU.Qo.clone()
+           };
+         (0, dU.e)(bU, uU);
+         const qU = [.5 + bU.position.x, .5 + bU.position.y, .5 + bU.position.z];
+         eU.rotation.set(bU.rotation.x, bU.rotation.y, bU.rotation.z), (0, nU.q)(eU, 0, 0, 0);
+         const CU = NU.Gy.add([UU[0], UU[1], UU[2]], 1, 1);
+         NU.Gy.cV(CU, NU.Gy.names.mesh, {
+           mesh: eU,
+           offset: qU
+         });
+         const vU = NU.Co.Y5(uU),
+ ... (2 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7680-L7705` → after: `L5318-L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5318-L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5318-L5413) · [Before (L7680-L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7680-L7705)

```diff
-           awaitingPurchase: !1
-         } : UU)))
-       }), [oU]), (0, qU.useEffect)((() => () => {
-         sU.gameBridge.send("setShopOpen", !1), clearTimeout(CU.current)
-       }), []), (0, qU.useEffect)((() => {
-         var UU;
-         KU.current = kU, (0, AM.c)((null !== (UU = eU.current) && void 0 !== UU ? UU : kU).shopInfo, kU.currencyAmounts)
-       }), [kU]), (0, qU.useEffect)((() => {
-         if (null === aU) return;
-         return (0, vV.d)("pointerdown", (UU => {
-           const oU = UU.target;
-           null !== oU && void 0 !== oU && oU.closest(".ShopItem") || OU(null)
-         }))
-       }), [aU]);
-       const bU = UU => {
-           MU((oU => ({
- ... (10 more removed lines; see GitHub link above)
+           centreOffsetY: qU[1],
+           halfHeight: iU
+         }), this.CU.set(xU, {
+           pos: [UU[0], UU[1], UU[2]],
+           iA: uU,
+           eId: CU,
+           landsAtMs: KU.endsAtMs,
+           confirmed: gU,
+           disposeAt: null
+         })
+       }
+       removeAll() {
+         for (const UU of [...this.CU.values()]) this.remove(UU.pos[0], UU.pos[1], UU.pos[2])
+       }
+     }
+   },
+ ... (80 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7707-L7722` → after: `L5415-L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5415-L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5415-L5439) · [Before (L7707-L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7707-L7722)

```diff
-           }), IV.d);
-           TU.current = UU, bU({
-             onBoughtInfo: {
-               text: UU,
-               timeout: yU,
-               categoryKey: PU.current
-             }
-           })
-         },
-         NU = UU => {
-           const oU = fM(UU, kU, !0);
-           return (0 === Object.keys(oU.shopInfo).length || lU.current && !(0, QM.q)(oU.shopInfo)) && YU.e.set({
-             openEverythingMenuName: null
-           }), {
-             ...oU,
-             userInputsPerItem: UZ(oU.shopInfo, kU.shopInfo, kU.userInputsPerItem, yU, RU)
+           };
+         for (let UU = -1; UU <= 1; UU++)
+           for (let uU = -1; uU <= 1; uU++) xU([nU[0] + UU, nU[1], nU[2] + uU]);
+         for (let UU = 1; UU < 8; UU++) {
+           for (let uU = -1; uU <= 1; uU++) xU([nU[0] - 1, nU[1] + UU, nU[2] + uU]), xU([nU[0] + 1, nU[1] + UU, nU[2] + uU]), xU([nU[0] + uU, nU[1] + UU, nU[2] - 1]), xU([nU[0] + uU, nU[1] + UU, nU[2] + 1]);
+           xU([nU[0], nU[1] + UU, nU[2]], KU)
+         }
+         for (let UU = -3; UU <= 3; UU++)
+           for (let uU = -3; uU <= 3; uU++) 0 !== UU || 0 !== uU ? xU([nU[0] + UU, nU[1] + 8, nU[2] + uU]) : xU([nU[0] + UU, nU[1] + 8, nU[2] + uU], KU);
+         for (let UU = 8; UU < 10; UU++)
+           for (let uU = -3; uU <= 3; uU++) uU % 2 && (xU([nU[0] + uU, nU[1] + UU, nU[2] - 3]), xU([nU[0] + uU, nU[1] + UU, nU[2] + 3]), xU([nU[0] - 3, nU[1] + UU, nU[2] + uU]), xU([nU[0] + 3, nU[1] + UU, nU[2] + uU]));
+         return aU
+       },
+       cU = {
+         "Floor Creator": {
+           block: "Block of Gold",
+ ... (9 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7725-L7727` → after: `L5442-L5444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5442-L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5442-L5444) · [Before (L7725-L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7725-L7727)

```diff
-         zU = () => {
-           var UU;
-           return null !== (UU = eU.current) && void 0 !== UU ? UU : kU
+         "Ice Bridge": {
+           block: "Melting Ice",
+           makeGetPositions: EU
```

#### 209. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7729-L7734` → after: `L5446-L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5446-L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5446-L5448) · [Before (L7729-L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7729-L7734)

```diff
-         vU = UU => {
-           const oU = zU(),
-             yU = fM(UU, oU, !1);
-           eU.current = yU, (0, AM.c)(yU.shopInfo, KU.current.currencyAmounts);
-           const qU = yU.redDotInfo.anyCategoryHasRedDots();
-           qU !== oU.redDotInfo.anyCategoryHasRedDots() && Wy.m.MT("showShopIconRedDot", qU, !0)
+         "Maple Planks Bridge": {
+           block: "Maple Wood Planks",
+           makeGetPositions: EU
```

#### 210. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7736-L7745` → after: `L5450-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5450-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5450-L5452) · [Before (L7736-L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7736-L7745)

```diff
-         tU = () => {
-           const UU = eU.current;
-           null !== UU && (eU.current = null, MU((oU => {
-             const qU = UZ(UU.shopInfo, oU.shopInfo, oU.userInputsPerItem, yU, RU);
-             return {
-               ...oU,
-               ...UU,
-               userInputsPerItem: qU
-             }
-           })))
+         "Messy Stone Bridge": {
+           block: "Messy Stone",
+           makeGetPositions: EU
```

#### 211. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7747-L7754` → after: `L5454-L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5454-L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5454-L5574) · [Before (L7747-L7754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7747-L7754)

```diff
-         gU = (UU, oU, yU) => {
-           const qU = kU.selectedCategoryKey,
-             RU = WM(qU, UU),
-             DU = null !== yU && void 0 !== yU ? yU : kU.userInputsPerItem[RU],
-             VU = {
-               categoryKey: qU,
-               itemKey: UU,
-               userInput: DU
+         ...NU.Rc.reduce(((UU, uU) => (UU[`${uU} Popup Tower`] = {
+           block: `${uU} Wool`,
+           makeGetPositions: yU
+         }, UU)), {})
+       },
+       zU = Object.fromEntries(Object.entries(cU).map((UU => {
+         let [uU, {
+           block: FU,
+           makeGetPositions: tU
+         }] = UU;
+         return [uU, {
+           block: FU,
+           getPositions: tU(FU)
+         }]
+       }))),
+       JU = ["Updraft", "Snowdash", ...Object.keys(zU)];
+ ... (105 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7756-L7791` → after: `L5576-L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5576-L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5576-L5583) · [Before (L7756-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7756-L7791)

```diff
-           if (PU.current = qU, oU.isRewardedAd) {
-             if (Date.now() - mU.current < 5e3) return;
-             (0, Wo.$)((() => {
-               var yU, qU, DU;
-               console.log("bought rewarded ad");
-               const kU = eU.current,
-                 MU = (null !== kU && void 0 !== kU ? kU : KU.current).shopInfo,
-                 ZU = VU.categoryKey ? null === (yU = MU[VU.categoryKey]) || void 0 === yU ? void 0 : yU.items[UU] : null;
-               if (!ZU || !ZU.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
-               if (!((null === (qU = oU.userInput) || void 0 === qU ? void 0 : qU.type) === (null === ZU || void 0 === ZU || null === (DU = ZU.userInput) || void 0 === DU ? void 0 : DU.type))) return void console.warn("Shop item input type changed, early out");
-               const {
-                 shopInfo: nU,
-                 userInputsPerItem: TU
-               } = KU.current, hU = BU.current;
-               VU.userInput = (null === kU ? TU : UZ(kU.shopInfo, nU, TU, hU.playerIds, hU.localPlayerId))[RU], sU.gameBridge.send("buyShopItem", VU), oU.onBoughtMessage && xU(oU.onBoughtMessage)
-             })), mU.current = Date.now()
- ... (20 more removed lines; see GitHub link above)
+             (0, eU.e)().gb(...UU, FU);
+             const uU = this.bloxd.client.inventoryPrediction.predict(this.XW.xG.creative ? null : SU.e.replace(this.selectedSlot, this.Fy.name, "Bucket", {}));
+             return (0, CU.sendColyMessage)(vU.Ki, {
+               Wd: UU,
+               Np: uU
+             }), iU.d.play((0, sU.f)("bucketEmpty"), 1), {
+               tookAction: !0,
+               preventAttack: !0
```

#### 213. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7862-L7863` → after: `L5587-L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5587-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5587-L5588) · [Before (L7862-L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7862-L7863)

```diff
-             ...UU,
-             ...oU
+             tookAction: !1,
+             preventAttack: !1
```

#### 214. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L7865-L8180` → after: `L5590-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5590-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L5590-L6084) · [Before (L7865-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L7865-L8180)

```diff
-         })) : vU(zU().shopInfo))
-       }), [yU, RU]);
-       const jU = kU.selectedCategoryKey,
-         SU = (0, jk.d)(),
-         uU = (UU, oU) => (0, IV.e)(kU.currencyAmounts, UU, oU),
-         XU = (UU, oU) => {
-           var yU, qU, RU;
-           const DU = WM(jU, UU),
-             MU = kU.shopInfo[jU].items[UU],
-             TU = SU ? MU : function(UU) {
-               var oU, yU, qU, RU, DU;
-               const VU = UU.ifHyperRankUnsold;
-               if (!VU) return UU;
-               return {
-                 ...UU,
-                 canBuy: null !== (oU = VU.canBuy) && void 0 !== oU ? oU : UU.canBuy,
- ... (300 more removed lines; see GitHub link above)
+         }, this.XW = (0, eU.i)(), this.bloxd = (0, eU.e)(), this.inven = this.XW.Gy.baU(this.XW.pY), this.selectedSlot = this.inven.getSelectedSlotIndex()
+       }
+       performPrimaryFire() {
+         const UU = [this.checkThrowables];
+         for (const uU of UU) {
+           const UU = uU.call(this);
+           if (UU) return UU
+         }
+         return {
+           tookAction: !1,
+           preventAttack: !1
+         }
+       }
+       performGliderBoost() {
+         const UU = this.checkGliderFuel();
+         return UU || {
+ ... (479 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8183-L8201` → after: `L6089-L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6089-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L6089-L6265) · [Before (L8183-L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8183-L8201)

```diff
-     function qZ(UU) {
-       let {
-         item: oU,
-         currInput: yU,
-         updateInput: RU,
-         onSubmit: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, MU.J)(), kU = (0, qU.useRef)(null);
-       if ((0, qU.useEffect)((() => {
-           const UU = kU.current;
-           UU && UU.value !== yU && document.activeElement !== UU && (UU.value = null !== yU && void 0 !== yU ? yU : "")
-         }), [yU]), !oU.userInput) return null;
-       let ZU = oU.userInput;
-       if (lU.featureFlags.sanitizeShopInput && "text" === oU.userInput.type && (ZU = {
- ... (3 more removed lines; see GitHub link above)
+     function au() {}
+ 
+     function gu() {
+       gu = function() {}
+     }
+     "DcMJta9" in au && function(...UU) {
+       UU[tu[0]] = tu[1]
+     }(), (() => {
+       let UU = tu[1];
+       Fu = (...uU) => {
+         if (gu(uU[tu[0]] = tu[2], uU[tu[2]] = uU[tu[1]].getItemId(uU[tu[3]] === tu[4] || void 0 === uU[tu[3]] ? void 0 : uU[tu[3]].name), uU[tu[2]] = uU[tu[2]] << tu[6]), (0, CU.isInitSendColyMessage)(CU.sendColyMessage)) {
+           function FU(...UU) {
+             gu(UU[tu[0]] = tu[1], UU[tu[5]] = function(UU) {
+               var uU, FU, tU, aU, gU, pU, nU = tu[1];
+               for (gu(uU = {}, FU = tu[1], tU = tu[1], aU = tu[1], gU = UU.length), pU = tu[1]; pU < gU; pU++) {
+                 var NU;
+ ... (161 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8203-L8218` → after: `L6267-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6267-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L6267-L6269) · [Before (L8203-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8203-L8218)

```diff
-         console.assert(void 0 !== yU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(oU)}`);
-         const UU = "text" === ZU.type && ZU.wordCharsOnly;
-         return (0, hU.jsx)("div", {
-           className: "ShopItemUserInput ShopItemUserInputTextWrapper",
-           children: (0, hU.jsx)(OU.d, {
-             className: "ShopItemUserInputText",
-             placeholderText: VU(ZU.placeholderText),
-             defaultValue: yU,
-             domRef: kU,
-             onValueChange: (oU, yU) => {
-               !0 === UU && (oU = (0, fR._)(oU)), kU.current.value = oU, RU(oU)
-             },
-             onEnter: DU,
-             type: ZU.type
-           }, (null !== (nU = ZU.initialValue) && void 0 !== nU ? nU : "") + (null !== (TU = ZU.placeholderText) && void 0 !== TU ? TU : ""))
-         })
+         if (this._playerEId !== this.XW.pY || 0 === this.XW.camera.PUU) return null;
+         const FU = null !== (UU = null === (uU = this.XW.Io.EgU()) || void 0 === uU ? void 0 : uU.eye) && void 0 !== UU ? UU : this.XW.Io.camera.globalPosition.opU();
+         return aU().GL(FU[0], FU[1], FU[2])
```

#### 217. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8220-L8233` → after: `L6271-L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6271-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L6271-L6280) · [Before (L8220-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8220-L8233)

```diff
-       if ("dropdown" === ZU.type) {
-         console.assert(void 0 !== yU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(oU)}`);
-         const UU = ZU.autoSubmit;
-         return (0, hU.jsx)("div", {
-           className: "ShopItemUserInput ShopItemUserInputDropdown",
-           children: (0, hU.jsx)(hy.c, {
-             revealOnOpen: !0,
-             options: ZU.dropdownOptions.map((UU => (0, aV.g)(UU))),
-             value: yU,
-             onChange: oU => {
-               let {
-                 value: yU
-               } = oU;
-               RU(yU), UU && DU(yU)
+       pickWeaponRaycast(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         switch (UU.gunshotOrigin) {
+           case "default":
+             return {
+               ...this.doPickAction(uU, FU, tU), localRayOrigin: UU.localOrigin, globalRayOrigin: UU.globalOrigin
+             };
+           case "head":
+             return {
+               ...this._tryDoPick(UU.localOrigin, uU, FU, !0 === tU.visualiseRaycasts ? bU : null), localRayOrigin: UU.localOrigin, globalRayOrigin: UU.globalOrigin
```

#### 218. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8235` → after: `L6282-L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6282-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L6282-L6453) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8235)

```diff
-           })
+         }
+       }
+       getHeadRay() {
+         if (this._playerEId === this.XW.pY && this.XW.camera.GUU < .01) return this.getDefaultWeaponRay();
+         if (!this.XW.Gy.wdU(this._playerEId)) return null;
+         const UU = this.XW.Gy.daU(this._playerEId),
+           uU = null === UU || void 0 === UU ? void 0 : UU.rY;
+         if (null === uU || void 0 === uU) return null;
+         const FU = this.XW.Io.ZY;
+         if (!FU.has(uU)) return null;
+         const tU = FU.getNamedNodeOrNull(uU, "HeadMesh");
+         if (null === tU) return null;
+         const gU = FU.getNodeWorldMatrix(uU, tU),
+           pU = gU.getTranslation(),
+           nU = WU.tL.TransformNormal(new WU.tL(0, 0, 1), gU);
+         if (0 === nU.lengthSquared()) return null;
+ ... (156 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8238-L8252` → after: `L6456-L34627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6456-L34627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L6456-L34627) · [Before (L8238-L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8238-L8252)

```diff
-       return "player" === ZU.type ? (0, hU.jsx)(RZ, {
-         userInput: ZU,
-         currInput: yU,
-         updateInput: RU
-       }) : "color" === ZU.type ? (0, hU.jsx)("div", {
-         className: "ShopItemUserInput ShopItemUserInputColor",
-         children: (0, hU.jsx)("input", {
-           type: "color",
-           value: yU,
-           onChange: UU => {
-             RU(UU.target.value)
-           }
-         })
-       }) : null
-     }
+       _getNoaPickResult(UU, uU, FU) {
+         const tU = this.XW.fo;
+         return this.XW.R7(UU, uU, FU, ((UU, uU, FU, aU) => tU.gUU(uU, FU, aU)))
+       }
+       _getVectorsApproxEqual(UU, uU) {
+         const FU = .15;
+         return Math.abs(UU[0] - uU[0]) <= FU && Math.abs(UU[1] - uU[1]) <= FU && Math.abs(UU[2] - uU[2]) <= FU
+       }
+       _visualiseRay(UU, uU, FU, tU) {
+         const aU = new WU.tL(UU[0], UU[1], UU[2]),
+           gU = new WU.tL(uU[0], uU[1], uU[2]);
+         if (0 === gU.lengthSquared()) return;
+         gU.normalize();
+         const pU = aU.add(gU.scale(FU)),
+           nU = (0, LU.l)(this.XW.Io, "gunRaycastTrace_" + qU++, {
+             positions: [...aU.opU(), ...pU.opU()],
+ ... (28156 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8254-L8284` → after: `L34629-L34632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34629-L34632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34629-L34632) · [Before (L8254-L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8254-L8284)

```diff
-     function RZ(UU) {
-       let {
-         userInput: oU,
-         currInput: yU,
-         updateInput: qU
-       } = UU;
-       const RU = (0, py.i)("players"),
-         DU = (0, py.i)("hiddenPlayerNames"),
-         VU = (0, aV.j)(RU.ids, RU.localId, oU);
-       return (0, hU.jsx)("div", {
-         className: "ShopItemUserInput ShopItemUserInputDropdown",
-         children: (0, hU.jsx)(hy.c, {
-           revealOnOpen: !0,
-           options: VU.map((UU => {
-             const {
-               name: oU
- ... (15 more removed lines; see GitHub link above)
+     function oU(UU, uU, FU, tU) {
+       var aU, gU, pU;
+       const nU = AU[UU];
+       return null !== (aU = null === nU || void 0 === nU || null === (gU = nU.isDisabled) || void 0 === gU ? void 0 : gU.call(nU, uU)) && void 0 !== aU && aU || !FU || !tU && null !== (pU = null === nU || void 0 === nU ? void 0 : nU.devOnly) && void 0 !== pU && pU
```

#### 221. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8287-L8291` → after: `L34639-L34640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34639-L34640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34639-L34640) · [Before (L8287-L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8287-L8291)

```diff
-     function DZ(UU) {
-       let {
-         ids: oU
-       } = UU;
-       return oU
+     function WU() {
+       return Object.fromEntries(gU.v.map((UU => [(0, pU.ic)(UU), xU(UU, [`Mob ${UU} Spawn Egg`])])))
```

#### 222. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8294-L8298` → after: `L34643-L34644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34643-L34644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34643-L34644) · [Before (L8294-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8294-L8298)

```diff
-     function VZ(UU) {
-       let {
-         localId: oU
-       } = UU;
-       return oU
+     function KU() {
+       return Object.fromEntries(gU.v.map((UU => [(0, pU.lc)(UU), xU(UU, [`${UU} Mob Spawner Block`])])))
```

#### 223. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8309-L8313` → after: `L34647-L34653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34647-L34653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34647-L34653) · [Before (L8309-L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8309-L8313)

```diff
-     function TZ(UU) {
-       let {
-         show: oU
-       } = UU;
-       return oU ? (0, hU.jsx)(hZ, {}) : null
+     function xU(UU, uU) {
+       const FU = gU.k.includes(UU);
+       return {
+         altNames: uU,
+         showOnlyInSearch: FU,
+         isDisabled: FU ? dU : void 0
+       }
```

#### 224. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8316-L8328` → after: `L34741-L34742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34741-L34742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34741-L34742) · [Before (L8316-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8316-L8328)

```diff
-     function hZ() {
-       const UU = (0, gV.d)();
-       return (0, hU.jsxs)(hU.Fragment, {
-         children: [(0, hU.jsx)(MZ, {}), (0, hU.jsxs)(qU.Suspense, {
-           fallback: (0, hU.jsx)("div", {
-             className: "CharacterCustomisationLoading",
-             children: (0, hU.jsx)(JU.b, {})
-           }),
-           children: [UU && (0, hU.jsx)(nZ, {
-             leaderboard: (0, hU.jsx)(ZZ, {})
-           }), !UU && (0, hU.jsx)(ZZ, {})]
-         })]
-       })
+     function NU(UU, uU) {
+       return UU in nU ? nU[UU] : dU(UU, uU)
```

#### 225. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8341-L8349` → after: `L34745-L34754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34745-L34754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34745-L34754) · [Before (L8341-L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8341-L8349)

```diff
-     function rZ() {
-       try {
-         const UU = Hy.k.getItem(lZ);
-         return Array.isArray(UU) ? UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && UU.name.length > 0)).map((UU => ({
-           name: UU.name,
-           cosmetics: UU.cosmetics && "object" === typeof UU.cosmetics ? UU.cosmetics : null
-         }))) : []
-       } catch {
-         return []
+     function dU(UU, uU) {
+       if (UU in pU) return pU[UU];
+       const FU = UU.indexOf("|");
+       if (-1 !== FU) {
+         var tU;
+         const aU = null !== (tU = null === uU || void 0 === uU ? void 0 : uU.rootName) && void 0 !== tU ? tU : UU.substring(0, FU);
+         if (aU in pU) {
+           const tU = uU ? uU.metaStr ? `|${uU.metaStr}` : "" : UU.substring(FU);
+           return `${pU[aU]}${tU}`
+         }
```

#### 226. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8354-L8361` → after: `L34760-L34771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34760-L34771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34760-L34771) · [Before (L8354-L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8354-L8361)

```diff
-       var yU;
-       const [RU, DU] = (0, qU.useState)(""), [VU, kU] = (0, qU.useState)("search"), [MU, ZU] = (0, qU.useState)(null), [nU, TU] = (0, qU.useState)(null), hU = (0, qU.useRef)(null), PU = (0, qU.useRef)(null);
-       (0, qU.useEffect)((() => () => {
-         hU.current && clearTimeout(hU.current)
-       }), []), (0, qU.useEffect)((() => {
-         oU || CU()
-       }), [oU]);
-       const pU = null !== (yU = null === MU || void 0 === MU ? void 0 : MU.name) && void 0 !== yU ? yU : null;
+       if (!uU) return void(UU.amount = null);
+       const FU = UU.amount;
+       null === FU || void 0 === FU ? UU.amount = 1 : Number.isInteger(FU) || (UU.amount = function(UU) {
+         const uU = "number" === typeof UU || "string" === typeof UU || "boolean" === typeof UU ? Number(UU) : NaN;
+         return uU > 0 && uU !== 1 / 0 ? Math.max(1, Math.floor(uU)) : 0
+       }(FU))
+     }
+     var oU = FU(40334),
+       WU = FU(41342),
+       KU = FU(40125),
+       xU = FU(221),
+       LU = FU(41137);
```

#### 227. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8363-L8365` → after: `L34773-L34775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34773-L34775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34773-L34775) · [Before (L8363-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8363-L8365)

```diff
-       function mU() {
-         hU.current && (clearTimeout(hU.current), hU.current = null)
-       }
+     function eU(UU) {
+       return UU && JSON.parse(JSON.stringify(UU))
+     }
```

#### 228. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8367-L8376` → after: `L34777-L34815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34777-L34815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34777-L34815) · [Before (L8367-L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8367-L8376)

```diff
-       function CU() {
-         mU(), DU(""), kU("search"), ZU(null)
-       }(0, qU.useEffect)((() => {
-         if (null === pU || UU === xU.NULL_USER_CONTEXT) return;
-         const oU = pU.toLowerCase();
-         if (oU === UU.getPlayerName().toLowerCase()) return void TU({
-           name: pU,
-           result: {
-             giftRecipientFound: !1,
-             giftRecipientError: "store:giftRecipientIsYou"
+     function bU(UU, uU) {
+       return (0, WU.e)(oU.o[UU], uU)
+     }
+     class qU {
+       constructor(UU, uU, FU) {
+         this.XW = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.XW = UU, this.state = uU, this.numSlots = FU, this.items = new Array(this.numSlots) … [truncated]
+       }
+       stringify() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length;
+         const FU = [];
+         for (let aU = UU; aU < uU; aU++)
+           if (this.items[aU]) {
+             var tU;
+             const {
+               name: UU,
+ ... (23 more added lines; see GitHub link above)
```

#### 229. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8378-L8398` → after: `L34817-L34820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34817-L34820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34817-L34820) · [Before (L8378-L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8378-L8398)

```diff
-         });
-         const yU = sZ.get(oU);
-         if (yU) return void TU({
-           name: pU,
-           result: yU
-         });
-         let qU = !1;
-         return async function(UU, oU) {
-           try {
-             const yU = await (0, xU.postJsonWithMetricsCookiesAndJsonResponse)(`${Eo.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
-               giftRecipientName: oU
-             }, {
-               retries: 1
-             }, UU.getMetricsCookies());
-             if ("boolean" !== typeof(null === yU || void 0 === yU ? void 0 : yU.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(yU)}`);
-             return yU
- ... (5 more removed lines; see GitHub link above)
+           UU.name = aU(UU.name, null === (pU = this.XW.bloxd.Co.metadatas[UU.name]) || void 0 === pU ? void 0 : pU.meta);
+           if (AU(UU, void 0 !== this.XW.bloxd.Co.metadatas[UU.name] && this.XW.bloxd.getItemTypeObj(UU.name).stackable), !this.checkItem(UU)) {
+             this.items[nU] = null;
+             continue
```

#### 230. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8400-L8404` → after: `L34822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34822) · [Before (L8400-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8400-L8404)

```diff
-         }(UU, pU).catch((UU => (console.error("Gift recipient lookup failed:", UU), {
-           giftRecipientFound: !1,
-           giftRecipientError: "store:giftRecipientLookupFailed"
-         }))).then((UU => {
-           !0 !== UU.giftRecipientFound && "store:giftRecipientLookupFailed" === UU.giftRecipientError || sZ.set(oU, UU), qU || TU({
+           const {
```

#### 231. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8406-L8409` → after: `L34824-L34831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34824-L34831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34824-L34831) · [Before (L8406-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8406-L8409)

```diff
-             result: UU
-           })
-         })), () => {
-           qU = !0
+             amount: FU
+           } = UU, gU = bU(uU, UU.attributes);
+           gU.customAttributes || (gU.customAttributes = {}), this.items[nU] = {
+             name: uU,
+             amount: FU,
+             attributes: gU,
+             typeObj: this.XW.bloxd.getItemTypeObj(uU)
+           }
```

#### 232. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8411-L8415` → after: `L34833-L34841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34833-L34841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34833-L34841) · [Before (L8411-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8411-L8415)

```diff
-       }), [pU, UU]);
-       const wU = (0, qU.useMemo)((() => {
-         const UU = RU.trim();
-         if (!UU) return {
-           status: "none"
+         this.update(!0, uU)
+       }
+       cloneZeroAlloc() {
+         const {
+           inventory: UU,
+           items: uU
+         } = this.temporaryClone ??= {
+           inventory: new qU(this.XW, vU(this.state.GV, null), 0),
+           items: []
```

#### 233. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8417-L8419` → after: `L34843-L34861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34843-L34861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34843-L34861) · [Before (L8417-L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8417-L8419)

```diff
-         if (!MU || MU.name !== UU || (null === nU || void 0 === nU ? void 0 : nU.name) !== MU.name) return {
-           status: "pending",
-           name: UU
+         UU.XW = this.XW, UU.state.GV = this.state.GV, UU.numSlots = this.numSlots, UU._selectedSlotI = this._selectedSlotI, UU.items.length = this.items.length, uU.length > this.items.length && (uU.length = this.items.length);
+         for (let FU = 0; FU < this.items.length; FU++)
+           if (uU.length <= FU && uU.push({
+               name: void 0,
+               amount: void 0,
+               attributes: void 0,
+               typeObj: void 0
+             }), null === this.items[FU]) UU.items[FU] = null;
+           else {
+             const tU = uU[FU];
+             tU.name = this.items[FU].name, tU.amount = this.items[FU].amount, tU.attributes = void 0, tU.typeObj = this.items[FU].typeObj, UU.items[FU] = tU
+           } return UU
+       }
+       pickUpItem(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.c.length;
+         const FU = {
+ ... (3 more added lines; see GitHub link above)
```

#### 234. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8421-L8477` → after: `L34863-L34883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34863-L34883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34863-L34883) · [Before (L8421-L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8421-L8477)

```diff
-         const oU = nU.result;
-         return !1 === oU.giftRecipientFound ? {
-           status: "error",
-           name: MU.name,
-           error: oU.giftRecipientError
-         } : {
-           status: "found",
-           name: oU.giftRecipientName,
-           ownedPacks: oU.giftRecipientOwnedPacks,
-           hasSuperRank: oU.giftRecipientHasSuperRank,
-           isSubscriber: oU.giftRecipientIsSubscriber
-         }
-       }), [RU, MU, nU]);
-       (0, qU.useEffect)((() => {
-         "found" === wU.status && "typed" === (null === MU || void 0 === MU ? void 0 : MU.source) && PU.current !== wU.name && (PU.current = wU.name, (0, Io.reportAnalyticsClick)({
-           id: "store.gift_recipient",
- ... (41 more removed lines; see GitHub link above)
+         if (UU.typeObj.stackable) {
+           if (UU.typeObj.stackable && (0 === UU.amount || null === UU.amount)) return console.error(new Error(`Stackable object ${UU.name} is being picked up with amount ${UU.amount}. Nothing will be added to inventory.`).stack), FU;
+           if (UU.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${UU.name} ${UU.amount}`).stack), FU
+         } else UU.amount = null;
+         UU.attributes = bU(UU.name, UU.attributes);
+         let aU = UU.amount,
+           gU = null,
+           pU = 0;
+         if (null !== UU.amount)
+           for (let tU = 0; tU < this.items.length; tU++) {
+             const uU = this.items[tU];
+             if (uU && (0, KU.e)(uU, UU)) {
+               if (uU.amount <= 0 || null === uU.amount) return console.error(new Error(`Found item with different amount type to current item ${UU.name} ${uU.name} ${UU.amount} ${uU.amount}`).stack), FU;
+               if (uU.amount + aU <= xU.e.maxItemStackSize) return uU.amount += aU, this.update(!0), {
+                 amountPickedUp: UU.amount,
+                 slotIdx: tU,
+ ... (5 more added lines; see GitHub link above)
```

#### 235. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8480-L8481` → after: `L34886-L34911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34886-L34911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34886-L34911) · [Before (L8480-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8480-L8481)

```diff
-           }))
-         }
+           }
+         do {
+           const FU = this.getFreeInventoryPosition(uU);
+           if (null === FU) break;
+           const tU = null === aU ? null : Math.min(aU, xU.e.maxItemStackSize);
+           if (this.items[FU] = {
+               name: UU.name,
+               amount: tU,
+               typeObj: UU.typeObj,
+               attributes: eU(UU.attributes)
+             }, this.update(!0), null === gU && (gU = FU, pU = null === tU ? 1 : tU), null === aU) return {
+             amountPickedUp: 1,
+             slotIdx: FU,
+             amountAddedToSlot: 1
+           };
+           aU -= Math.min(aU, xU.e.maxItemStackSize)
+ ... (10 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8483-L8515` → after: `L34913-L34930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34913-L34930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34913-L34930) · [Before (L8483-L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8483-L8515)

```diff
-     }
-     var OZ = yU(3467),
-       JZ = yU(6082),
-       GZ = yU(276),
-       YZ = yU(4306);
-     const QZ = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
-     var AZ = yU(3396),
-       HZ = yU(718),
-       bZ = yU(3673),
-       xZ = yU(4087);
- 
-     function NZ(UU) {
-       let {
-         cosmetics: oU
-       } = UU;
-       return (0, hU.jsx)("span", {
- ... (17 more removed lines; see GitHub link above)
+       removeItem(UU, uU) {
+         return null !== this.items[UU] && (null === this.items[UU].amount ? this.items[UU] = null : (this.items[UU].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[UU].name} ${this.items[UU].amount}`)), this.items[UU].amount  … [truncated]
+       }
+       removeItemName(UU, uU) {
+         const FU = uU;
+         for (let tU = 0; tU < this.items.length; tU++) {
+           const aU = this.items[tU];
+           if ((null === aU || void 0 === aU ? void 0 : aU.name) === UU) {
+             if (null === aU.amount) {
+               if (this.items[tU] = null, --uU > 0) continue;
+               return this.update(!0), FU
+             }
+             if (aU.amount <= 0) this.items[tU] = null;
+             else {
+               if (aU.amount >= uU) return aU.amount -= uU, 0 === aU.amount && (this.items[tU] = null), this.update(!0), FU;
+               uU -= aU.amount, this.items[tU] = null
+ ... (2 more added lines; see GitHub link above)
```

#### 237. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8517-L8571` → after: `L34932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34932) · [Before (L8517-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8517-L8571)

```diff
-       };
-       return oU ? {
-         ...RU,
-         cosmetics: oU
-       } : RU
-     }
- 
-     function vZ(UU) {
-       let {
-         pending: oU
-       } = UU;
-       return (0, hU.jsx)("span", {
-         className: "StoreRecipientLoader",
-         children: oU && (0, hU.jsx)(JU.b, {})
-       })
-     }
- ... (39 more removed lines; see GitHub link above)
+         return this.update(!0), FU - uU
```

#### 238. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8573-L8757` → after: `L34934-L34950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34934-L34950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34934-L34950) · [Before (L8573-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8573-L8757)

```diff
- 
-       function xU(UU) {
-         var oU, yU;
-         if (TU) return;
-         if (" " === UU.key || "Enter" === UU.key) return UU.preventDefault(), void UU.currentTarget.click();
-         const qU = Array.from(null !== (oU = null === (yU = CU.current) || void 0 === yU ? void 0 : yU.querySelectorAll("[role=radio]")) && void 0 !== oU ? oU : []),
-           RU = qU.indexOf(UU.currentTarget);
-         let DU;
-         "ArrowRight" === UU.key || "ArrowDown" === UU.key ? DU = qU[(RU + 1) % qU.length] : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? DU = qU[(RU - 1 + qU.length) % qU.length] : "Home" === UU.key ? DU = qU[0] : "End" === UU.key && (DU = qU[qU.length - 1]), DU && (UU.preven … [truncated]
-       }(0, qU.useEffect)((() => {
-         var UU;
-         ZU > HU.current && !TU && (HU.current = ZU, null === (UU = mU.current) || void 0 === UU || UU.focus())
-       }), [ZU, TU]);
-       const NU = "self" === sU,
-         zU = null !== (oU = null === JU || void 0 === JU ? void 0 : JU.name) && void 0 !== oU ? oU : null,
-         vU = "error" === FU.status ? FU.error : null,
- ... (169 more removed lines; see GitHub link above)
+       findItem(UU) {
+         for (let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0; uU < this.items.length; uU++) {
+           const FU = this.items[uU];
+           if ((null === FU || void 0 === FU ? void 0 : FU.name) === UU) return uU
+         }
+         return null
+       }
+       setItemSlot(UU, uU, FU, tU) {
+         if (this.items[UU] = null, "Air" !== uU) {
+           const aU = this.XW.bloxd.getItemTypeObj(uU);
+           if (aU.stackable || null === FU || (FU = null), aU.stackable && (FU <= 0 || null === FU)) return void this.update(!0);
+           tU = bU(uU, tU), this.items[UU] = {
+             name: uU,
+             amount: FU,
+             typeObj: aU,
+             attributes: tU
+ ... (1 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8759-L8760` → after: `L34952-L35024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R34952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L34952-L35024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L34952-L35024) · [Before (L8759-L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8759-L8760)

```diff
-         return ZU(), UU.addEventListener("ended", yU), () => {
-           clearTimeout(oU), UU.removeEventListener("ended", yU)
+         this.update(!0)
+       }
+       getFreeInventoryPosition() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tU.c.length;
+         return this.getFreeSlotBoundIdxs(0, this.items.length - UU)
+       }
+       getNumFreeSlots() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tU.c.length,
+           uU = 0;
+         for (let FU = 0; FU < this.items.length - UU; FU++) null === this.items[FU] && uU++;
+         return uU
+       }
+       getFreeSlotBoundIdxs(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - tU.c.length;
+         for (let FU = UU; FU < Math.min(uU, this.items.length); FU++)
+           if (null === this.items[FU]) return FU;
+ ... (57 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8762-L8791` → after: `L35026-L35032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35026-L35032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35026-L35032) · [Before (L8762-L8791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8762-L8791)

```diff
-       }), [ZU]), (0, hU.jsxs)("div", {
-         className: "StoreSuperRankVideo",
-         children: [(0, hU.jsx)("video", {
-           ref: RU,
-           src: `${Eo.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
-           poster: XZ,
-           muted: !0,
-           playsInline: !0,
-           controls: "playing" === oU,
-           onPlaying: () => {
-             yU("playing")
-           },
-           onError: () => {
-             yU("failed")
-           }
-         }), ("failed" === oU || "loading" === oU) && (0, hU.jsx)("div", {
- ... (14 more removed lines; see GitHub link above)
+         return uU
+       }
+       checkItem(UU) {
+         if (!this.XW.bloxd.Co.metadatas[UU.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${UU.name}`).stack), !1;
+         const uU = this.XW.bloxd.getItemTypeObj(UU.name);
+         return uU.stackable && null === UU.amount ? (console.error(new Error(`Checked stackable item ${UU.name} with null amount`).stack), !1) : uU.stackable || null === UU.amount ? uU.stackable && UU.amount <= 0 ? (console.error(new Error(`Checked stackable item ${UU.name} with  … [truncated]
+       }
```

#### 241. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8795-L8871` → after: `L35036-L35041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35036-L35041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35036-L35041) · [Before (L8795-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8795-L8871)

```diff
-       let {
-         tierId: oU,
-         wearer: yU,
-         onBack: qU,
-         cta: RU,
-         recipient: DU,
-         afterCta: kU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, MU.J)(), TU = "hyper" === (0, XU.m)(oU).look;
-       return (0, hU.jsxs)("div", {
-         className: VU()("StoreSuperRankDetail", {
-           StoreHyperRankDetail: TU
-         }),
-         children: [(0, hU.jsxs)("div", {
- ... (61 more removed lines; see GitHub link above)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU.i;
+       return new qU(UU, vU(uU, (UU => {
+         null === FU || void 0 === FU || FU(UU)
+       })), tU)
```

#### 242. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8875-L8877` → after: `L35045-L35051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35045-L35051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35045-L35051) · [Before (L8875-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8875-L8877)

```diff
-       return 1 === oU ? UU("store:oneDayLeft") : UU("store:daysLeft", {
-         days: oU
-       })
+       return {
+         GV: UU,
+         selectedItem: null,
+         inventory: null,
+         opWrapper: null,
+         onInventoryUpdate: uU
+       }
```

#### 243. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8879-L8900` → after: `L35053-L35146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35053-L35146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35053-L35146) · [Before (L8879-L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8879-L8900)

```diff
- 
-     function yn(UU) {
-       let {
-         daysLeft: oU,
-         totalDays: yU,
-         urgent: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)(), DU = yU > 0 ? Math.min(1, Math.max(.03, oU / yU)) : 1;
-       return (0, hU.jsxs)("div", {
-         className: VU()("StoreSuperRankMeterArea", {
-           StoreSuperRankMeterUrgent: qU
-         }),
-         children: [(0, hU.jsx)("span", {
-           className: "StoreSuperRankDaysLeft",
- ... (6 more removed lines; see GitHub link above)
+   },
+   41540: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU
+     });
+     var tU = FU(708),
+       aU = FU(221),
+       gU = FU(41547),
+       pU = FU(721),
+       nU = FU(41336),
+       NU = FU(40125),
+       dU = FU(384);
+     class AU {
+       constructor(UU, uU, FU) {
+         this.callbacks = FU, this.XW = void 0, this.playerInventory = void 0, this.zg = null, this.Jg = null, this.Sg = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.XW = UU, this.playerInventory = uU
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8952-L9047` → after: `L35149-L35259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35149-L35259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35149-L35259) · [Before (L8952-L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L8952-L9047)

```diff
-         }), aU && (0, hU.jsx)("div", {
-           className: "StoreGiftRibbon"
-         }), (0, hU.jsxs)("div", {
-           className: "StoreTileContent",
-           children: [ZU && (0, hU.jsx)("span", {
-             className: "StoreChip StoreChipGift",
-             title: GU,
-             children: GU
-           }), (0, hU.jsx)("div", {
-             className: "StoreTileTitle StoreSuperRankTitle",
-             children: (0, hU.jsx)(XU.f, {
-               tierId: (0, EU.k)(FU).id
-             })
-           }), aU && (0, hU.jsx)("div", {
-             className: "StoreTilePitch",
-             children: KU("store:giftPitch", {
- ... (80 more removed lines; see GitHub link above)
+         const WU = this.getFreeSlotBoundIdxs(UU, uU);
+         if (null !== WU) {
+           const UU = pU.amount;
+           return this.setItemAtIdx(WU, {
+             name: pU.name,
+             amount: AU,
+             typeObj: pU.typeObj,
+             attributes: (0, nU.f)(pU.attributes)
+           }), pU.amount -= AU, pU.amount <= 0 && (this.setItemAtIdx(FU, null), pU.amount < 0 && !(this.inCreative && !this.zg && FU >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${AU} ${pU.name} from slot ${FU} that had ${UU} ${p … [truncated]
+             actualMovedAmt: dU,
+             primarySlotIdx: WU
+           }
+         }
+         return this.update(), null === dU ? gU : {
+           actualMovedAmt: dU - AU,
+           primarySlotIdx: oU
+ ... (95 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9049-L9058` → after: `L35261-L35292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35261-L35292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35261-L35292) · [Before (L9049-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9049-L9058)

```diff
-     var pn = yU(4919),
-       mn = yU(4862),
-       Cn = yU(4869);
-     const wn = {
-         common: "StoreCharacterCardCommon",
-         uncommon: "StoreCharacterCardUncommon",
-         rare: "StoreCharacterCardRare",
-         epic: "StoreCharacterCardEpic",
-         legendary: "StoreCharacterCardLegendary",
-         mythic: "StoreCharacterCardMythic"
+   },
+   41780: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => eU,
+       c: () => xU,
+       d: () => KU,
+       g: () => AU,
+       i: () => WU,
+       l: () => oU,
+       n: () => pU
+     });
+     var tU = FU(2358),
+       aU = FU(5185),
+       gU = FU(3516);
+     const pU = 430,
+       nU = .5,
+ ... (16 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9060-L9114` → after: `L35294-L35309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35294-L35309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35294-L35309) · [Before (L9060-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9060-L9114)

```diff
-       Kn = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);
- 
-     function Fn(UU) {
-       var oU;
-       let {
-         tile: yU,
-         design: RU,
-         seasonPass: DU,
-         canGoLive: ZU,
-         live: nU,
-         busy: TU,
-         highlight: PU,
-         onLiveStart: pU,
-         onLiveEnd: mU,
-         onOpen: CU,
-         onAct: wU,
- ... (39 more removed lines; see GitHub link above)
+       eU = {
+         Player: {
+           handler: "Lifeform",
+           meshMetadata: {
+             type: "humanoidMesh",
+             isClientAuth: !0,
+             walkingLegSwingDuration: pU,
+             defaultRotationsPerSecond: .5,
+             childrenNodeParams: [{
+               nodeName: "HeadMesh",
+               softTolerance: AU,
+               hardTolerance: AU,
+               rotationsPerSecond: 1e3
+             }],
+             meshNamesWithVisibleBackFaces: ["HairMesh"],
+             meshNamesWithHairLayer: ["HeadMesh"]
```

#### 247. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9116-L9125` → after: `L35311-L35343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35311-L35343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35311-L35343) · [Before (L9116-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9116-L9125)

```diff
-           children: [(0, hU.jsxs)("div", {
-             className: "StoreCharacterStage",
-             children: [(0, hU.jsx)("div", {
-               className: "StoreCharacterHalo"
-             }), (0, hU.jsx)("div", {
-               className: VU()("StoreCharacterFigure", {
-                 StoreCharacterFigureCovered: HU
-               }),
-               style: {
-                 backgroundImage: `url(${(0,AZ.v)(eU)})`
+           armour: LU
+         },
+         Pig: {
+           handler: "Mob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 160,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: dU
+           }
+         },
+         Cow: {
+           handler: "Mob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+ ... (17 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9127-L9131` → after: `L35345-L35358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35345-L35358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35345-L35358) · [Before (L9127-L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9127-L9131)

```diff
-             }), nU && void 0 !== rU && (0, hU.jsx)(Pn, {
-               character: rU,
-               drawn: HU,
-               onDrawn: () => {
-                 bU(!0)
+             }
+           }
+         },
+         Horse: {
+           handler: "SaddledMob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 390,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: dU,
+             meshGroupsWithDifferentAtlases: {
+               Saddle: {
+                 numTexturesInAtlas: 4
```

#### 249. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9133-L9219` → after: `L35360-L35437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35360-L35437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35360-L35437) · [Before (L9133-L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9133-L9219)

```diff
-             })]
-           }), (0, hU.jsx)("div", {
-             className: "StoreCharacterName",
-             children: null !== (oU = sU.displayName) && void 0 !== oU ? oU : eU
-           }), (0, hU.jsxs)("div", {
-             className: "StoreCharacterTierLine",
-             children: [(0, hU.jsx)(pn.d, {
-               tier: GU
-             }), YU && (0, hU.jsxs)("span", {
-               className: "StoreTierLabel StoreCharacterAnimated",
-               children: [(0, hU.jsx)(kU.c, {
-                 name: "film"
-               }), FU("packPerks:badgeAnimated")]
-             }), null !== DU && (0, Vn.D)(DU, eU) && (0, hU.jsx)("span", {
-               className: "StoreTierLabel StoreCharacterInSeasonPass",
-               children: FU("store:inBlockPass", {
- ... (71 more removed lines; see GitHub link above)
+             }
+           }
+         },
+         Camel: {
+           handler: "SaddledMob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 420,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: dU,
+             meshGroupsWithDifferentAtlases: {
+               Saddle: {
+                 numTexturesInAtlas: 1
+               }
+             }
+ ... (62 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9221-L9222` → after: `L35439-L35541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35439-L35541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35439-L35541) · [Before (L9221-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9221-L9222)

```diff
-           onAct: () => {
-             VU(UU.pack)
+           armour: {
+             atlasTexture: "Gold Watermelon Stag_Armour",
+             numTexturesInAtlas: 1,
+             textureOffsets: {
+               "BackLeftLeg|Armour": 1,
+               "BackRightLeg|Armour": 1,
+               "FrontLeftLeg|Armour": 1,
+               "FrontRightLeg|Armour": 1,
+               "Body|Armour": 0,
+               "Helmet|Armour": 0
+             },
+             isArmourVisibleByDefault: !0
+           }
+         },
+         Gorilla: PU(),
+         Wildcat: {
+ ... (87 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9224-L9228` → after: `L35543-L35795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35543-L35795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35543-L35795) · [Before (L9224-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9224-L9228)

```diff
-           onNeedRecipient: kU
-         }, UU.pack)))
-       })
-     }
-     var sn = yU(36514);
+           armour: LU
+         },
+         67: {
+           handler: "Mob",
+           meshMetadata: {
+             type: "humanoidMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 400,
+             defaultRotationsPerSecond: nU,
+             childrenNodeParams: [{
+               nodeName: "HeadMesh",
+               softTolerance: NU,
+               hardTolerance: NU
+             }]
+           }
+         },
+ ... (237 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9231-L9240` → after: `L35798-L35813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35798-L35813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35798-L35813) · [Before (L9231-L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9231-L9240)

```diff
-       let {
-         title: oU
-       } = UU;
-       return (0, hU.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, hU.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: oU
-         })
-       })
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 430,
+           defaultRotationsPerSecond: .35,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null,
+             rotationsPerSecond: nU
+           }],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 253. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9244-L9258` → after: `L35817-L35837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35817-L35837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35817-L35837) · [Before (L9244-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9244-L9258)

```diff
-       let {
-         mountAtOnce: oU,
-         children: yU
-       } = UU;
-       const RU = (0, qU.useRef)(null),
-         [DU, VU] = (0, qU.useState)(oU),
-         kU = (0, sn.e)();
-       return (0, qU.useLayoutEffect)((() => {
-         const UU = RU.current;
-         UU && UU.getBoundingClientRect().top < UU.parentElement.getBoundingClientRect().bottom && VU(!0)
-       }), []), DU || kU ? (0, hU.jsx)(hU.Fragment, {
-         children: yU
-       }) : (0, hU.jsx)("div", {
-         ref: RU
-       })
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 430,
+           defaultRotationsPerSecond: .35,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: (0, tU.p)(60),
+             hardTolerance: null,
+             rotationsPerSecond: nU
+           }, {
+             nodeName: "LowerBody",
+             softTolerance: (0, tU.p)(60),
+             hardTolerance: null,
+ ... (5 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9262-L9354` → after: `L35841-L35856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35841-L35856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35841-L35856) · [Before (L9262-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9262-L9354)

```diff
-       let {
-         layout: oU,
-         mountAtOnce: yU,
-         bundleGift: RU,
-         superRankTotalDays: DU,
-         busy: VU,
-         highlightItem: kU,
-         onOpen: ZU,
-         onAct: nU,
-         onNeedRecipient: TU,
-         dailyDropTile: PU,
-         dealBanner: pU,
-         rankWearer: mU
-       } = UU;
-       const {
-         t: CU
- ... (77 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 255. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9358-L9378` → after: `L35860-L35875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35860-L35875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35860-L35875) · [Before (L9358-L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9358-L9378)

```diff
-       let {
-         giftName: oU,
-         onChooseRecipient: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return oU ? (0, hU.jsxs)("span", {
-         className: "StoreDetailRecipient",
-         title: qU("store:giftFor", {
-           name: oU
-         }),
-         children: [eZ.e, " ", qU("store:giftFor", {
-           name: oU
-         })]
-       }) : (0, hU.jsxs)("div", {
- ... (5 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 256. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9382-L9386` → after: `L35879-L35897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35879-L35897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35879-L35897) · [Before (L9382-L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9382-L9386)

```diff
-       return (0, EU.e)(Date.now()) ? (0, hU.jsx)(Qn, {
-         ...UU
-       }) : (0, hU.jsx)(Yn, {
-         ...UU
-       })
+       return {
+         handler: "CollaredMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: dU,
+           meshGroupsWithDifferentAtlases: {
+             Collar: {
+               numTexturesInAtlas: "default"
+             }
+           },
+           lifeformTypeForModelOverride: UU,
+           heldItemPositionParams: {
+             itemOffset: [0, -.1, 0]
+ ... (3 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9390-L9437` → after: `L35901-L35919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35901-L35919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35901-L35919) · [Before (L9390-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9390-L9437)

```diff
-       let {
-         state: oU,
-         wearer: yU,
-         mode: qU,
-         giftName: RU,
-         busy: DU,
-         highlight: VU,
-         purchaseError: kU,
-         onBack: ZU,
-         onChooseRecipient: nU,
-         onAct: TU
-       } = UU;
-       const {
-         t: PU
-       } = (0, MU.J)(), pU = to("gift" !== qU);
-       return (0, hU.jsx)(cZ, {
- ... (32 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: dU,
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           },
+           heldItemPositionParams: {
+             rotation: [0, Math.PI, 0]
+ ... (3 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9441-L9488` → after: `L35923-L35938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35923-L35938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35923-L35938) · [Before (L9441-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9441-L9488)

```diff
-       let {
-         state: oU,
-         daysLeft: yU,
-         wearer: RU,
-         mode: DU,
-         giftName: VU,
-         busy: kU,
-         highlight: ZU,
-         purchaseError: nU,
-         onBack: TU,
-         onChooseRecipient: PU,
-         onAct: pU
-       } = UU;
-       const {
-         t: mU
-       } = (0, MU.J)(), CU = Date.now(), wU = "gift" !== DU, KU = wU && "subscribed" === oU, FU = wU && !KU && "pending" !== oU && (0, no.subscriptionsSold)(), [eU, lU] = (0, qU.useState)(!0);
- ... (32 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: dU,
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           }
+         }
+       }
```

#### 259. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9494-L9540` → after: `L35942-L35964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35942-L35964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35942-L35964) · [Before (L9494-L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9494-L9540)

```diff
-       let {
-         state: oU,
-         view: yU,
-         claiming: RU,
-         onOpen: DU
-       } = UU;
-       const {
-         t: kU
-       } = (0, MU.J)(), TU = (0, qU.useRef)(null), PU = "ready" === yU.kind;
-       return (0, Zn.b)(TU, PU), (0, hU.jsxs)("div", {
-         ref: TU,
-         className: VU()("DailyDropTile", {
-           DailyDropTileReady: PU
-         }),
-         children: [PU && (0, hU.jsx)(ZU.e, {
-           top: "0.25rem",
- ... (31 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 390,
+           defaultRotationsPerSecond: nU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: AU,
+             hardTolerance: null
+           }],
+           heldItemPositionParams: {
+             itemOffset: [0, .3, 0]
+           },
+           lifeformTypeForModelOverride: UU,
+ ... (7 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9542-L9544` → after: `L35966-L36570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35966-L36570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L35966-L36570) · [Before (L9542-L9544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9542-L9544)

```diff
-     var xn = yU(3444),
-       Nn = yU(2649);
-     const zn = Math.PI / 180;
+   },
+   41784: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => xU
+     });
+     var tU = FU(221),
+       aU = FU(40967);
+     const gU = 1.2,
+       pU = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+ ... (589 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9547-L9569` → after: `L36573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L36573) · [Before (L9547-L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9547-L9569)

```diff
-       return UU / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
-     }
- 
-     function tn(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
-       const qU = (UU / (2 * Math.PI / yU) % yU + yU) % yU;
-       let RU = null,
-         DU = 1 / 0;
-       for (let VU = 0; VU < yU; VU++) {
-         if (!oU[VU]) continue;
-         const UU = Math.abs(VU - qU),
-           kU = Math.min(UU, yU - UU);
-         kU < DU && (RU = VU, DU = kU)
-       }
-       return RU
-     }
- ... (7 more removed lines; see GitHub link above)
+       return KU[UU]
```

#### 262. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9571` → after: `L36575-L36598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36575-L36598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L36575-L36598) · [Before (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9571)

```diff
-     const Ln = 32;
+   },
+   40475: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => aU
+     });
+     const tU = [{
+       nodeName: "TorsoNode",
+       children: ["BodyMesh", {
+         nodeName: "Head",
+         collapsesTo: "HeadMesh"
+       }, {
+         nodeName: "LeftArm",
+         collapsesTo: "ArmLeftMesh"
+       }, {
+         nodeName: "RightArm",
+         collapsesTo: "ArmRightMesh"
+ ... (8 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9574-L9587` → after: `L36601-L36602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36601-L36602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L36601-L36602) · [Before (L9574-L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9574-L9587)

```diff
-       if (0 === UU.width || 0 === UU.height) return !0;
-       const oU = document.createElement("canvas");
-       oU.width = Ln, oU.height = Ln;
-       const yU = oU.getContext("2d", {
-         willReadFrequently: !0
-       });
-       if (!yU) return !0;
-       yU.drawImage(UU, 0, 0, Ln, Ln);
-       const {
-         data: qU
-       } = yU.getImageData(0, 0, Ln, Ln);
-       for (let RU = 3; RU < qU.length; RU += 4)
-         if (qU[RU] > 0) return !1;
-       return !0
+       var uU;
+       return null !== (uU = pU[UU]) && void 0 !== uU ? uU : null
```

#### 264. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9591-L9630` → after: `L36657-L36659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36657-L36659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L36657-L36659) · [Before (L9591-L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9591-L9630)

```diff
-       UU.width = 0, UU.height = 0
-     }
- 
-     function jn() {
-       return "hidden" === document.visibilityState
-     }
-     async function Sn(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
-       for (;;) {
-         await (jn() ? new Promise((UU => {
-           const oU = () => {
-             jn() || (document.removeEventListener("visibilitychange", oU), UU())
-           };
-           document.addEventListener("visibilitychange", oU)
-         })) : Promise.resolve());
-         const yU = Math.min(oU(), 1e3);
- ... (24 more removed lines; see GitHub link above)
+       const uU = {};
+       for (const FU of UU) NU(FU, uU);
+       return uU
```

#### 265. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9634-L9635` → after: `L36663-L36668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36663-L36668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L36663-L36668) · [Before (L9634-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9634-L9635)

```diff
-       let {
-         cosmetics: oU
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       if ("string" === typeof UU) return;
+       const {
+         nodeName: FU,
+         collapsesTo: tU,
+         children: aU
```

#### 266. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9637-L9642` → after: `L36670-L36671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36670-L36671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L36670-L36671) · [Before (L9637-L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9637-L9642)

```diff
-       return (0, hU.jsx)("div", {
-         className: "DailyDropRevealHead",
-         children: (0, hU.jsx)(bZ.b, {
-           cosmetics: oU
-         })
-       })
+       if (tU && (uU[FU] = tU), aU)
+         for (const gU of aU) NU(gU, uU)
```

#### 267. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9644-L9684` → after: `L36673-L37376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36673-L37376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L36673-L37376) · [Before (L9644-L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9644-L9684)

```diff
- 
-     function Xn(UU) {
-       let {
-         worn: oU,
-         hR: yU,
-         PR: RU,
-         prompting: DU,
-         className: ZU
-       } = UU;
-       const {
-         t: nU
-       } = (0, MU.J)(), TU = (0, qU.useRef)(null), [PU, pU] = (0, qU.useState)(null), [mU, CU] = (0, qU.useState)(!1), [wU, KU] = (0, qU.useState)(!1), FU = (0, qU.useRef)([]), eU = (0, qU.useRef)(null), lU = (0, qU.useRef)(0), sU = (0, qU.useRef)(null), rU = (0, qU.useRef)(!0), a … [truncated]
-         const UU = eU.current,
-           oU = FU.current,
-           yU = tn(lU.current, oU),
-           qU = null === yU ? null : oU[yU],
- ... (25 more removed lines; see GitHub link above)
+   },
+   41777: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => aU
+     });
+     const tU = {
+       Pig: {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         }
+       },
+       Cow: {
+         default: {
+           atlasIdx1: 0,
+ ... (688 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9811-L9870` → after: `L37379-L37383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37379-L37383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37379-L37383) · [Before (L9811-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9811-L9870)

```diff
-       Wn = {
-         opening: 900,
-         shrinking: 700
-       };
- 
-     function cn(UU) {
-       let {
-         drop: oU,
-         onClose: yU
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)(), {
-         userContext: DU
-       } = (0, KU.c)(), {
-         state: ZU,
- ... (44 more removed lines; see GitHub link above)
+       "Lil Knight": {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
```

#### 269. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L9872-L10073` → after: `L37385-L37453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37385-L37453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37385-L37453) · [Before (L9872-L10073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L9872-L10073)

```diff
-       }), [PU]);
-       const AU = RU(`dailyDrop:kind_${CU.hR}`),
-         HU = ZU && RU("dailyDrop:collected", {
-           count: ZU.collected.length,
-           total: ZU.total
-         }),
-         bU = "revealed" === PU || "shrinking" === PU,
-         xU = "equip" !== PU && "remind" !== PU;
-       return (0, hU.jsx)(lV.e, {
-         className: "DailyDropRevealScreen",
-         close: "remind" === PU ? () => {
-           QU(!1)
-         } : yU,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         children: (0, hU.jsxs)("div", {
- ... (186 more removed lines; see GitHub link above)
+       },
+       "Glass Gremlin": {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         }
+       },
+       "Glass Bro": {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         }
+       },
+       "Lord Vulcan": {
+ ... (53 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10093` → after: `L37456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37456) · [Before (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10093)

```diff
-     }
+     };
```

#### 271. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10095-L10108` → after: `L37458-L37459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37458-L37459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37458-L37459) · [Before (L10095-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10095-L10108)

```diff
-     function UT(UU) {
-       let {
-         show: oU
-       } = UU;
-       const yU = fn(oU, oU);
-       return (0, zo.H)(oU && yU.shown, (0, zo.K)(), (UU => {
-         (0, Yy.q)("daily_drop.store_only_open", UU)
-       })), oU && yU.shown ? (0, hU.jsxs)("div", {
-         className: "Store StoreDailyDropOnly",
-         children: [yU.claimFailed, yU.tile && (0, hU.jsx)("div", {
-           className: "StoreDailyDropOnlyTile",
-           children: yU.tile
-         }), yU.reveal]
-       }) : null
+     function aU(UU, uU) {
+       return tU[UU][uU]
```

#### 272. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10110-L10113` → after: `L37461-L37478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37461-L37478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37461-L37478) · [Before (L10110-L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10110-L10113)

```diff
-     var oT = yU(4003),
-       yT = yU(4786),
-       qT = yU(36516),
-       RT = yU(36523);
+   },
+   41480: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = ["head", "body", "shoes", "legs", "eyebrows", "eyes", "skin"]
+   },
+   40984: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => NU,
+       h: () => wU,
+       i: () => MU
+     });
+     var tU = FU(221),
+       aU = FU(11314),
+       gU = FU(11335),
+ ... (2 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10115-L10164` → after: `L37480-L37539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37480-L37539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37480-L37539) · [Before (L10115-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10115-L10164)

```diff
-     function DT(UU) {
-       let {
-         view: oU,
-         highlight: yU,
-         scrollSignal: RU,
-         onScrolledIntoView: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, MU.J)(), {
-         purchaseUnderWay: kU,
-         notice: ZU,
-         needsLogin: nU,
-         buyPack: TU
-       } = (0, RT.c)("banner");
-       (0, oT.S)(oU.arm, "banner");
- ... (34 more removed lines; see GitHub link above)
+     function NU(UU, uU) {
+       const FU = [0, 0, 0];
+       return (0, pU.f)((tU => {
+         const aU = uU(),
+           gU = UU();
+         return tU === gU.Gy.I6(gU.pY) ? function(UU, uU) {
+           const FU = RU(UU, uU);
+           for (let tU = 0; tU < FU.length; tU++) {
+             const uU = FU[tU];
+             if (!UU.nUU(uU[0], uU[1], uU[2])) return !0
+           }
+           return !1
+         }(aU, tU) : (FU[0] = Math.floor((tU.ZW.base[0] + tU.ZW.max[0]) / 2), FU[1] = Math.floor(tU.ZW.base[1]), FU[2] = Math.floor((tU.ZW.base[2] + tU.ZW.max[2]) / 2), aU.TUU(FU, FU), !aU.nUU(FU[0], FU[1], FU[2]))
+       }), "client")
+     }
+     const dU = .05,
+ ... (44 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10167-L10195` → after: `L37542-L37543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37542-L37543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37542-L37543) · [Before (L10167-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10167-L10195)

```diff
-       let {
-         wallet: oU,
-         close: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return (0, hU.jsxs)("div", {
-         className: "NewPlayerDealGiftNotice",
-         children: [(0, hU.jsxs)("div", {
-           className: "NewPlayerDealGiftNoticeRows",
-           children: [(0, hU.jsx)("span", {
-             children: qU("newPlayerDeal:giftable")
-           }), (0, hU.jsx)(VT.c, {
-             amount: (0, qo.c)(oU)
-           }), (0, hU.jsx)("span", {
- ... (13 more removed lines; see GitHub link above)
+       const uU = JU[UU];
+       return 1 === uU || 2 === uU ? 1 === uU : "trapdoor" === aU.j[UU].model
```

#### 275. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10199-L10206` → after: `L37547-L37556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37547-L37556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37547-L37556) · [Before (L10199-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10199-L10206)

```diff
-       yo.NotificationProvider.showCustomPopup({
-         body: oU => (0, hU.jsx)(MT, {
-           wallet: UU,
-           close: oU
-         }),
-         middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
-         disableExitButton: !0
-       })
+       const uU = UU.Co;
+       hU = uU;
+       const FU = PU.length;
+       EU = new Uint8Array(FU), yU = new Int32Array(FU), cU = new Int8Array(FU), zU = new Uint8Array(FU);
+       for (let tU = 0; tU < FU; tU++) {
+         if (0 !== tU && void 0 === uU.metadatas[tU]) continue;
+         const FU = UU.getMetaInfo(tU),
+           aU = null === FU || void 0 === FU ? void 0 : FU.rot;
+         FU && Number.isInteger(FU.rootId) && !(Math.abs(FU.rootId) > 2147483647) && (null == aU || Number.isInteger(aU) && aU >= 0 && aU <= 127) && (EU[tU] = 1, yU[tU] = FU.rootId, cU[tU] = null !== aU && void 0 !== aU ? aU : 0, zU[tU] = FU.open ? 1 : 0)
+       }
```

#### 276. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10208-L10211` → after: `L37558-L37575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37558-L37575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37558-L37575) · [Before (L10208-L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10208-L10211)

```diff
-     const nT = {
-       kind: "board"
-     };
-     let TT = !1;
+     const jU = [!1, !1, !1],
+       QU = [0, 0, 0],
+       rU = [0, 0, 0],
+       IU = [0, 0, 0],
+       kU = [0, 0, 0],
+       BU = {
+         onLadder: !1,
+         goingUpLadderOnAxis: rU,
+         currentCeilingClimbable: 0,
+         collidingOnAxis: jU,
+         bounceOnAxisIds: QU,
+         inCobweb: !1,
+         inFluid: !1,
+         inJumpPad: !1,
+         jumpPadLaunchVelocity: 0,
+         onConveyor: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10213-L10338` → after: `L37577-L37617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37577-L37617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37577-L37617) · [Before (L10213-L10338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10213-L10338)

```diff
-     function hT(UU) {
-       return "found" === UU.status || "error" === UU.status && "store:giftRecipientLookupFailed" === UU.error ? UU.name : null
-     }(0, zo.x)(Go.prefetchBillingOfferings);
-     const PT = (0, qU.memo)((function(UU) {
-       var oU;
-       let {
-         show: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), {
-         userContext: kU
-       } = (0, KU.c)(), ZU = (0, no.usePurchasesAllowed)(), nU = kU !== xU.NULL_USER_CONTEXT, TU = aZ(kU, RU), [PU, pU] = (0, eU.c)(), {
-         page: mU,
-         urlMode: CU,
-         goTo: wU
- ... (110 more removed lines; see GitHub link above)
+     function MU(UU, uU, FU) {
+       UU.Co !== hU && ZU(UU);
+       const aU = UU.XW.Gy.sUU(uU).TtU,
+         gU = UU.getPlayerReader(uU),
+         pU = RU(UU, FU, AU, dU),
+         nU = UU.TUU(aU, IU),
+         NU = nU[0],
+         oU = nU[1],
+         WU = nU[2],
+         KU = oU + tU.e.Eb,
+         xU = .5 * (FU.ZW.max[0] - FU.ZW.base[0]),
+         LU = 1e-4,
+         qU = xU - LU,
+         JU = xU + .25,
+         MU = xU + AU;
+       let XU = 0,
+ ... (25 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10340-L10512` → after: `L37619-L37624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37619-L37624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37619-L37624) · [Before (L10340-L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10340-L10512)

```diff
-       }), [bU]);
-       const iU = kU.superRankInfo,
-         fU = kU.getOwnedCosmeticPacks(),
-         Uo = (0, eZ.o)(TU.query),
-         oo = (0, eZ.f)({
-           mode: Uo,
-           playerKnown: nU,
-           superRankInfo: iU,
-           soldTierId: (0, XU.t)(Date.now()).product.tierId,
-           now: Date.now(),
-           ownedPacks: fU,
-           packs: PZ.p,
-           recipient: TU.recipient
-         }),
-         yo = kU.isLoggedIn();
-       (0, qU.useEffect)((() => {
- ... (157 more removed lines; see GitHub link above)
+         if (hU & GU.jumpPad) {
+           YU = !0;
+           const UU = oU - AU;
+           if (UU >= 0 && UU < bU) {
+             const UU = eU[vU];
+             UU > VU && (VU = UU)
```

#### 279. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10514-L10604` → after: `L37626-L37655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37626-L37655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37626-L37655) · [Before (L10514-L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10514-L10604)

```diff
-         })
-       }) : (0, hU.jsxs)("div", {
-         ref: IU,
-         className: ro,
-         onScroll: UU => {
-           jU.current = UU.currentTarget.scrollTop
-         },
-         children: [(0, hU.jsx)("div", {
-           className: "StoreTopRow",
-           children: (0, hU.jsx)(tZ, {
-             selfName: nU ? kU.getPlayerName() : "",
-             giftRecipient: TU,
-             suggestionsVersion: null !== (oU = null === bU || void 0 === bU ? void 0 : bU.seq) && void 0 !== oU ? oU : 0,
-             pulseSignal: OU,
-             disabled: wo || !nU
-           })
- ... (75 more removed lines; see GitHub link above)
+         }
+         if (hU & GU.conveyor && !Uu) {
+           Math.abs(oU - (AU + iU[vU])) < sU && !(NU - qU > dU + 1 || NU + qU < dU || WU - qU > CU + 1 || WU + qU < CU) && (DU = vU, Uu = Math.floor(NU) === dU && Math.floor(WU) === CU)
+         }
+         if (ZU) {
+           let uU, tU, aU;
+           if (1 === EU[vU]) uU = yU[vU], tU = cU[vU], aU = 1 === zU[vU];
+           else {
+             const FU = UU.getMetaInfo(vU);
+             uU = FU.rootId, tU = FU.rot, aU = !!FU.open
+           }
+           const gU = PU[uU];
+           if (hU & GU.ceilingClimbable || gU & GU.ceilingClimbable) {
+             const UU = Math.abs(NU - (dU + .5)),
+               FU = Math.abs(oU - (AU + .5)),
+               tU = Math.abs(WU - (CU + .5));
+ ... (14 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10606-L10610` → after: `L37657-L37663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37657-L37663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37657-L37663) · [Before (L10606-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10606-L10610)

```diff
-     function NT(UU) {
-       let {
-         show: oU
-       } = UU;
-       return oU ? (0, hU.jsx)(zT, {}) : null
+     function RU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const aU = uU.ZW.base,
+         gU = uU.ZW.max,
+         pU = XU;
+       return pU[0] = aU[0] - FU, pU[1] = aU[1] - tU, pU[2] = aU[2] - FU, pU[3] = gU[0] + FU, pU[4] = gU[1] + tU, pU[5] = gU[2] + FU, HU(UU.XW, pU)
```

#### 281. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10613-L10862` → after: `L37670-L37692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37670-L37692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37670-L37692) · [Before (L10613-L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10613-L10862)

```diff
-     function zT() {
-       const {
-         t: UU
-       } = (0, MU.J)(), {
-         followsLeader: oU
-       } = (0, KT.f)(), {
-         loading: yU,
-         friends: RU,
-         requests: DU,
-         invites: ZU,
-         sameNetwork: TU
-       } = (0, ro.m)(), {
-         userContext: PU
-       } = (0, KU.c)(), {
-         hideSocialLocationFrom: pU
-       } = (0, YU.q)(["hideSocialLocationFrom"]), mU = xT.j && (0, go.o)(pU), [CU, wU] = (0, qU.useState)(bT.l);
- ... (234 more removed lines; see GitHub link above)
+     function HU(UU, uU) {
+       const FU = UU.aK;
+       let tU = 0;
+       const aU = uu(uU),
+         gU = FU[0],
+         pU = FU[1],
+         nU = FU[2],
+         NU = Math.floor(uU[1] + pU),
+         dU = Math.floor(uU[4] + pU),
+         AU = Math.floor(uU[1] + .5 * (uU[4] - uU[1]) + pU),
+         oU = AU !== NU && AU !== dU;
+       for (let WU = 0; WU < 4; WU++) {
+         const UU = aU[WU],
+           uU = UU[0],
+           FU = UU[1],
+           pU = fU[WU],
+ ... (7 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10864-L10870` → after: `L37694-L37746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37694-L37746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37694-L37746) · [Before (L10864-L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10864-L10870)

```diff
-     var vT = yU(3953),
-       tT = yU(5549),
-       gT = yU(5495),
-       LT = yU(36526),
-       IT = yU(1429),
-       BT = yU(4338),
-       jT = yU(5497);
+     const mU = [];
+ 
+     function wU(UU, uU, FU) {
+       const tU = FU ? [] : mU;
+       return function(UU, uU, FU, tU) {
+         var aU;
+         const gU = UU.Gy.sUU(uU),
+           pU = UU.Gy.I6(uU);
+         if (!pU || pU.resting[1] >= 0) return tU && (tU.length = 0), FU ? [] : (VU.length = 0, VU);
+         const nU = gU.vgU,
+           NU = null !== (aU = gU.aK) && void 0 !== aU ? aU : UU.aK,
+           dU = FU ? [] : VU;
+         let AU = 0;
+         const oU = uu(nU);
+         for (let xU = 0; xU < 4; xU++) {
+           const uU = FU ? [] : YU[xU],
+ ... (37 more added lines; see GitHub link above)
```

#### 283. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10873-L10891` → after: `L37749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37749) · [Before (L10873-L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10873-L10891)

```diff
-       let {
-         count: oU,
-         claiming: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)();
-       return 0 === oU ? null : (0, hU.jsx)(nU.l, {
-         className: "SeasonPassClaimAllButton",
-         loading: yU,
-         onClick: () => {
-           gT.d.claimAll().catch((UU => {
-             console.error("Failed to claim all season pass rewards", UU)
-           }))
-         },
-         children: qU("seasonPass:claimAll", {
- ... (3 more removed lines; see GitHub link above)
+       return Uu[0][0] = UU[3], Uu[0][1] = UU[2], Uu[1][0] = UU[0], Uu[1][1] = UU[2], Uu[2][0] = UU[3], Uu[2][1] = UU[5], Uu[3][0] = UU[0], Uu[3][1] = UU[5], Uu
```

#### 284. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10895-L11005` → after: `L37774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37774) · [Before (L10895-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L10895-L11005)

```diff
-       let {
-         view: oU,
-         claiming: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, MU.J)(), {
-         userContext: RU
-       } = (0, KU.c)(), {
-         config: DU,
-         state: VU,
-         tier: ZU,
-         xpIntoTier: nU,
-         xpForNextTier: TU
-       } = oU, PU = Date.now(), pU = (0, jT.j)(oU, PU), mU = ZU >= DU.tierCount, CU = pU && !mU && TU > 0, wU = TU > 0 && !mU ? Math.min(100, nU / TU * 100) : 100, FU = null !== oU.xpBoost && oU.xpBoost.endsAtMs > PU ? oU.xpBoost : null;
-       return (0, hU.jsxs)("header", {
- ... (95 more removed lines; see GitHub link above)
+       return Math.floor(UU).toLocaleString("en-US")
```

#### 285. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11007-L11015` → after: `L37776-L37782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37776-L37782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37776-L37782) · [Before (L11007-L11015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11007-L11015)

```diff
-     var uT = yU(5551),
-       XT = yU(4292),
-       ET = yU(4361),
-       WT = yU(5414),
-       cT = yU(4900),
-       iT = yU(4904),
-       fT = yU(36534),
-       Uh = yU(36540),
-       oh = yU(36546);
+     const gU = 2e3,
+       pU = .005,
+       nU = .001,
+       NU = 2,
+       dU = "Fluid Tank",
+       AU = "Coolant Mixer",
+       oU = 144;
```

#### 286. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11018-L11041` → after: `L37785-L37796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37785-L37796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37785-L37796) · [Before (L11018-L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11018-L11041)

```diff
-       let {
-         reward: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), {
-         userContext: qU
-       } = (0, KU.c)(), RU = (0, wU.c)(), DU = qU.getOwnedCosmeticPacks(), VU = (0, Vn.v)(oU);
-       if ("cosmetic" !== oU.kind || null === oU.pack || !DU.includes(oU.pack) || null === VU) return null;
-       if (0 === Object.keys(VU.cosmetics).length) return null;
-       const ZU = (0, oh.f)(qU.dailyDrop, DU),
-         TU = (0, Uh.j)(VU.cosmetics, qU.getPlayerCosmetics(), DU, ((UU, oU) => (0, oh.j)(ZU, UU, oU))),
-         PU = 0 === TU.length;
-       return (0, hU.jsxs)(nU.e, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: PU,
- ... (8 more removed lines; see GitHub link above)
+       const uU = UU.split("|")[0];
+       return (0, tU.j)(uU) ? uU === tU.c ? "cryo" : "water" : null
+     }
+     const KU = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       xU = 63;
```

#### 287. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11043-L11070` → after: `L37798-L37816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37798-L37816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37798-L37816) · [Before (L11043-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11043-L11070)

```diff
-     function qh(UU, oU, yU, qU) {
-       const RU = (0, hU.jsxs)(hU.Fragment, {
-         children: [(0, hU.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, hU.jsx)(uT.b, {
-             reward: oU
-           })
-         }), (0, hU.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, hU.jsx)("b", {
-             children: UU("seasonPass:skipCardTitle", {
-               tier: yU
-             })
-           }), (0, hU.jsx)("span", {
-             children: UU("seasonPass:skipCardDetail", {
-               reward: (0, Vn.n)(oU, UU)
- ... (12 more removed lines; see GitHub link above)
+     function LU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const FU = uU ? function(UU, uU, FU) {
+         const tU = KU.findIndex((tU => {
+           let [aU, gU, pU] = tU;
+           return aU === UU && gU === uU && pU === FU
+         }));
+         return tU < 0 ? 0 : 1 << tU
+       }(uU[0], uU[1], uU[2]) : 0;
+       return "maker" === UU ? {
+         kind: UU,
+         faces: FU
+       } : "user" === UU ? {
+         kind: UU,
+         faces: xU & ~FU
+       } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11074-L11156` → after: `L37820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37820) · [Before (L11074-L11156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11074-L11156)

```diff
-       let {
-         reward: oU,
-         rewardKey: yU,
-         tileState: RU,
-         claiming: DU,
-         hasHyperRank: VU,
-         skipPrice: ZU,
-         confirmedSkipPrice: TU,
-         onClaim: PU,
-         closePreview: pU,
-         reopenPreview: mU
-       } = UU;
-       const {
-         t: CU
-       } = (0, MU.J)(), wU = (0, no.usePurchasesAllowed)(), [KU, FU] = (0, qU.useState)(!1), [eU, lU] = (0, qU.useState)(null), sU = (0, qU.useRef)(!1), rU = (0, qU.useRef)(!0), {
-         tier: aU
- ... (67 more removed lines; see GitHub link above)
+       return "pipe" === UU || "tank" === UU || "maker" === UU
```

#### 289. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11158` → after: `L37822-L37879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37822-L37879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37822-L37879) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11158)

```diff
-     let Vh = null;
+ 
+     function bU(UU, uU, FU) {
+       return 0 !== (UU.faces & 1 << FU) && 0 !== (uU.faces & 1 << (1 ^ FU)) && (eU(UU.kind) || eU(uU.kind))
+     }
+     const qU = (UU, uU, FU, tU) => ({
+         input: UU,
+         inputAmount: tU,
+         output: uU,
+         outputAmount: FU
+       }),
+       CU = {
+         Condenser: {
+           kind: "Condenser",
+           opMs: 2e3,
+           inputSlot: null,
+           fuelSlot: null,
+ ... (42 more added lines; see GitHub link above)
```

#### 290. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11161-L11171` → after: `L37882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37882) · [Before (L11161-L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11161-L11171)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const qU = yo.NotificationProvider.showCustomPopup({
-         body: (0, hU.jsx)(nh, {
-           reward: UU,
-           rewardKey: oU,
-           confirmedSkipPrice: yU
-         })
-       });
-       Vh = qU, qU.getResult().finally((() => {
-         Vh === qU && (Vh = null)
-       }))
+       return 1e3 * (null !== uU && void 0 !== uU ? uU : 0) / UU.opMs
```

#### 291. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11174-L11176` → after: `L37885-L37888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37885-L37888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37885-L37888) · [Before (L11174-L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11174-L11176)

```diff
-     function Mh() {
-       var UU;
-       null === (UU = Vh) || void 0 === UU || UU.tearDownNotification()
+     function iU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const FU = vU(CU["Coolant Mixer"], oU) * uU;
+       return UU <= 0 ? 0 : Math.ceil(UU / FU - 1e-9)
```

#### 292. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11179-L11268` → after: `L37898-L38054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37898-L38054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L37898-L38054) · [Before (L11179-L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11179-L11268)

```diff
-       claimed: "check",
-       claimable: "gift",
-       needsHyper: "lock",
-       locked: "lock"
-     };
- 
-     function nh(UU) {
-       var oU;
-       let {
-         reward: yU,
-         rewardKey: qU,
-         confirmedSkipPrice: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, MU.J)(), {
- ... (74 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (141 more added lines; see GitHub link above)
```

#### 293. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11271-L11287` → after: `L38064-L38080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38064-L38080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38064-L38080) · [Before (L11271-L11287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11271-L11287)

```diff
-     function Th(UU, oU, yU, qU) {
-       let {
-         tier: RU,
-         track: DU
-       } = yU;
-       const VU = "hyper" === DU && !oU.state.hasHyperRank;
-       switch (qU) {
-         case "claimed":
-           return UU("seasonPass:claimed");
-         case "claimable":
-           return UU("seasonPass:previewClaimable");
-         case "needsHyper":
-           return UU("seasonPass:previewNeedsHyper");
-         default:
-           return (0, jT.j)(oU) ? UU(VU ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: RU
- ... (1 more removed lines; see GitHub link above)
+     function aU(UU, uU) {
+       const FU = {
+           rock: "stone",
+           wood: "wood",
+           granule: "gravel",
+           cuttable: "grass",
+           none1: "glass",
+           none2: "sand",
+           none3: "snow",
+           none4: "cloth"
+         },
+         aU = tU.j[UU].soundType,
+         gU = uU ? "break" : "place";
+       if (void 0 !== (null === aU || void 0 === aU ? void 0 : aU[gU])) return aU[gU];
+       {
+         const aU = tU.j[UU].harvestType;
+ ... (1 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11290-L11320` → after: `L38083-L38145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38083-L38145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38083-L38145) · [Before (L11290-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11290-L11320)

```diff
- 
-     function hh(UU) {
-       let {
-         reward: oU
-       } = UU;
-       const {
-         userContext: yU
-       } = (0, KU.c)(), RU = (0, qU.useRef)(null), {
-         previewEmote: DU,
-         playEmote: VU
-       } = (0, iT.d)(), kU = (0, qU.useMemo)((() => (0, Vn.v)(oU)), [oU]), MU = kU.emote;
-       return (0, hU.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, hU.jsx)(qU.Suspense, {
-           fallback: (0, hU.jsx)(JU.b, {}),
-           children: (0, hU.jsx)(hn.e, {
- ... (15 more removed lines; see GitHub link above)
+     const gU = {
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
+     }
+   },
+   40868: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU,
+       d: () => aU,
+       f: () => NU,
+       i: () => nU,
+       m: () => pU,
+       n: () => gU
+ ... (47 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11323-L11354` → after: `L38148-L38153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38148-L38153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38148-L38153) · [Before (L11323-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11323-L11354)

```diff
-     function Ph(UU) {
-       let {
-         waitingCount: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)();
-       return (0, no.usePurchasesAllowed)(), (0, Zo.j)(), (0, Sk.m)() ? (0, hU.jsxs)("div", {
-         className: "SeasonPassHyperUpsell",
-         children: [oU > 0 && (0, hU.jsx)("span", {
-           className: "SeasonPassHyperUpsellText",
-           children: 1 === oU ? yU("seasonPass:hyperRewardWaiting") : yU("seasonPass:hyperRewardsWaiting", {
-             count: oU
-           })
-         }), (0, hU.jsxs)("span", {
-           className: "SeasonPassHyperUpsellButtonWrapper",
- ... (16 more removed lines; see GitHub link above)
+     function pU(UU, uU) {
+       return {
+         still: nU(UU),
+         timeless: NU(UU),
+         standsAfterSeconds: dU(UU, uU)
+       }
```

#### 296. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11358-L11408` → after: `L38157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38157) · [Before (L11358-L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11358-L11408)

```diff
-       let {
-         view: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, MU.J)(), {
-         config: RU,
-         state: DU
-       } = oU, VU = RU.tierCount, kU = (0, jT.j)(oU) ? (0, ET.f)(RU, DU.xp, VU) : null, [ZU, TU] = (0, qU.useState)(null), PU = (0, qU.useRef)(!0);
-       if ((0, qU.useEffect)((() => (PU.current = !0, () => {
-           PU.current = !1
-         })), []), null === kU && null === ZU) return null;
-       return (0, hU.jsx)("div", {
-         className: "SeasonPassTrackUnlockAll",
-         children: (0, hU.jsx)(FT.h, {
-           tooltipInner: (0, hU.jsx)("div", {
- ... (35 more removed lines; see GitHub link above)
+       return 0 === UU.startDelaySeconds && null === UU.animTimeUpdate && null !== WU(UU.blendWeight) && UU.bones.every((UU => oU(UU.rotation) && oU(UU.position) && oU(UU.scale)))
```

#### 297. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11413-L11527` → after: `L38161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38161) · [Before (L11413-L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11413-L11527)

```diff
-       var oU, yU;
-       let {
-         view: RU,
-         claimingKeys: DU,
-         hyperWaitingCount: kU,
-         onClaim: ZU
-       } = UU;
-       const {
-         t: nU
-       } = (0, MU.J)(), TU = (0, qU.useRef)(null), PU = (0, qU.useRef)(null);
-       (0, Zn.b)(PU);
-       const {
-         config: pU,
-         tier: mU,
-         xpIntoTier: CU,
-         xpForNextTier: wU,
- ... (99 more removed lines; see GitHub link above)
+       return !AU(UU, (UU => UU.readsClock))
```

#### 298. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11598` → after: `L38165-L38168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38165-L38168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38165-L38168) · [Before (L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11598)

```diff
-       return UU ? null : "claimed" === oU ? "bolt" : "padlock"
+       if (UU.loop === tU.k.Loop || null !== UU.animTimeUpdate) return 1 / 0;
+       if (UU.loop === tU.k.Hold && UU.lengthSeconds > 0) return UU.startDelaySeconds + UU.lengthSeconds;
+       const FU = AU(UU, (UU => UU.readsAnimTime));
+       return FU ? 1 / 0 : UU.startDelaySeconds + uU + 2 * tU.l
```

#### 299. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11601-L11645` → after: `L38171-L38173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38171-L38173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38171-L38173) · [Before (L11601-L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11601-L11645)

```diff
-     function Fh(UU) {
-       let {
-         tier: oU,
-         track: yU,
-         reward: qU,
-         tileState: RU,
-         claiming: DU,
-         ownedSuperGems: VU,
-         hyperMark: kU,
-         final: ZU,
-         onClaim: nU
-       } = UU;
-       const {
-         t: TU
-       } = (0, MU.J)();
-       return qU ? (0, hU.jsx)("div", {
- ... (29 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       const FU = UU => "number" !== typeof UU && uU(UU);
+       return FU(UU.blendWeight) || UU.bones.some((UU => [UU.rotation, UU.position, UU.scale].some((UU => null !== UU && UU.keyframes.some((UU => [0, 1, 2].some((uU => FU(UU.pre[uU]) || FU(UU.post[uU])))))))))
```

#### 300. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11649-L11652` → after: `L38177-L38186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38177-L38186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38177-L38186) · [Before (L11649-L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11649-L11652)

```diff
-       let {
-         show: oU
-       } = UU;
-       return oU ? (0, hU.jsx)(lh, {}) : null
+       var uU;
+       if (null === UU) return !0;
+       const FU = null === (uU = UU.keyframes[0]) || void 0 === uU ? void 0 : uU.pre;
+       return UU.keyframes.every((UU => {
+         for (let uU = 0; uU < 3; uU++) {
+           const tU = WU(FU[uU]);
+           if (null === tU || WU(UU.pre[uU]) !== tU || WU(UU.post[uU]) !== tU) return !1
+         }
+         return !0
+       }))
```

#### 301. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11655-L11688` → after: `L38189-L38190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38189-L38190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38189-L38190) · [Before (L11655-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11655-L11688)

```diff
-     function lh() {
-       const {
-         t: UU
-       } = (0, MU.J)(), oU = (0, gT.g)();
-       return (0, qU.useEffect)((() => Mh), []), (0, tT.f)((UU => {
-         (0, Io.reportAnalyticsClick)({
-           id: "season_pass.open",
-           value: UU
-         })
-       })), (0, hU.jsxs)("div", {
-         className: "SeasonPassScreen",
-         children: ["loading" === oU.status && (0, hU.jsx)(JU.b, {}), "error" === oU.status && (0, hU.jsxs)("div", {
-           className: "SeasonPassScreenNotice",
-           children: [(0, hU.jsx)("p", {
-             className: "SeasonPassScreenMessage",
-             children: UU("seasonPass:errorLoad")
- ... (18 more removed lines; see GitHub link above)
+     function WU(UU) {
+       return "number" === typeof UU ? UU : UU.constant
```

#### 302. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11691-L11720` → after: `L38207-L38219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38207-L38219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38207-L38219) · [Before (L11691-L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11691-L11720)

```diff
-     function sh(UU) {
-       let {
-         view: oU,
-         claimingKeys: yU
-       } = UU;
-       const qU = oU.config.tiers.filter((UU => "needsHyper" === oU.tileState({
-           tier: UU.tier,
-           track: "hyper"
-         }))).length,
-         RU = yU.size > 0;
-       return (0, hU.jsxs)("div", {
-         className: "SeasonPassScreenLoaded",
-         children: [(0, hU.jsx)(dT, {
-           view: oU,
-           claiming: RU
-         }), (0, hU.jsx)(Ch, {
- ... (14 more removed lines; see GitHub link above)
+     function GU(UU, uU, FU) {
+       if (UU.length > bU) return PU(uU, `file is ${UU.length} characters, over the 524288 limit`);
+       let tU;
+       try {
+         tU = JSON.parse(UU)
+       } catch (aU) {
+         return PU(uU, `invalid JSON: ${aU.message}`)
+       }
+       try {
+         return new hU(uU, FU).compile(tU)
+       } catch (aU) {
+         return PU(uU, `could not be loaded: ${aU.message}`)
+       }
```

#### 303. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11723-L11726` → after: `L38222-L38230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38222-L38230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38222-L38230) · [Before (L11723-L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11723-L11726)

```diff
-     function rh(UU) {
-       gT.d.claim(UU).catch((UU => {
-         console.error("Failed to claim season pass reward", UU)
-       }))
+     function PU(UU, uU) {
+       return {
+         clips: [],
+         diagnostics: [{
+           severity: tU.e.Error,
+           source: UU,
+           message: uU
+         }]
+       }
```

#### 304. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11728-L11779` → after: `L38232-L38293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38232-L38293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38232-L38293) · [Before (L11728-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11728-L11779)

```diff
-     var ah = yU(3603),
-       Oh = yU(6185);
-     var Jh = yU(4644),
-       Gh = yU(36557);
-     const Yh = (0, yU(3924).b)() ? {
-         Label: (0, qU.lazy)((() => Promise.all([yU.e(276), yU.e(334), yU.e(275), yU.e(278), yU.e(335), yU.e(333)]).then((() => yU(44266))).then((UU => ({
-           default: UU.AchievementsTabLabel
-         }))))),
-         Shown: (0, qU.lazy)((() => Promise.all([yU.e(276), yU.e(334), yU.e(275), yU.e(278), yU.e(335), yU.e(333)]).then((() => yU(44266))).then((UU => ({
-           default: UU.AchievementsTabShown
-         }))))),
-         Body: (0, qU.lazy)((() => Promise.all([yU.e(276), yU.e(334), yU.e(275), yU.e(278), yU.e(335), yU.e(333)]).then((() => yU(44266)))))
-       } : null,
-       Qh = UU => {
-         let {
-           action: oU,
- ... (36 more removed lines; see GitHub link above)
+     class hU {
+       constructor(UU, uU) {
+         this.source = UU, this.variables = uU, this.diagnostics = [], this.suppressedDiagnostics = 0, this.keyframeCount = 0, this.molangChars = 0
+       }
+       compile(UU) {
+         if (!(0, xU.k)(UU)) return PU(this.source, "the file is not a JSON object");
+         const uU = UU.format_version;
+         if ("string" !== typeof uU || !eU.includes(uU)) return PU(this.source, `unsupported format_version ${JSON.stringify(uU)}; expected one of ${eU.join(", ")}`);
+         const FU = UU.animations;
+         if (!(0, xU.k)(FU)) return PU(this.source, 'missing "animations" object');
+         const aU = Object.keys(FU);
+         if (aU.length > 128) return PU(this.source, `${aU.length} animations, over the 128 limit`);
+         const gU = [];
+         for (const nU of aU) try {
+           gU.push(this.variables.compileClip((() => this.compileClip(nU, FU[nU]))))
+         } catch (pU) {
+ ... (46 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11781-L11784` → after: `L38295-L38303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38295-L38303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38295-L38303) · [Before (L11781-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11781-L11784)

```diff
-             ..."inGame" === oU ? {} : (0, nU._)({
-               focusOnClick: !1
-             }),
-             ...KV.g
+             id: UU,
+             lengthSeconds: bU,
+             loop: yU(uU.loop),
+             bones: oU,
+             blendWeight: void 0 === uU.blend_weight ? 1 : this.compileAxis(uU.blend_weight, "blend_weight"),
+             animTimeUpdate: void 0 === uU.anim_time_update ? null : this.compileExpression(uU.anim_time_update, "anim_time_update"),
+             startDelaySeconds: this.compileConstantSeconds(uU.start_delay, "start_delay"),
+             loopDelaySeconds: this.compileConstantSeconds(uU.loop_delay, "loop_delay"),
+             overridePrevious: qU
```

#### 306. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11786-L11801` → after: `L38305-L38307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38305-L38307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38305-L38307) · [Before (L11786-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11786-L11801)

```diff
-           GU = UU => {
-             const oU = (0, FV.e)((oU => {
-               (0, nU.Z)(oU.currentTarget), YU.e.set({
-                 openEverythingMenuName: UU
-               })
-             }), "pointerup");
-             return {
-               ...JU,
-               onPointerDown: UU => {
-                 JU.onPointerDown(UU), oU.onPointerDown(UU)
-               },
-               onPointerUp: UU => {
-                 JU.onPointerUp(UU), oU.onPointerUp(UU)
-               },
-               onClick: oU.onClick
-             }
+           GU = {
+             ...vU,
+             ...pU(vU, LU)
```

#### 307. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11803-L11832` → after: `L38309-L38323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38309-L38323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38309-L38323) · [Before (L11803-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11803-L11832)

```diff
-           QU = Yh && (0, hU.jsx)("div", {
-             ...GU(co.B),
-             "data-pad-tab": !0,
-             "data-pad-selected": yU === co.B ? "true" : void 0,
-             className: VU()("EverythingMenuTab EverythingMenuTabAchievements", {
-               EverythingMenuTabActive: yU === co.B
-             }),
-             children: (0, hU.jsx)(qU.Suspense, {
-               fallback: null,
-               children: (0, hU.jsx)(Yh.Label, {})
-             })
-           }),
-           AU = null !== yU;
-         (0, qU.useEffect)((() => {
-           yU === co.p.CUSTOMISATION ? (0, Io.reportAnalyticsClick)({
-             id: "customise.open",
- ... (14 more removed lines; see GitHub link above)
+           PU = (0, KU.j)(GU);
+         if (PU > KU.d) throw new xU.d(`costs ${PU} to play each frame, over the ${KU.d} limit: animate fewer bones or simplify its Molang`);
+         return GU
+       }
+       compileBone(UU, uU) {
+         if (!(0, xU.k)(uU)) throw new xU.d(`bone "${UU}" is not an object`);
+         const FU = {
+           [tU.h.Rotation]: null,
+           [tU.h.Position]: null,
+           [tU.h.Scale]: null
+         };
+         for (const tU of Object.keys(uU)) {
+           const aU = vU.get(tU);
+           if (void 0 === aU) throw new xU.d(`bone "${UU}": "${tU}" is not supported (only rotation, position and scale)`);
+           FU[aU] = this.compileChannel(uU[tU], aU, `${UU}.${tU}`)
```

#### 308. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11834-L11850` → after: `L38325-L38359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38325-L38359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38325-L38359) · [Before (L11834-L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11834-L11850)

```diff
-         const zU = (0, qU.useRef)(null),
-           vU = (0, qU.useCallback)((() => null !== zU.current && (0, CT.e)(zU.current)), []);
- 
-         function tU() {
-           vU() || NU()
-         }(0, qU.useEffect)((() => (0, kZ.B)(vU)), [vU]);
-         const gU = (0, qU.useMemo)((() => "inGame" === oU ? {
-             text: UU("settingsMenu:exitGame"),
-             onClick: () => {
-               (0, mT.e)()
-             }
-           } : (0, bU.isDiscordClient)() ? {
-             text: UU("settingsMenu:exitGame"),
-             onClick: () => {
-               Wo.l.discordActivity().then((UU => {
-                 UU.exit("User exited the game")
- ... (1 more removed lines; see GitHub link above)
+         return {
+           name: UU,
+           rotation: FU[tU.h.Rotation],
+           position: FU[tU.h.Position],
+           scale: FU[tU.h.Scale]
+         }
+       }
+       compileChannel(UU, uU, FU) {
+         const aU = [];
+         if ("number" === typeof UU || "string" === typeof UU || Array.isArray(UU)) aU.push({
+           time: 0,
+           dataPoints: (0, xU.n)(UU, uU, FU),
+           catmullRom: !1,
+           step: !1
+         });
+         else if ((0, xU.k)(UU) && UU.post) aU.push({
+ ... (19 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11865-L11887` → after: `L38362-L38402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38362-L38402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38362-L38402) · [Before (L11865-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11865-L11887)

```diff
-         }), [BU]);
-         const SU = (0, qU.useRef)(null);
-         ! function(UU, oU) {
-           (0, qU.useEffect)((() => {
-             var yU;
-             const qU = (0, Oh.f)();
-             if (!oU || null === qU || !(0, Oh.b)({
-                 site: bU.siteUsed,
-                 isMobileApp: (0, lU.isMobileApp)(),
-                 isTouchScreen: YU.e.get("isTouchScreen")
-               })) return;
-             const RU = null === (yU = UU.current) || void 0 === yU ? void 0 : yU.querySelector(".EverythingMenuBackButton");
-             return RU ? qU(RU) : void 0
-           }), [UU, oU])
-         }(SU, LU && !(0, kZ.h)(yU) && "inGame" === oU);
-         const dU = (0, hU.jsx)("div", {
- ... (7 more removed lines; see GitHub link above)
+         }
+         if (0 === aU.length) throw new xU.d(`${FU} has no keyframes`);
+         if (this.keyframeCount += aU.length, this.keyframeCount > 2e4) throw new xU.d("the file has over 20000 keyframes");
+         aU.sort(((UU, uU) => UU.time - uU.time));
+         for (let gU = 1; gU < aU.length; gU++)
+           if (aU[gU].time - aU[gU - 1].time < tU.l) throw new xU.d(`${FU} has two keyframes at ${aU[gU].time}s`);
+         return (0, xU.i)(aU), {
+           keyframes: aU.map((UU => this.compileKeyframe(UU, FU)))
+         }
+       }
+       compileKeyframe(UU, uU) {
+         const FU = this.compileTriple(UU.dataPoints[0], uU),
+           tU = UU.dataPoints.length > 1 ? this.compileTriple(UU.dataPoints[UU.dataPoints.length - 1], uU) : FU;
+         return {
+           time: UU.time,
+           pre: FU,
+ ... (25 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11889-L12098` → after: `L38404-L38419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38404-L38419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38404-L38419) · [Before (L11889-L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L11889-L12098)

```diff
-         return (0, hU.jsx)(eV.b, {
-           showing: AU,
-           globallyUniqueKey: "EverythingMenu",
-           alwaysMountChildren: !0,
-           keepsMovement: xU,
-           doGameplayStartStopOnShow: "inGame" === oU,
-           children: (0, hU.jsx)(sV.c, {
-             className: VU()("EverythingMenuContainer", {
-               EverythingMenuOverLoadingScreen: kU
-             }),
-             show: LU,
-             children: (0, hU.jsx)(lV.e, {
-               close: tU,
-               togglePointerLock: !1,
-               children: (0, hU.jsxs)("div", {
-                 className: "EverythingMenu",
- ... (194 more removed lines; see GitHub link above)
+         if (!FU.ok) throw new xU.d(`${uU}: ${FU.error}`);
+         return null === FU.value.constant ? FU.value : (0, LU.k)(EU(FU.value.constant, uU))
+       }
+       compileConstantSeconds(UU, uU) {
+         if (void 0 === UU) return 0;
+         const FU = this.compileExpression(UU, uU).constant;
+         if (null === FU || FU < 0 || FU > xU.e) throw new xU.d(`${uU} must be a constant number of seconds from 0 to ${xU.e}`);
+         return FU
+       }
+       bo(UU, uU) {
+         this.diagnostics.length < 50 ? this.diagnostics.push({
+           severity: UU,
+           source: this.source,
+           message: uU
+         }) : this.suppressedDiagnostics++
+       }
```

#### 311. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12101-L12152` → after: `L38422-L38424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38422-L38424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38422-L38424) · [Before (L12101-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12101-L12152)

```diff
-     function mU(UU) {
-       let {
-         offered: oU,
-         needsLogin: yU,
-         busy: qU,
-         highlight: RU,
-         onBuy: MU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, VU.J)(), {
-         pack: pU
-       } = oU, mU = (0, TU.d)(oU.package);
-       return (0, PU.jsxs)("div", {
-         className: DU()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: RU
- ... (36 more removed lines; see GitHub link above)
+     function EU(UU, uU) {
+       if (!Number.isFinite(UU) || Math.abs(UU) > qU) throw new xU.d(`${uU}: ${UU} is not a finite number within \xb11000000`);
+       return UU
```

#### 312. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12156-L12179` → after: `L38428-L38449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38428-L38449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38428-L38449) · [Before (L12156-L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12156-L12179)

```diff
-       let {
-         view: oU,
-         needsLogin: yU,
-         busy: RU,
-         highlight: kU,
-         onBuy: MU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, VU.J)();
-       return (0, PU.jsxs)("div", {
-         className: DU()("NewPlayerDealPacks", oU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [oU.packs.map(((UU, oU) => (0, PU.jsxs)(qU.Fragment, {
-           children: [oU > 0 && (0, PU.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
- ... (8 more removed lines; see GitHub link above)
+       if (void 0 === UU || !1 === UU) return tU.k.Once;
+       if (!0 === UU) return tU.k.Loop;
+       if ("hold_on_last_frame" === UU) return tU.k.Hold;
+       throw new xU.d(`loop ${JSON.stringify(UU)} is not supported (true, false or "hold_on_last_frame")`)
+     }
+     class cU {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !1;
+         this.byId = new Map, this.fileById = new Map, this.byShortName = new Map, this.variables = new gU, this.diagnostics = [];
+         for (const FU of UU) {
+           const UU = GU(FU.text, FU.name, this.variables);
+           this.diagnostics.push(...UU.diagnostics);
+           for (const aU of UU.clips) {
+             const UU = this.fileById.get(aU.id);
+             if (void 0 !== UU && uU(FU.name) && uU(UU)) continue;
+             if (void 0 !== UU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 313. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12181-L12189` → after: `L38451-L38479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38451-L38479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38451-L38479) · [Before (L12181-L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12181-L12189)

```diff
-           })]
-         }, UU.pack.packageId))), (0, PU.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, PU.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: ZU("newPlayerDeal:limit")
-           })
-         })]
-       })
+             this.byId.set(aU.id, aU), this.fileById.set(aU.id, FU.name);
+             const gU = JU(aU.id);
+             this.byShortName.set(gU, this.byShortName.has(gU) ? null : aU)
+           }
+         }
+       }
+       find(UU) {
+         var uU, FU;
+         return null !== (uU = null !== (FU = this.byId.get(UU)) && void 0 !== FU ? FU : this.byShortName.get(UU)) && void 0 !== uU ? uU : null
+       }
+       isAmbiguousShortName(UU) {
+         return null === this.byShortName.get(UU)
+       }
+     }
+ 
+     function zU(UU, uU) {
+ ... (13 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12192` → after: `L38482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38482) · [Before (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12192)

```diff
-   36523: (UU, oU, yU) => {
+   40916: (UU, uU, FU) => {
```

#### 315. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12194-L12195` → after: `L38484-L38486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38484-L38486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38484-L38486) · [Before (L12194-L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12194-L12195)

```diff
-       b: () => sU,
-       c: () => aU
+       e: () => AU,
+       f: () => gU,
+       h: () => pU
```

#### 316. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12197-L12215` → after: `L38488-L38489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38488-L38489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38488-L38489) · [Before (L12197-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12197-L12215)

```diff
-     yU(36518);
-     var qU = yU(4769),
-       RU = yU(1833),
-       DU = yU(4754),
-       VU = yU(4738),
-       kU = yU(4260),
-       MU = yU(4275),
-       ZU = yU(1440),
-       nU = yU(1687),
-       TU = yU(1369),
-       hU = yU(1799),
-       PU = yU(1721),
-       pU = yU(3711),
-       mU = yU(4044),
-       CU = yU(4003),
-       wU = yU(4008),
- ... (3 more removed lines; see GitHub link above)
+     var tU = FU(40886);
+     const aU = .001;
```

#### 317. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12218-L12221` → after: `L38492-L38505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38492-L38505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38492-L38505) · [Before (L12218-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12218-L12221)

```diff
-       null !== UU && (0, CU.p)(UU) || ((0, RU.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${oU.pack.packageId}`
-       }), null !== UU && (0, CU.t)(UU), sU(oU.pack.gems))
+       const FU = uU - UU.startDelaySeconds;
+       if (FU < 0) return NaN;
+       const gU = UU.lengthSeconds;
+       if (gU <= 0) return FU;
+       switch (UU.loop) {
+         case tU.k.Once:
+           return FU;
+         case tU.k.Hold:
+           return Math.min(FU, gU);
+         case tU.k.Loop: {
+           const uU = gU + UU.loopDelaySeconds;
+           return Math.min((FU - aU) % uU + aU, gU)
+         }
+       }
```

#### 318. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12224-L12232` → after: `L38508-L38556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38508-L38556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38508-L38556) · [Before (L12224-L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12224-L12232)

```diff
-     function sU(UU) {
-       nU.NotificationProvider.showCustomPopup({
-         body: oU => (0, FU.jsx)(rU, {
-           gems: UU,
-           close: oU
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+     function pU(UU, uU, FU, aU, gU) {
+       const pU = UU.keyframes;
+       if (1 === pU.length) return void dU(pU[0], uU, aU, gU);
+       const nU = function(UU, uU) {
+           let FU = 0,
+             tU = UU.length;
+           for (; FU < tU;) {
+             const aU = FU + tU >>> 1;
+             UU[aU].time < uU ? FU = aU + 1 : tU = aU
+           }
+           return FU - 1
+         }(pU, uU),
+         oU = nU + 1 < pU.length ? nU + 1 : -1,
+         WU = nU >= 0 ? pU[nU] : null,
+         KU = oU >= 0 ? pU[oU] : null;
+       let xU = null;
+ ... (33 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12235-L12259` → after: `L38559-L38562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38559-L38562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38559-L38562) · [Before (L12235-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12235-L12259)

```diff
-     function rU(UU) {
-       let {
-         gems: oU,
-         close: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, ZU.J)();
-       return (0, FU.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, FU.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, FU.jsx)(PU.c, {
-             name: "circle-check"
-           }), (0, FU.jsx)(pU.c, {
-             amount: oU
- ... (9 more removed lines; see GitHub link above)
+     function dU(UU, uU, FU, aU) {
+       ! function(UU, uU, FU) {
+         FU[0] = AU(UU[0], uU), FU[1] = AU(UU[1], uU), FU[2] = AU(UU[2], uU)
+       }(UU.time > uU || Math.abs(UU.time - uU) < tU.l ? UU.pre : UU.post, FU, aU)
```

#### 320. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12262-L12315` → after: `L38565-L38569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38565-L38569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38565-L38569) · [Before (L12262-L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12262-L12315)

```diff
-     function aU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: yU
-       } = (0, TU.c)(), RU = (UU, yU) => {
-         oU(), (0, DU.d)(UU, yU, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: kU,
-         notice: ZU,
-         buy: nU
-       } = (0, VU.e)(RU), hU = (0, MU.usePageBillingEligible)(yU), PU = (0, wU.o)(), pU = null === PU ? !hU : PU.guest && !yU.isLoggedIn();
-       return {
-         purchaseUnderWay: kU,
-         notice: ZU,
- ... (38 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       return "number" === typeof UU ? UU : UU.evaluate(uU)
+     }
+   },
+   40886: (UU, uU, FU) => {
```

#### 321. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12317` → after: `L38571-L38574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38571-L38574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38571-L38574) · [Before (L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12317)

```diff
-       c: () => CU
+       e: () => pU,
+       h: () => aU,
+       k: () => gU,
+       l: () => tU
```

#### 322. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12319-L12353` → after: `L38576-L38610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38576-L38610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38576-L38610) · [Before (L12319-L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12319-L12353)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(6013),
-       VU = yU(1440),
-       kU = yU(1721),
-       MU = yU(1799),
-       ZU = yU(1860),
-       nU = yU(1687),
-       TU = yU(3909),
-       hU = yU(1548);
-     const PU = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
- ... (19 more removed lines; see GitHub link above)
+     const tU = 1 / 1200;
+     let aU = function(UU) {
+         return UU[UU.Rotation = 0] = "Rotation", UU[UU.Position = 1] = "Position", UU[UU.Scale = 2] = "Scale", UU
+       }({}),
+       gU = function(UU) {
+         return UU[UU.Once = 0] = "Once", UU[UU.Loop = 1] = "Loop", UU[UU.Hold = 2] = "Hold", UU
+       }({}),
+       pU = function(UU) {
+         return UU[UU.Warning = 0] = "Warning", UU[UU.Error = 1] = "Error", UU
+       }({})
+   },
+   40904: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU,
+       d: () => tU,
+       g: () => LU,
+ ... (19 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12355` → after: `L38612-L38613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38612-L38613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38612-L38613) · [Before (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12355)

```diff
-     };
+       return uU
+     }
```

#### 324. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12358-L12372` → after: `L38616-L38621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38616-L38621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38616-L38621) · [Before (L12358-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12358-L12372)

```diff
-       let {
-         platform: oU
-       } = UU;
-       const yU = "youtube" === oU;
-       return (0, hU.jsxs)("span", {
-         className: RU()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: yU
-         }),
-         children: [yU && (0, hU.jsx)(TU.d, {
-           variant: "white"
-         }), !yU && (0, hU.jsx)(kU.c, {
-           name: PU[oU].icon,
-           kit: "brands"
-         })]
-       })
+       let uU = 0,
+         FU = !1;
+       for (const gU of UU.keyframes) uU = Math.max(uU, KU(gU.pre) + (gU.hasPrePost ? KU(gU.post) : 0)), FU ||= gU.catmullRom;
+       const tU = UU.keyframes.length,
+         aU = Math.ceil(Math.log2(tU));
+       return FU && tU > 1 ? pU + aU + (tU >= 3 ? NU : tU) * uU : gU + aU + Math.min(nU, tU) * uU
```

#### 325. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12376-L12386` → after: `L38625-L38626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38625-L38626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38625-L38626) · [Before (L12376-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12376-L12386)

```diff
-       let {
-         platform: oU,
-         link: yU,
-         editable: qU,
-         userContext: RU,
-         onLinksUpdated: TU
-       } = UU;
-       const {
-         t: mU
-       } = (0, VU.J)(), CU = PU[oU];
-       if (!yU && !qU) return null;
+       return xU(UU[0]) + xU(UU[1]) + xU(UU[2])
+     }
```

#### 326. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12388-L12454` → after: `L38628-L38637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38628-L38637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38628-L38637) · [Before (L12388-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12388-L12454)

```diff
-       function wU() {
-         var UU;
-         if (!RU || !TU) return;
-         nU.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: CU.name
-             }
-           },
-           prefixText: DU.n[oU],
-           placeholderText: "playBloxd",
-           initialValue: null !== (UU = null === yU || void 0 === yU ? void 0 : yU.handle) && void 0 !== UU ? UU : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: yU ? "general:remove" : void 0
- ... (51 more removed lines; see GitHub link above)
+     function xU(UU) {
+       return "number" === typeof UU ? 0 : UU.cost
+     }
+ 
+     function LU(UU) {
+       let uU = 0;
+       for (const FU of UU.layers) {
+         let UU = null === FU.fallback ? 0 : eU(FU.fallback);
+         for (const uU of FU.states.values()) UU = Math.max(UU, eU(uU));
+         uU += UU
```

#### 327. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12456-L12483` → after: `L38639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38639) · [Before (L12456-L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12456-L12483)

```diff
-       return (0, hU.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: CU.color
-         },
-         ...(0, MU._)(),
-         onClick: () => {
-           wU()
-         },
-         children: [(0, hU.jsx)(pU, {
-           platform: oU
-         }), (0, hU.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, hU.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
- ... (12 more removed lines; see GitHub link above)
+       return uU
```

#### 328. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12487-L12508` → after: `L38643-L38649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38643-L38649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38643-L38649) · [Before (L12487-L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12487-L12508)

```diff
-       let {
-         socialLinks: oU,
-         editable: yU = !1,
-         userContext: qU,
-         onLinksUpdated: RU
-       } = UU;
-       if (!yU && 0 === oU.length) return null;
-       const VU = new Map(oU.map((UU => [UU.platform, UU]))),
-         kU = yU ? DU.j : oU.map((UU => UU.platform));
-       return (0, hU.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, hU.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: kU.map((UU => (0, hU.jsx)(mU, {
-             platform: UU,
-             link: VU.get(UU),
- ... (6 more removed lines; see GitHub link above)
+       let uU = 0,
+         FU = 0;
+       for (const tU of UU.children) {
+         const UU = oU(tU.clip.clip);
+         UU > uU ? (FU = uU, uU = UU) : UU > FU && (FU = UU)
+       }
+       return uU + FU + dU * UU.children.length
```

#### 329. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12511` → after: `L38652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38652) · [Before (L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12511)

```diff
-   36475: (UU, oU, yU) => {
+   40911: (UU, uU, FU) => {
```

#### 330. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12513` → after: `L38654-L38658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38654-L38658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38654-L38658) · [Before (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12513)

```diff
-       d: () => VU
+       b: () => pU,
+       f: () => gU,
+       i: () => aU,
+       l: () => dU,
+       o: () => NU
```

#### 331. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12515-L12517` → after: `L38660-L38678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38660-L38678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38660-L38678) · [Before (L12515-L12517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12515-L12517)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1548);
+     var tU = FU(40894);
+     let aU = function(UU) {
+       return UU[UU.GroundSpeed = 0] = "GroundSpeed", UU[UU.ForwardSpeed = 1] = "ForwardSpeed", UU[UU.IntentSpeed = 2] = "IntentSpeed", UU[UU.VerticalSpeed = 3] = "VerticalSpeed", UU[UU.TurnRate = 4] = "TurnRate", UU[UU.Occupied = 5] = "Occupied", UU[UU.OnGround = 6] = "OnGround", … [truncated]
+     }({});
+     const gU = new Map([
+         ["groundSpeed", aU.GroundSpeed],
+         ["forwardSpeed", aU.ForwardSpeed],
+         ["intentSpeed", aU.IntentSpeed],
+         ["verticalSpeed", aU.VerticalSpeed],
+         ["turnRate", aU.TurnRate],
+         ["occupied", aU.Occupied],
+         ["onGround", aU.OnGround],
+         ["inFluid", aU.InFluid],
+         ["crouching", aU.Crouching],
+         ["aiming", aU.Aiming],
+         ["hitAngle", aU.HitAngle]
+ ... (3 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12519-L12533` → after: `L38680-L38688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38680-L38688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38680-L38688) · [Before (L12519-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12519-L12533)

```diff
-     function VU(UU) {
-       let {
-         owned: oU,
-         total: yU
-       } = UU;
-       return yU <= 1 ? null : (0, DU.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: yU
-         }, ((UU, yU) => (0, DU.jsx)("span", {
-           className: RU()("TierPip", {
-             Filled: yU < oU
-           })
-         }, yU)))
-       })
+     function NU(UU, uU, FU, gU, pU) {
+       const NU = UU.queries;
+       NU[tU.f.LifeTime] = FU, NU[tU.f.DeltaTime] = gU, NU[tU.f.GroundSpeed] = uU[aU.GroundSpeed], NU[tU.f.ModifiedMoveSpeed] = uU[aU.GroundSpeed], NU[tU.f.ModifiedDistanceMoved] = pU, NU[tU.f.VerticalSpeed] = uU[aU.VerticalSpeed], NU[tU.f.IsOnGround] = uU[aU.OnGround], NU[tU.f.Is … [truncated]
+     }
+ 
+     function dU(UU, uU) {
+       const FU = UU.gate < 0 ? 1 : uU[UU.gate],
+         tU = (uU[UU.from] * UU.scale + UU.offset) * FU;
+       return Math.min(UU.max, Math.max(UU.min, tU))
```

#### 333. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12536` → after: `L38691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38691) · [Before (L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12536)

```diff
-   36514: (UU, oU, yU) => {
+   40445: (UU, uU, FU) => {
```

#### 334. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12538` → after: `L38693-L38698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38693-L38698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38693-L38698) · [Before (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12538)

```diff
-       e: () => DU
+       e: () => tU,
+       h: () => dU,
+       j: () => AU,
+       n: () => pU,
+       r: () => gU,
+       v: () => oU
```

#### 335. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12540-L12541` → after: `L38700-L38701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38700-L38701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38700-L38701) · [Before (L12540-L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12540-L12541)

```diff
-     var qU = yU(68),
-       RU = yU(5298);
+     const tU = Math.PI / 180,
+       aU = 180 / Math.PI;
```

#### 336. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12543-L12552` → after: `L38703-L38749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38703-L38749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38703-L38749) · [Before (L12543-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12543-L12552)

```diff
-     function DU() {
-       const [UU, oU] = (0, qU.useState)(!1);
-       return (0, qU.useLayoutEffect)((() => {
-         let UU = !0;
-         return (0, RU.g)().then((() => {
-           UU && oU(!0)
-         })), () => {
-           UU = !1
-         }
-       }), []), UU
+     function gU(UU, uU, FU, aU) {
+       const gU = UU * tU * .5,
+         pU = uU * tU * .5,
+         NU = FU * tU * .5;
+       nU(Math.cos(gU), Math.sin(gU), Math.cos(pU), Math.sin(pU), Math.cos(NU), Math.sin(NU), aU)
+     }
+ 
+     function pU(UU, uU, FU, tU, aU) {
+       NU(tU, 0, UU), NU(tU, 3, uU), NU(tU, 6, FU), nU(tU[1], tU[2], tU[4], tU[5], tU[7], tU[8], aU)
+     }
+ 
+     function nU(UU, uU, FU, tU, aU, gU, pU) {
+       pU[0] = uU * FU * aU - UU * tU * gU, pU[1] = UU * tU * aU + uU * FU * gU, pU[2] = UU * FU * gU - uU * tU * aU, pU[3] = UU * FU * aU + uU * tU * gU
+     }
+ 
+     function NU(UU, uU, FU) {
+ ... (31 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12555` → after: `L38752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38752) · [Before (L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12555)

```diff
-   36534: (UU, oU, yU) => {
+   40860: (UU, uU, FU) => {
```

#### 338. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12557` → after: `L38754-L38761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38754-L38761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38754-L38761) · [Before (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12557)

```diff
-       e: () => VU
+       c: () => QU,
+       e: () => jU,
+       i: () => kU,
+       j: () => IU,
+       k: () => HU,
+       o: () => wU,
+       q: () => fU,
+       r: () => TU
```

#### 339. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12559-L12581` → after: `L38763-L39014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38763-L39014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L38763-L39014) · [Before (L12559-L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12559-L12581)

```diff
-     var qU = yU(2335),
-       RU = yU(1860);
-     const DU = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(UU, oU) {
-         UU !== this.userContext && this.sendHeld(), this.userContext = UU;
-         for (const [qU, RU] of oU) this.pending.set(qU, RU);
-         if (null !== this.timer) return;
-         const yU = this.lastSentAt + 1100 - Date.now();
-         yU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), yU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (7 more removed lines; see GitHub link above)
+     var tU = FU(717),
+       aU = FU(708),
+       gU = FU(40347),
+       pU = FU(40868),
+       nU = FU(40877);
+     class NU extends Error {}
+ 
+     function dU(UU) {
+       return {
+         constant: UU,
+         input: -1
+       }
+     }
+ 
+     function AU(UU, uU) {
+       return void 0 === UU ? 0 : KU(UU, 0, .001, 1e3, uU)
+ ... (236 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12583-L12584` → after: `L39016-L39024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39016-L39024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39016-L39024) · [Before (L12583-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12583-L12584)

```diff
-             hR: oU,
-             PR: yU
+             name: uU,
+             children: pU([{
+               clip: this.clip(tU.clip, `${FU}.clip`),
+               at: 0,
+               strideBlocks: AU(tU.stride, `${FU}.stride`)
+             }]),
+             blendInput: -1,
+             rate: aU,
+             restCycle: gU
```

#### 341. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12586-L12589` → after: `L39026-L39102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39026-L39102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39026-L39102) · [Before (L12586-L12589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12586-L12589)

```diff
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), RU.b.updateCosmetics(UU, oU).catch((UU => {
-           console.error("Failed to update cosmetics", UU)
-         }))
+         }
+         if (void 0 !== tU.stride) throw new NU(`${FU}: give each blend clip its own stride`);
+         if (void 0 === tU.blend) throw new NU(`${FU}: needs a "clip" or a "blend"`);
+         const nU = xU(tU.blend, `${FU}.blend`);
+         LU(nU, ["input", "clips"], `${FU}.blend`);
+         const oU = nU.clips;
+         if (!Array.isArray(oU) || 0 === oU.length || oU.length > 16) throw new NU(`${FU}.blend.clips must list 1-16 clips`);
+         const WU = oU.map(((UU, uU) => this.compileBlendChild(UU, `${FU}.blend.clips[${uU}]`)));
+         for (let dU = 1; dU < WU.length; dU++)
+           if (WU[dU].at <= WU[dU - 1].at) throw new NU(`${FU}.blend.clips must be in increasing "at" order`);
+         return {
+           name: uU,
+           children: pU(WU),
+           blendInput: this.input(nU.input, `${FU}.blend.input`),
+           rate: aU,
+           restCycle: gU
+ ... (61 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12633-L12634` → after: `L39107-L39122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39107-L39122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39107-L39122) · [Before (L12633-L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12633-L12634)

```diff
-       return !(0, qU.B)(UU, oU)
-     }
+       return void 0 === UU[uU] ? {} : UU[uU]
+     }
+     var cU = FU(40913);
+     const zU = 64,
+       JU = 2097152,
+       SU = /^[A-Za-z0-9][A-Za-z0-9 _.-]{0,95}\.(animation|binding)\.json$/,
+       ZU = ".animation.json",
+       jU = new Set(["Player", "NPC", "Person"]),
+       QU = "crouching",
+       rU = new Set([...tU.n, ...aU.t, QU]),
+       IU = "parked",
+       kU = "occupied",
+       BU = new Set([IU, kU]),
+       MU = new Set(gU.d),
+       XU = new Set([...tU.q.filter((UU => !jU.has(UU))), ...MU]),
+       RU = new Set([...XU, ...jU]);
```

#### 343. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12637-L12647` → after: `L39125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39125) · [Before (L12637-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12637-L12647)

```diff
-       return Object.entries(UU).filter((UU => {
-         let [oU, yU] = UU;
-         return !(0, qU.s)(oU, yU)
-       }))
-     }
- 
-     function PU(UU, oU) {
-       return TU(UU, oU) && hU(UU).some((UU => {
-         let [yU, RU] = UU;
-         return (0, qU.E)(yU, RU, oU)
-       }))
+       return MU.has(UU)
```

#### 344. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12651` → after: `L39129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39129) · [Before (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12651)

```diff
-       return RU.j.find((oU => (0, RU.e)(oU) === UU))
+       return fU(UU) ? BU : rU
```

#### 345. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12655` → after: `L39134-L39197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39134-L39197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39134-L39197) · [Before (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12655)

```diff
-       return RU.p.includes(UU) && null === (0, qU.k)(UU, oU)
+       const FU = "builtIn" === uU,
+         tU = FU ? RU : XU,
+         aU = [],
+         gU = (UU, uU) => {
+           aU.push({
+             severity: qU.e.Error,
+             source: UU,
+             message: uU
+           })
+         },
+         pU = Object.keys(UU);
+       let nU = 0;
+       for (const LU of pU) nU += LU.length + ("string" === typeof UU[LU] ? UU[LU].length : 0);
+       if (!FU && (pU.length > zU || nU > JU)) return gU("animations", `${pU.length} files and ${nU} characters, over the ${zU} file or ${JU} character limit`), {
+         pool: new eU.b([]),
+         bindings: new Map,
+ ... (48 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12659-L12662` → after: `L39201-L39208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39201-L39208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39201-L39208) · [Before (L12659-L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12659-L12662)

```diff
-       var RU;
-       if (!ZU(UU, oU, yU)) return null;
-       const VU = (0, DU.o)(UU, oU).cosmeticPack;
-       return mU(VU, yU) ? VU : null !== (RU = (0, qU.d)(UU, oU).find((UU => mU(UU, yU)))) && void 0 !== RU ? RU : null
+       const tU = UU.bindings.get(uU);
+       return void 0 === tU ? {
+         binding: null,
+         diagnostics: []
+       } : PU(tU.text, tU.name, {
+         stateNames: lU(uU),
+         pools: [UU.pool, ...FU]
+       })
```

#### 347. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12666-L12693` → after: `L39213-L39252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39213-L39252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39213-L39252) · [Before (L12666-L12693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12666-L12693)

```diff
-       const DU = function(UU, oU) {
-           for (const [RU, DU] of Object.entries(VU.c)) {
-             var yU;
-             if (!(0, kU.e)(DU.cosmetics, UU) || !TU(DU.cosmetics, oU)) continue;
-             const VU = null !== (yU = pU(RU)) && void 0 !== yU ? yU : DU.cosmeticPack;
-             if (Object.entries(DU.cosmetics).every((UU => {
-                 let [yU, RU] = UU;
-                 return !ZU(yU, RU, oU) || (0, qU.b)(VU, yU, RU)
-               })) && mU(VU, oU)) return VU
-           }
-           return null
-         }(oU, yU),
-         nU = null === DU ? [] : [{
-           kind: "characters",
-           pack: DU
-         }],
- ... (12 more removed lines; see GitHub link above)
+       const tU = lU(FU),
+         aU = UU.targetClips.get(FU),
+         gU = UU.bindings.get(FU);
+       if (void 0 !== gU) {
+         const FU = void 0 === aU ? [UU.pool, uU.pool] : [aU.pool, UU.pool, uU.pool];
+         return PU(gU.text, gU.name, {
+           stateNames: tU,
+           pools: FU
+         })
+       }
+       if (void 0 === aU) return {
+         binding: null,
+         diagnostics: []
+       };
+       const pU = uU.bindings.get(FU);
+       if (void 0 === pU) return {
+ ... (24 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12711` → after: `L39259-L39263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39259-L39263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39259-L39263) · [Before (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12711)

```diff
-       return Math.max(1, Math.round(UU * oU))
+       return {
+         severity: qU.e.Warning,
+         source: UU,
+         message: uU
+       }
```

#### 349. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12713-L12764` → after: `L39265-L39281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39265-L39281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39265-L39281) · [Before (L12713-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12713-L12764)

```diff
- 
-     function MU(UU, oU) {
-       const yU = oU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
-         qU = function(UU, oU) {
-           if (UU.lines) return kU(UU.lineThickness, oU) % 2;
-           if (UU.dot) return kU(UU.dotSize, oU) % 2;
-           return ZU(UU, oU) % 2
-         }(UU, oU),
-         RU = nU(UU.lineThickness * yU, qU),
-         DU = kU(UU.lineLength, yU),
-         VU = Math.round(UU.gap * yU),
-         MU = UU.outline > 0 ? kU(UU.outline, yU) : 0,
-         hU = [];
-       if (UU.lines && (hU.push({
-           x: RU + VU,
-           y: 0,
- ... (36 more removed lines; see GitHub link above)
+   },
+   40913: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => aU,
+       f: () => pU,
+       j: () => gU
+     });
+     var tU = FU(40886);
+     class aU {
+       constructor(UU, uU) {
+         this.binding = UU, this.rig = uU, this.boneIndicesByClip = new Map, this.layerMasks = void 0, this.actionMasks = void 0, this.diagnostics = [], this.missing = new Set, this.animatesRig = !1, this.layerMasks = UU.layers.map((UU => {
+           for (const uU of nU(UU)) this.boneIndices(uU);
+           return this.mask(UU.bones, `layer "${UU.name}"`)
+         }));
+         const FU = new Map;
+         for (const tU of UU.actions.values()) this.boneIndices(tU.clip.clip), FU.set(tU.name, this.mask(tU.bones, `action "${tU.name}"`));
+ ... (1 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12766-L12781` → after: `L39283-L39284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39283-L39284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39283-L39284) · [Before (L12766-L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12766-L12781)

```diff
-       const PU = hU.map((UU => ({
-         ...UU,
-         x: UU.x - MU,
-         y: UU.y - MU,
-         w: UU.w + 2 * MU,
-         h: UU.h + 2 * MU
-       })));
-       let pU = null,
-         mU = null;
-       if (UU.circle) {
-         const oU = kU(UU.circleThickness, yU),
-           DU = function(UU, oU) {
-             return UU + (UU % 2 === oU ? 0 : 1)
-           }(ZU(UU, yU), qU),
-           VU = (RU - DU) / 2;
-         pU = TU(VU, DU, oU), MU > 0 && (mU = TU(VU - MU, DU + 2 * MU, oU + 2 * MU))
+       get missingBones() {
+         return this.missing
```

#### 351. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12783-L12788` → after: `L39286-L39313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39286-L39313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39286-L39313) · [Before (L12783-L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12783-L12788)

```diff
-       return {
-         cell: RU,
-         fills: hU,
-         outlines: MU > 0 ? PU : [],
-         ring: pU,
-         ringOutline: mU
+       get animatesAnyBone() {
+         return this.animatesRig
+       }
+       boneIndices(UU) {
+         let uU = this.boneIndicesByClip.get(UU);
+         if (void 0 === uU) {
+           uU = Int32Array.from(UU.bones, (UU => this.rig.indexOf(UU.name)));
+           const FU = UU.bones.filter(((UU, FU) => uU[FU] < 0));
+           for (const UU of FU) this.missing.add(UU.name);
+           this.animatesRig ||= UU.bones.some((UU => this.rig.namesBone(UU.name))), FU.length > 0 && this.warn(`${UU.id} animates bones ${this.rig.id} does not have: ${FU.map((UU=>UU.name)).join(", ")}`), this.boneIndicesByClip.set(UU, uU)
+         }
+         return uU
+       }
+       mask(UU, uU) {
+         if (null === UU) return null;
+         const FU = new Uint8Array(this.rig.boneCount);
+ ... (12 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12792-L12793` → after: `L39317-L39329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39317-L39329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39317-L39329) · [Before (L12792-L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12792-L12793)

```diff
-     function ZU(UU, oU) {
-       return Math.round(UU.circleRadius * oU * 2 + kU(UU.circleThickness, oU))
+     function gU(UU) {
+       const uU = new Set,
+         FU = (UU, FU) => {
+           const tU = null === FU ? null : new Set(FU.map((UU => UU.toLowerCase())));
+           for (const aU of UU.bones) {
+             const UU = aU.name.toLowerCase();
+             (null === tU || tU.has(UU)) && uU.add(UU)
+           }
+         };
+       for (const tU of UU.layers)
+         for (const UU of nU(tU)) FU(UU, tU.bones);
+       for (const tU of UU.actions.values()) FU(tU.clip.clip, tU.bones);
+       return uU
```

#### 353. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12796-L12797` → after: `L39332-L39334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39332-L39334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39332-L39334) · [Before (L12796-L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12796-L12797)

```diff
-     function nU(UU, oU) {
-       return Math.max(2 - oU, 2 * Math.round((UU - oU) / 2) + oU)
+     function* pU(UU) {
+       for (const uU of UU.layers) yield* NU(uU);
+       for (const uU of UU.actions.values()) yield uU.clip
```

#### 354. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12800-L12808` → after: `L39337-L39338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39337-L39338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39337-L39338) · [Before (L12800-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12800-L12808)

```diff
-     function TU(UU, oU, yU) {
-       const qU = 2 * yU >= oU - 1;
-       return {
-         x: UU,
-         y: UU,
-         size: oU,
-         border: Math.min(yU, Math.floor(oU / 2)),
-         filled: qU
-       }
+     function* nU(UU) {
+       for (const uU of NU(UU)) yield uU.clip
```

#### 355. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12813-L12814` → after: `L39341-L39391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39341-L39391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39341-L39391) · [Before (L12813-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12813-L12814)

```diff
-     function pU(UU, oU) {
-       return UU && oU ? `scale(${PU})` : "scale(1)"
+     function* NU(UU) {
+       for (const FU of [...UU.states.values(), UU.fallback])
+         for (const UU of null !== (uU = null === FU || void 0 === FU ? void 0 : FU.children) && void 0 !== uU ? uU : []) {
+           var uU;
+           yield UU.clip
+         }
+     }
+   },
+   40877: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => KU,
+       e: () => xU,
+       i: () => iU,
+       k: () => GU,
+       n: () => qU,
+       o: () => eU,
+ ... (35 more added lines; see GitHub link above)
```

#### 356. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12818-L12822` → after: `L39395-L39426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39395-L39426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39395-L39426) · [Before (L12818-L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12818-L12822)

```diff
-       return "classic" === UU.settings.style ? (0, hU.jsx)(KU, {
-         ...UU
-       }) : (0, hU.jsx)(OU, {
-         ...UU
-       })
+       let uU, FU = !0,
+         tU = 0,
+         aU = "";
+       for (const gU of UU) {
+         if (0 === tU) {
+           let UU, tU = !0;
+           if ("-" === gU && "*" !== uU && "/" !== uU) {
+             FU || uU || (aU += "+"), FU = !1;
+             continue
+           }
+           if (" " === gU || "\n" === gU) tU = !1;
+           else {
+             if ("+" === gU && "*" !== uU && "/" !== uU) {
+               aU += "-", FU = !1;
+               continue
+             }
+ ... (16 more added lines; see GitHub link above)
```

#### 357. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12827-L12837` → after: `L39430-L39432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39430-L39432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39430-L39432) · [Before (L12827-L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12827-L12837)

```diff
-       const yU = {};
-       if (UU.color !== VU.f.color && (yU.color = (0, VU.l)(UU.color)), UU.opacity !== VU.f.opacity && (yU.opacity = UU.opacity / 100), UU.outline !== VU.f.outline || UU.outlineColor !== VU.f.outlineColor) {
-         const oU = UU.outline,
-           qU = (0, VU.l)(UU.outlineColor);
-         yU.textShadow = oU > 0 ? `-${oU}px 0 ${qU}, 0 ${oU}px ${qU}, ${oU}px 0 ${qU}, 0 -${oU}px ${qU}` : "none"
-       }
-       if (UU.size !== VU.f.size) {
-         const qU = UU.size / 100;
-         yU.fontSize = oU ? `calc(max(1.3rem, 18px) * ${qU})` : `calc(1.3rem * ${qU})`, yU.marginTop = `-${CU}em`, yU.transformOrigin = `50% calc(50% + ${CU}em)`
-       }
-       return yU
+       for (let FU = uU; FU < UU.length; FU++)
+         if (WU(UU[FU])) return FU;
+       return UU.length
```

#### 358. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12841-L12861` → after: `L39436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39436) · [Before (L12841-L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12841-L12861)

```diff
-       let {
-         settings: oU,
-         touch: yU,
-         inPreview: qU,
-         inEditor: DU,
-         pressed: VU = !1,
-         pressRef: kU
-       } = UU;
-       return (0, hU.jsx)("div", {
-         className: RU()("Crosshair", {
-           Touch: yU,
-           CrosshairInPreview: qU,
-           CrosshairInEditor: DU || qU
-         }),
-         ref: kU,
-         style: {
- ... (5 more removed lines; see GitHub link above)
+       return "\n" === UU || "\r" === UU || "\u2028" === UU || "\u2029" === UU
```

#### 359. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12865` → after: `L39443-L39445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39443-L39445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39443-L39445) · [Before (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12865)

```diff
-       return UU / oU + "px"
+       const FU = LU.test(UU) ? Number(UU) : NaN;
+       if (!(FU >= 0 && FU <= xU)) throw new KU(`${uU}: keyframe time "${UU}" must be a number of seconds from 0 to ${xU}`);
+       return FU
```

#### 360. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12868-L12874` → after: `L39448-L39452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39448-L39452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39448-L39452) · [Before (L12868-L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12868-L12874)

```diff
-     function eU(UU, oU, yU, qU) {
-       return {
-         ...rU(UU, oU, yU),
-         width: FU(UU.w, yU),
-         height: FU(UU.h, yU),
-         background: qU
-       }
+     function bU(UU, uU) {
+       const FU = UU.lerp_mode;
+       if (void 0 === FU || "linear" === FU) return !1;
+       if ("catmullrom" === FU) return !0;
+       throw new KU(`${uU}: lerp_mode ${JSON.stringify(FU)} is not supported (linear or catmullrom)`)
```

#### 361. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12878-L12885` → after: `L39456-L39463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39456-L39463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39456-L39463) · [Before (L12878-L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12878-L12885)

```diff
-       return {
-         left: FU(UU.x, oU),
-         top: FU(UU.y, oU),
-         width: FU(UU.size, oU),
-         height: FU(UU.size, oU),
-         borderWidth: FU(UU.border, oU),
-         borderColor: yU,
-         background: UU.filled ? yU : void 0
+       if (GU(UU)) {
+         const tU = UU.pre,
+           aU = UU.post,
+           gU = [];
+         tU && gU.push(CU(tU, uU, FU));
+         const pU = Array.isArray(tU) && Array.isArray(aU) && tU.length === aU.length && tU.every(((UU, uU) => UU === aU[uU]));
+         if (aU && !pU && gU.push(CU(aU, uU, FU)), 0 === gU.length) throw new KU(`${FU}: a keyframe needs "post" and optionally "pre"`);
+         return gU
```

#### 362. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12896-L12899` → after: `L39469-L39501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39469-L39501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39469-L39501) · [Before (L12896-L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12896-L12899)

```diff
-       const [qU, RU] = UU.arm ? sU[UU.arm] : [0, 0], DU = Math.round(oU * yU);
-       return {
-         left: FU(UU.x + qU * DU, yU),
-         top: FU(UU.y + RU * DU, yU)
+       if ("number" === typeof UU || "string" === typeof UU) return [UU, UU, UU];
+       if (Array.isArray(UU)) return function(UU, uU) {
+         switch (uU) {
+           case tU.h.Position:
+             return [vU(UU[0]), UU[1], UU[2]];
+           case tU.h.Rotation:
+             return [vU(UU[0]), vU(UU[1]), UU[2]];
+           case tU.h.Scale:
+             return UU
+         }
+       }(function(UU, uU) {
+         for (const FU of UU)
+           if ("number" !== typeof FU && "string" !== typeof FU) throw new KU(`${uU}: vector elements must be numbers or Molang strings`);
+         if (1 === UU.length) {
+           const uU = UU[0];
+           return [uU, uU, uU]
+ ... (17 more added lines; see GitHub link above)
```

#### 363. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12904-L12908` → after: `L39507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39507) · [Before (L12904-L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12904-L12908)

```diff
-       return UU.arm ? {
-         "data-arm": UU.arm,
-         "data-x": UU.x,
-         "data-y": UU.y
-       } : {}
+       UU.step = !0, UU.catmullRom = !1
```

#### 364. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12912-L12965` → after: `L39511-L39749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39511-L39749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39511-L39749) · [Before (L12912-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12912-L12965)

```diff
-       let {
-         settings: oU,
-         inPreview: yU,
-         inEditor: qU,
-         pressed: kU = !1,
-         spread: ZU,
-         spreadRef: nU
-       } = UU;
-       const TU = (0, DU.useRef)(null),
-         {
-           box: pU,
-           dpr: mU
-         } = function(UU) {
-           const [oU, yU] = (0, DU.useState)({
-             box: {
-               left: 0,
- ... (38 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
+     }
+   },
+   40851: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pF
+     });
+     const tU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
+       aU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
+       gU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
+       pU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       nU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
+       NU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       dU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
+       AU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
+       oU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+ ... (223 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12967-L12972` → after: `L39751-L40130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39751-L40130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L39751-L40130) · [Before (L12967-L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12967-L12972)

```diff
-         }(pU, wU.cell, mU),
-         FU = (0, VU.l)(oU.color),
-         sU = (0, VU.l)(oU.outlineColor),
-         OU = (0, DU.useRef)(0);
-       (0, DU.useLayoutEffect)((() => {
-         if (nU) return nU.current = UU => {
+           return UU => UU.queries[FU] * gU
+         }
+         if (void 0 !== uU.variable) {
+           const FU = uU.variable;
+           switch (UU) {
+             case "+":
+               return UU => UU.variables[FU] + gU;
+             case "-":
+               return UU => UU.variables[FU] - gU
+           }
+           return UU => UU.variables[FU] * gU
+         }
+         switch (UU) {
+           case "+":
+             return UU => tU(UU) + gU;
+           case "-":
+ ... (364 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12974-L12984` → after: `L40132-L40279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40132-L40279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40132-L40279) · [Before (L12974-L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12974-L12984)

```diff
-           OU.current = UU, null === (oU = TU.current) || void 0 === oU || oU.querySelectorAll("[data-arm]").forEach((oU => {
-             Object.assign(oU.style, rU(function(UU) {
-               return {
-                 x: Number(UU.dataset.x),
-                 y: Number(UU.dataset.y),
-                 arm: UU.dataset.arm
-               }
-             }(oU), UU, CU.current))
-           }))
-         }, () => {
-           nU.current = null
+           const aU = this.peek(),
+             gU = aU.kind === JU.Operator ? vU.get(aU.text) : void 0;
+           if (void 0 === gU || gU.precedence < UU) return uU;
+           this.index++;
+           const pU = this.parseBinary(gU.rightAssociative ? gU.precedence : gU.precedence + 1),
+             nU = null !== (FU = tU(aU.text, uU, pU)) && void 0 !== FU ? FU : iU(aU.text, uU.evaluate, pU.evaluate);
+           uU = this.compositeNode([uU, pU], nU)
+         }
+       }
+       parseUnary() {
+         const UU = this.peek();
+         if (UU.kind !== JU.Operator || "-" !== UU.text && "+" !== UU.text && "!" !== UU.text) return this.parsePrimary();
+         this.index++, this.enterNesting();
+         const uU = this.parseUnary();
+         this.depth--;
+         const FU = uU.evaluate;
+ ... (132 more added lines; see GitHub link above)
```

#### 367. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12986-L13021` → after: `L40281-L40287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40281-L40287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40281-L40287) · [Before (L12986-L13021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L12986-L13021)

```diff
-       }), [nU]);
-       const JU = null !== ZU && void 0 !== ZU ? ZU : OU.current;
-       return (0, hU.jsx)("div", {
-         ref: TU,
-         className: RU()("CrosshairShapes", {
-           CrosshairInPreview: yU,
-           CrosshairInEditor: qU || yU,
-           CrosshairSpreads: void 0 !== nU
-         }),
-         children: (0, hU.jsx)("div", {
-           className: "CrosshairShapesOrigin",
-           style: {
-             left: KU.x,
-             top: KU.y,
-             opacity: oU.opacity / 100
-           },
- ... (20 more removed lines; see GitHub link above)
+       } catch (FU) {
+         if (FU instanceof SU) return {
+           ok: !1,
+           error: `${FU.message} at offset ${FU.offset}`
+         };
+         throw FU
+       }
```

#### 368. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13024` → after: `L40290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40290) · [Before (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13024)

```diff
-   36392: (UU, oU, yU) => {
+   41730: (UU, uU, FU) => {
```

#### 369. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13026-L13028` → after: `L40292-L40293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40292-L40293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40292-L40293) · [Before (L13026-L13028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13026-L13028)

```diff
-       c: () => nU,
-       f: () => CU,
-       g: () => mU
+       b: () => jU,
+       d: () => QU
```

#### 370. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13030-L13037` → after: `L40295-L40313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40295-L40313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40295-L40313) · [Before (L13030-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13030-L13037)

```diff
-     var qU = yU(36377);
-     const RU = "XH1-",
-       DU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
-       VU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
-       kU = ["color", "outlineColor"],
-       MU = 1 + 3 * kU.length + VU.length + 1,
-       ZU = Math.ceil(8 * MU / Math.log2(62)),
-       nU = RU.length + ZU;
+     var tU = FU(11314),
+       aU = FU(11343);
+     const gU = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0],
+       [0, -1, 0]
+     ];
+     var pU = FU(11367),
+       nU = FU(41559),
+       NU = FU(11361);
+     const dU = {
+       1: [0, -1],
+       2: [-1, 0],
+ ... (3 more added lines; see GitHub link above)
```

#### 371. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13040-L13042` → after: `L40316-L40317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40316-L40317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40316-L40317) · [Before (L13040-L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13040-L13042)

```diff
-       let oU = 90;
-       for (const yU of UU) oU = 31 * oU + yU & 255;
-       return oU
+       let [uU, FU] = UU;
+       return [-FU, uU]
```

#### 372. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13048-L13057` → after: `L40321-L40325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40321-L40325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40321-L40325) · [Before (L13048-L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13048-L13057)

```diff
-       let yU = 0n;
-       for (const RU of UU) {
-         const UU = hU.indexOf(RU);
-         if (UU < 0) return null;
-         yU = yU * PU + BigInt(UU)
-       }
-       if (yU >> BigInt(8 * oU) !== 0n) return null;
-       const qU = [];
-       for (let RU = 0; RU < oU; RU++) qU.unshift(Number(0xffn & yU)), yU >>= 8n;
-       return qU
+       return UU[0] === uU[0] && UU[1] === uU[1]
+     }
+ 
+     function WU(UU, uU) {
+       return UU[0] * uU[0] + UU[1] * uU[1] === 0
```

#### 373. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13061-L13083` → after: `L40353-L40354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40353-L40354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40353-L40354) · [Before (L13061-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13061-L13083)

```diff
-       let oU = "shapes" === UU.style ? 1 : 0;
-       DU.forEach(((yU, qU) => {
-         UU[yU] && (oU |= 1 << qU + 1)
-       }));
-       const yU = [oU];
-       for (const RU of kU) {
-         const oU = (0, qU.j)(RU, UU[RU]);
-         yU.push(oU >> 16 & 255, oU >> 8 & 255, 255 & oU)
-       }
-       for (const RU of VU) {
-         const {
-           min: oU,
-           step: DU
-         } = qU.c[RU];
-         yU.push(Math.round(((0, qU.j)(RU, UU[RU]) - oU) / DU))
-       }
- ... (7 more removed lines; see GitHub link above)
+       var uU, FU;
+       return null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.meta.rootName) && void 0 !== uU ? uU : ""
```

#### 374. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13087-L13091` → after: `L40358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40358) · [Before (L13087-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13087-L13091)

```diff
-       for (const oU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${ZU}})`, "gi"))) {
-         const UU = wU(pU(oU[1], MU));
-         if (UU) return UU
-       }
-       return null
+       return sU(UU) === xU.j && (0, xU.Q)(tU.j[UU].name)
```

#### 375. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13095-L13111` → after: `L40370-L40374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40370-L40374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40370-L40374) · [Before (L13095-L13111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13095-L13111)

```diff
-       if (!UU || UU.length !== MU || TU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
-       const oU = UU[0],
-         yU = {
-           ...qU.f,
-           style: 1 & oU ? "shapes" : "classic"
-         };
-       DU.forEach(((UU, qU) => {
-         yU[UU] = 0 !== (oU & 1 << qU + 1)
-       }));
-       let RU = 1;
-       for (const qU of kU) yU[qU] = UU[RU] << 16 | UU[RU + 1] << 8 | UU[RU + 2], RU += 3;
-       for (const DU of VU) {
-         const {
-           min: oU,
-           step: VU
-         } = qU.c[DU];
- ... (1 more removed lines; see GitHub link above)
+       var uU, FU;
+       const aU = null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta;
+       return (null === aU || void 0 === aU ? void 0 : aU.rootName) !== hU.n ? null : {
+         rot: null !== (FU = aU.rot) && void 0 !== FU ? FU : 1,
+         half: (0, hU.e)(aU.rootName, aU.metaStr)
```

#### 376. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13115-L13181` → after: `L40377-L40419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40377-L40419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40377-L40419) · [Before (L13115-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13115-L13181)

```diff
-   },
-   36377: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => qU,
-       f: () => RU,
-       j: () => DU,
-       l: () => ZU,
-       n: () => MU,
-       r: () => nU,
-       s: () => kU,
-       u: () => VU
-     });
-     const qU = {
-         opacity: {
-           min: 5,
-           max: 100,
- ... (51 more removed lines; see GitHub link above)
+ 
+     function cU(UU, uU, FU, tU) {
+       return yU(UU(uU, FU, tU))
+     }
+ 
+     function zU(UU, uU) {
+       return null !== uU ? (0, hU.c)(hU.n, UU, uU) : 1 === UU ? hU.n : `${hU.n}|meta|rot${UU}`
+     }
+ 
+     function JU(UU, uU, FU, tU, aU) {
+       let {
+         rot: gU,
+         half: pU
+       } = aU;
+       const [nU, NU] = (0, hU.j)(gU, pU), dU = cU(UU, uU + nU, FU, tU + NU);
+       return null !== dU && dU.rot === gU && dU.half === hU.o[pU]
+ ... (27 more added lines; see GitHub link above)
```

#### 377. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13183-L13203` → after: `L40421-L40562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40421-L40562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40421-L40562) · [Before (L13183-L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13183-L13203)

```diff
-       },
-       RU = Object.freeze({
-         style: "classic",
-         color: 16777215,
-         opacity: 100,
-         outline: 1.2,
-         outlineColor: 0,
-         growOnClick: !0,
-         size: 100,
-         lines: !0,
-         lineLength: 6,
-         lineThickness: 2,
-         gap: 3,
-         tStyle: !1,
-         dot: !1,
-         dotSize: 2,
- ... (5 more removed lines; see GitHub link above)
+       }
+       stairsAt(UU, uU, FU, tU) {
+         const aU = UU(uU, FU, tU);
+         return this.handles(aU) ? this.stairsOf(aU) : null
+       }
+       cornerAt(UU, uU, FU, tU, aU) {
+         let {
+           rot: gU,
+           half: pU
+         } = aU;
+         const nU = dU[gU],
+           NU = aU => {
+             let [nU, NU] = aU;
+             const dU = this.stairsAt(UU, uU + nU, FU, tU + NU);
+             return null !== dU && dU.rot === gU && dU.half === pU
+           },
+ ... (126 more added lines; see GitHub link above)
```

#### 378. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13205-L13215` → after: `L40564-L40569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40564-L40569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40564-L40569) · [Before (L13205-L13215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13205-L13215)

```diff
-     function DU(UU, oU) {
-       var yU;
-       const {
-         min: DU,
-         max: VU,
-         step: kU
-       } = qU[UU];
-       if (!Number.isFinite(oU)) return RU[UU];
-       const MU = (null !== (yU = String(kU).split(".")[1]) && void 0 !== yU ? yU : "").length,
-         ZU = Number((Math.round(oU / kU) * kU).toFixed(MU));
-       return Math.min(VU, Math.max(DU, ZU))
+     function jU(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       for (const nU of ZU)
+         if (nU.handles(aU)) return nU.shape(UU, uU, FU, tU, aU, gU, pU);
+       return aU
```

#### 379. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13219` → after: `L40597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40597) · [Before (L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13219)

```diff
-       const qU = "number" === typeof yU ? DU(oU, yU) : yU;
+       const tU = new Set([gU.f, gU.c, oU, ...uU, ...FU, ...UU ? [pU.j] : []]);
```

#### 380. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13221-L13222` → after: `L40599-L40600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40599-L40600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40599-L40600) · [Before (L13221-L13222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13221-L13222)

```diff
-         ...UU,
-         [oU]: qU
+         makers: new Set(uU),
+         roots: tU
```

#### 381. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13226-L13228` → after: `L40625-L40635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40625-L40635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40625-L40635) · [Before (L13226-L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13226-L13228)

```diff
-     function kU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(RU).every((qU => yU.includes(qU) || UU[qU] === oU[qU]))
+     function qU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const FU = tU.j[UU],
+         aU = null === FU || void 0 === FU ? void 0 : FU.meta.rootName,
+         WU = KU[uU];
+       if (!aU || !WU.roots.has(aU)) return null;
+       if ((0, gU.j)(aU)) return (0, pU.I)(FU.name) === uU ? NU : null;
+       if (aU === pU.j) return dU;
+       if (aU === oU) return FU.name.endsWith("|Water") ? AU : null;
+       const [xU, LU] = nU.g[(FU.meta.rot || 1) - 1];
+       return (0, pU.L)(WU.makers.has(aU) ? "maker" : "user", [-xU, 0, -LU])
```

#### 382. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13231-L13232` → after: `L40638-L40649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40638-L40649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40638-L40649) · [Before (L13231-L13232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13231-L13232)

```diff
-     function MU(UU) {
-       return kU(UU, RU)
+     function CU(UU, uU, FU, aU) {
+       let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: nU
+       } = KU[gU];
+       return eU.some(((dU, AU) => {
+         var oU, WU;
+         let [KU, xU, LU] = dU;
+         const eU = UU(uU + KU, FU + xU, aU + LU),
+           CU = qU(eU, gU);
+         return null !== CU && nU.has(null !== (oU = null === (WU = tU.j[eU]) || void 0 === WU ? void 0 : WU.meta.rootName) && void 0 !== oU ? oU : "") && !(0, pU.M)(NU, CU, bU[AU])
+       }))
```

#### 383. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13236` → after: `L40653-L40654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40653-L40654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40653-L40654) · [Before (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13236)

```diff
-       return `#${UU.toString(16).padStart(6,"0")}`
+       const uU = tU.j[UU];
+       return uU ? (0, pU.I)(uU.name) : null
```

#### 384. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13240-L13241` → after: `L40659-L40727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40659-L40727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40659-L40727) · [Before (L13240-L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13240-L13241)

```diff
-       const oU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
-       return oU ? parseInt(oU[1], 16) : null
+       if (!iU) {
+         iU = new Map;
+         for (const UU of ["water", "cryo"])
+           for (let uU = 0; uU < 64; uU++)
+             for (const FU of [!1, !0]) iU.set((0, gU.l)(UU, uU, FU), {
+               ZK: UU,
+               mask: uU,
+               full: FU
+             })
+       }
+       return iU.get(UU)
+     }
+     const GU = new Map(Array.from({
+       length: gU.g + 1
+     }, ((UU, uU) => [(0, gU.m)(uU), uU])));
+ 
+ ... (53 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13244` → after: `L40730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40730) · [Before (L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13244)

```diff
-   36394: (UU, oU, yU) => {
+   41759: (UU, uU, FU) => {
```

#### 386. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13246` → after: `L40732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40732) · [Before (L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13246)

```diff
-       c: () => TU,
+       b: () => nU,
```

#### 387. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13249-L13255` → after: `L40735-L40738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40735-L40738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40735-L40738) · [Before (L13249-L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13249-L13255)

```diff
-     var qU = yU(68),
-       RU = yU(38),
-       DU = yU(36392),
-       VU = yU(36377);
-     const kU = "crosshairCode";
-     let MU = null;
-     const ZU = new Set;
+     var tU = FU(402),
+       aU = FU.n(tU),
+       gU = FU(41763),
+       pU = FU.n(gU);
```

#### 388. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13257-L13261` → after: `L40740-L40757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40740-L40757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40740-L40757) · [Before (L13257-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13257-L13261)

```diff
-     function nU() {
-       if (null === MU) {
-         var UU;
-         const oU = RU.k.getItem(kU);
-         MU = null !== (UU = "string" === typeof oU ? (0, DU.f)(oU) : null) && void 0 !== UU ? UU : VU.f
+     function nU(UU) {
+       return {
+         name: "collideEntitiesProjectile",
+         order: 70,
+         state: {
+           callback: null,
+           _lastPos: null
+         },
+         vy: function(UU, uU) {},
+         qT: null,
+         system: function(uU, FU) {
+           ! function(UU) {
+             const uU = UU.Gy.oV("collideEntitiesProjectile");
+             if (0 === uU.length) return;
+             const FU = WU(UU);
+             for (const tU of uU) tU && oU(UU, tU, FU)
+ ... (2 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13266-L13268` → after: `L40761-L40767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40761-L40767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40761-L40767) · [Before (L13266-L13268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13266-L13268)

```diff
-     function TU(UU) {
-       MU = UU, (0, VU.n)(UU) ? RU.k.removeItem(kU) : RU.k.setItem(kU, (0, DU.g)(UU));
-       for (const oU of ZU) oU()
+     function NU(UU, uU) {
+       var FU;
+       const tU = WU(UU),
+         gU = UU.Gy.I6(uU),
+         pU = UU.Gy.sUU(uU),
+         nU = [gU.ZW.base[0] + pU.width / 2, gU.ZW.base[1] + pU.height / 2, gU.ZW.base[2] + pU.width / 2];
+       aU().add(nU, nU, null !== (FU = pU.aK) && void 0 !== FU ? FU : UU.aK), oU(UU, UU.Gy.getState(uU, "collideEntitiesProjectile"), tU, nU)
```

#### 390. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13271-L13281` → after: `L40772-L40801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40772-L40801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40772-L40801) · [Before (L13271-L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13271-L13281)

```diff
-     function hU() {
-       const [UU, oU] = (0, qU.useState)(nU);
-       return (0, qU.useEffect)((() => {
-         const UU = () => {
-           oU(nU())
-         };
-         return UU(), yU = UU, ZU.add(yU), () => {
-           ZU.delete(yU)
-         };
-         var yU
-       }), []), UU
+     function oU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.Gy.mC(uU.GV);
+       if (null === uU._lastPos) return void(uU._lastPos = aU().clone(tU));
+       aU().sub(dU, tU, uU._lastPos);
+       const gU = aU().length(dU);
+       0 === gU && (dU[0] = 1e-4);
+       for (let aU = 0; aU < AU.length; aU++) {
+         const tU = FU[aU];
+         if (!UU.Gy.ZtU(tU.GV, "collideEntities")) continue;
+         if (!tU.BgU) continue;
+         const oU = pU().distance(uU._lastPos, dU, AU[aU]);
+         if (nU = uU._lastPos, NU = AU[aU], (nU[0] >= NU[0][0] && nU[0] <= NU[1][0] && nU[1] >= NU[0][1] && nU[1] <= NU[1][1] && nU[2] >= NU[0][2] && nU[2] <= NU[1][2] || Math.abs(oU) <= gU) && (uU.callback(tU.GV), !UU.Gy.ZtU(uU.GV, "collideEntitiesProjectile"))) break
+       }
+       var nU, NU;
+       aU().copy(uU._lastPos, tU)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13284` → after: `L40804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40804) · [Before (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13284)

```diff
-   36478: (UU, oU, yU) => {
+   40999: (UU, uU, FU) => {
```

#### 392. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13286-L13288` → after: `L40806-L40807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40806-L40807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40806-L40807) · [Before (L13286-L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13286-L13288)

```diff
-       e: () => RU,
-       h: () => VU,
-       i: () => DU
+       d: () => dU,
+       g: () => AU
```

#### 393. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13290-L13291` → after: `L40809-L40812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40809-L40812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40809-L40812) · [Before (L13290-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13290-L13291)

```diff
-     var qU = yU(68);
-     const RU = new class {
+     var tU = FU(40984),
+       aU = FU(8141),
+       gU = FU(8139);
+     class pU {
```

#### 394. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13293` → after: `L40814-L40821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40814-L40821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40814-L40821) · [Before (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13293)

```diff
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+         this.GV = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: aU.o.DEFAULT,
+           tier: null
+         }, this.rl = {
+           dir: 0,
+           pressTime: 0,
+           releaseTime: 0
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = aU.l.NORMAL, this.movementTypeLastTick = aU.l.NORMAL, this. … [truncated]
```

#### 395. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13295-L13297` → after: `L40823-L40824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40823-L40824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40823-L40824) · [Before (L13295-L13297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13295-L13297)

```diff
-       getInFlight(UU) {
-         var oU;
-         return null !== (oU = this.inFlight.get(UU)) && void 0 !== oU ? oU : 0
+       shouldIgnoreCrouchingSpeedReduction() {
+         return this._flying || this.isInFluid() && !this.isOnGround()
```

#### 396. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13299-L13300` → after: `L40826-L40827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40826-L40827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40826-L40827) · [Before (L13299-L13300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13299-L13300)

```diff
-       setInFlight(UU, oU) {
-         this.getInFlight(UU) !== oU && (this.inFlight.set(UU, oU), this.notify())
+       isInFluid() {
+         return this._cachedInFluid
```

#### 397. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13302-L13305` → after: `L40829-L40830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40829-L40830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40829-L40830) · [Before (L13302-L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13302-L13305)

```diff
-       subscribe(UU) {
-         return this.listeners.add(UU), () => {
-           this.listeners.delete(UU)
-         }
+       isOnGround() {
+         return this.XW.Gy.I6(this.GV).atRestY() < 0
```

#### 398. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13307-L13309` → after: `L40832-L40833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40832-L40833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40832-L40833) · [Before (L13307-L13309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13307-L13309)

```diff
-       getLanding(UU) {
-         var oU, yU;
-         return null !== (oU = null === (yU = this.landings.get(UU)) || void 0 === yU ? void 0 : yU.at(-1)) && void 0 !== oU ? oU : null
+       isInCobweb() {
+         return this._cachedInCobweb
```

#### 399. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13311-L13313` → after: `L40835-L40836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40835-L40836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40835-L40836) · [Before (L13311-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13311-L13313)

```diff
-       hasLanding(UU, oU) {
-         var yU, qU;
-         return null !== (yU = null === (qU = this.landings.get(UU)) || void 0 === qU ? void 0 : qU.includes(oU)) && void 0 !== yU && yU
+       getBlockIdsStandingOn() {
+         return (0, tU.h)(this.XW, this.GV, !1)
```
