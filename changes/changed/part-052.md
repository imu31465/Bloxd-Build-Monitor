# Changed — Bundle Modifications Report (Part 052 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `52 / 100` (**366** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1268 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8)

#### 1085. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15985` → after: `L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16302) · [Before (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15985)

```diff
-         const cD = `${aD[0]},${aD[1]},${aD[2]},${ED}`,
+         const EU = `${aU[0]},${aU[1]},${aU[2]},${pU}`,
```

#### 1086. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15987-L15997` → after: `L16304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16304) · [Before (L15987-L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15987-L15997)

```diff
-         return cD === this.afloatKey && mD - this.afloatAt < DV ? this.afloat : (this.afloatKey = cD, this.afloatAt = mD, function(DD, ED) {
-           for (const [aD, cD, mD] of lj) {
-             const kD = ED(DD[0] + aD, DD[1] + cD, DD[2] + mD);
-             if (void 0 === kD || null !== kD && !hj(kD)) return !1
-           }
-           return !0
-         }(aD, ((ED, aD, cD) => function(DD, ED, aD, cD) {
-           if (!DD.isBlockInLoadedChunk(ED, aD, cD)) return;
-           const mD = DD.getBlockId(ED, aD, cD);
-           return 0 === mD ? null : DD.getMetaInfo(mD).rootName
-         }(DD, ED, aD, cD))))
+         return EU === this.afloatKey && cU - this.afloatAt < Lr ? this.afloat : (this.afloatKey = EU, this.afloatAt = cU, Wr(aU, ((pU, aU, EU) => Gr(UU, pU, aU, EU))))
```

#### 1087. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16025` → after: `L16332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16332) · [Before (L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16025)

```diff
-             detail: `${gj}${DD}`,
+             detail: `${Fr}${UU}`,
```

#### 1088. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16040` → after: `L16347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16347) · [Before (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16040)

```diff
-           detail: `${gj}lookOreAfloat`,
+           detail: `${Fr}lookOreAfloat`,
```

#### 1089. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16046` → after: `L16353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16353) · [Before (L16046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16046)

```diff
-         const aD = `${DD}|${ED}`;
+         const aU = `${UU}|${pU}`;
```

#### 1090. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16049-L16070` → after: `L16356-L16357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16356-L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16356-L16357) · [Before (L16049-L16070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16049-L16070)

```diff
-           const mD = function(DD, ED) {
-             var aD;
-             if (!(DD in AE)) return [];
-             const cD = null !== (aD = PE[DD]) && void 0 !== aD ? aD : [],
-               mD = new Map;
-             for (const TD of Nk(DD, ED))
-               if ((cD.includes(TD) || Pk(TD.output) && Mk(TD.output) > cE(DD)) && Mk(TD.output) <= ED) {
-                 var kD;
-                 const DD = null !== (kD = mD.get(TD.output)) && void 0 !== kD ? kD : [];
-                 DD.push(TD.input), mD.set(TD.output, DD)
-               } return tk([...mD], (DD => {
-               let [ED] = DD;
-               return -Mk(ED)
-             })).map((DD => {
-               let [ED, aD] = DD;
-               return {
- ... (6 more removed lines; see GitHub link above)
+           const cU = sd(UU, pU);
+           EU = cU.length > 0 ? cU : lr, this.rowsByKey.set(aU, EU)
```

#### 1091. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16078` → after: `L16365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16365) · [Before (L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16078)

```diff
-         } = DD.getMetaInfo(ED), mD = (0, ma.i)(cD) ? ED : aD;
+         } = UU.getMetaInfo(pU), cU = (0, Ka.m)(EU) ? pU : aU;
```

#### 1092. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16083-L16085` → after: `L16370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16370) · [Before (L16083-L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16083-L16085)

```diff
-           const aD = function(DD) {
-             return Ac(xj, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD)
-           }(cD, DD.blockIdToBlockName(ED));
+           const aU = Vr(EU, UU.blockIdToBlockName(pU));
```

#### 1093. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16097` → after: `L16442-L16459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16442-L16459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16442-L16459) · [Before (L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16097)

```diff
-     var EV = aD(7400);
+ 
+     function Gr(UU, pU, aU, EU) {
+       if (!UU.isBlockInLoadedChunk(pU, aU, EU)) return;
+       const cU = UU.getBlockId(pU, aU, EU);
+       return 0 === cU ? null : UU.getMetaInfo(cU).rootName
+     }
+ 
+     function Sr(UU, pU, aU) {
+       const EU = rr(UU, pU, aU);
+       if (null !== EU) return EU;
+       const cU = nc(UU, pU, aU);
+       return null === cU.mode && null === cU.next ? qr : cU
+     }
+ 
+     function ir(UU, pU) {
+       return UU.mode === pU.mode && UU.detail === pU.detail && UU.next === pU.next && UU.nextState === pU.nextState
+ ... (2 more added lines; see GitHub link above)
```

#### 1094. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16105` → after: `L16467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16467) · [Before (L16105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16105)

```diff
-         } = (0, Cm.H)(), [TD, vD] = (0, cD.useState)(null), {
+         } = (0, jc.J)(), [dU, HU] = (0, EU.useState)(null), {
```

#### 1095. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16107` → after: `L16469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16469) · [Before (L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16107)

```diff
-         } = (0, EV.Q)(TD), [sD, ID] = (0, cD.useState)((() => mD.get()));
+         } = (0, jr.N)(dU), [hU, DU] = (0, EU.useState)((() => cU.get()));
```

#### 1096. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16115` → after: `L16477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16477) · [Before (L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16115)

```diff
-           return DD.style.setProperty("--baf2-look-target-top", `${nD}px`), () => {
+           return UU.style.setProperty("--baf2-look-target-top", `${sU}px`), () => {
```

#### 1097. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16121` → after: `L16483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16483) · [Before (L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16121)

```diff
-         } = (0, mm.n)(["isTouchScreen"]), SD = (0, Tm.p)().length > 0, {
+         } = (0, xc.o)(["isTouchScreen"]), nU = (0, Bc.n)().length > 0, {
```

#### 1098. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16179-L16180` → after: `L16541-L16542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16541-L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16541-L16542) · [Before (L16179-L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16179-L16180)

```diff
-                 const cD = aD.length > 1 ? ` ${kD("buildAFactory2Game:recipeMore",{count:String(aD.length-1)})}` : "";
-                 return `${kD((0,fm.e)(aD[0]))}${cD} \u2192 ${kD((0,fm.e)(ED))}`
+                 const EU = aU.length > 1 ? ` ${XU("buildAFactory2Game:recipeMore",{count:String(aU.length-1)})}` : "";
+                 return `${XU((0,fX.d)(aU[0]))}${EU} \u2192 ${XU((0,fX.d)(pU))}`
```

#### 1099. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16199` → after: `L16561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16561) · [Before (L16199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16199)

```diff
-       for (let aD = 1; aD <= 4; aD++) aD > 1 && ED.push(`${DD}|meta|rot${aD}`), ED.push(`${DD}|meta|rot${aD}|Running`);
+       for (let aU = 1; aU <= 4; aU++) aU > 1 && pU.push(`${UU}|meta|rot${aU}`), pU.push(`${UU}|meta|rot${aU}|Running`);
```

#### 1100. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16208` → after: `L16570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16570) · [Before (L16208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16208)

```diff
-       return `${DD},${ED},${aD}`
+       return `${UU},${pU},${aU}`
```

#### 1101. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16219-L16226` → after: `L16581-L16615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16581-L16615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16581-L16615) · [Before (L16219-L16226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16219-L16226)

```diff
-       ] : um(aD) ? function(DD, ED) {
-         const aD = DD[0] - 2 * ED[0],
-           cD = DD[2] - 2 * ED[2],
-           mD = [];
-         for (let kD = -1; kD <= 1; kD++)
-           for (let ED = -1; ED <= 1; ED++) mD.push([aD + kD, DD[1], cD + ED]);
-         return mD
-       }([0, 0, 0], cD) : cV
+       ] : Lc(aU) ? Gc([0, 0, 0], EU) : Qr
+     }
+ 
+     function gr(UU, pU) {
+       const aU = new Set,
+         EU = [];
+       for (const {
+           pos: cU,
+           offsets: XU
+         }
+         of UU)
+         for (const [UU, dU, HU] of XU) {
+           const XU = yr([cU[0] + UU, cU[1] + dU, cU[2] + HU], pU),
+             sU = kr(...XU);
+           aU.has(sU) || (aU.add(sU), EU.push(XU))
+         }
+ ... (19 more added lines; see GitHub link above)
```

#### 1102. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16249` → after: `L16638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16638) · [Before (L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16249)

```diff
-         const cD = EC.f.Sy,
+         const EU = KV.f.vA,
```

#### 1103. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16307` → after: `L16696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16696) · [Before (L16307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16307)

```diff
-         const TD = EC.f.Sy,
+         const dU = KV.f.vA,
```

#### 1104. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16316-L16330` → after: `L16705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16705) · [Before (L16316-L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16316-L16330)

```diff
-         return ED.machines = sD, ED.cellChunks = function(DD, ED) {
-           const aD = new Set,
-             cD = [];
-           for (const {
-               pos: mD,
-               offsets: kD
-             }
-             of DD)
-             for (const [DD, TD, vD] of kD) {
-               const kD = TV([mD[0] + DD, mD[1] + TD, mD[2] + vD], ED),
-                 nD = vV(...kD);
-               aD.has(nD) || (aD.add(nD), cD.push(kD))
-             }
-           return cD
-         }(sD, TD), ED.scannedVersion = ED.checkedVersion, ED.scannedAt = performance.now(), Math.max(nD, 1)
+         return pU.machines = hU, pU.cellChunks = gr(hU, dU), pU.scannedVersion = pU.checkedVersion, pU.scannedAt = performance.now(), Math.max(sU, 1)
```

#### 1105. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16342-L16358` → after: `L16717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16717) · [Before (L16342-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16342-L16358)

```diff
-         const ED = function(DD, ED) {
-             const aD = new Set,
-               cD = [];
-             for (const {
-                 pos: mD,
-                 offsets: kD
-               }
-               of DD)
-               for (const [DD, TD, vD] of kD) {
-                 const kD = mD[0] + DD,
-                   nD = mD[1] + TD,
-                   sD = mD[2] + vD,
-                   ID = `${kD},${nD},${sD}`;
-                 aD.has(ID) || (aD.add(ID), ED(kD, nD, sD) && cD.push([kD, nD, sD]))
-               }
-             return cD
- ... (1 more removed lines; see GitHub link above)
+         const pU = mr([...this.chunks.values()].flatMap((UU => UU.machines)), ((pU, aU, EU) => UU.isBlockInLoadedChunk(pU, aU, EU) && 0 === UU.getBlockId(pU, aU, EU))),
```

#### 1106. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16366` → after: `L16725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16725) · [Before (L16366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16366)

```diff
-         for (const [TD, vD, nD] of ED)(0, aC.g)(mD, kD, [TD - cD[0] + .5, vD - cD[1] + .5, nD - cD[2] + .5], sV, aD);
+         for (const [dU, HU, sU] of pU)(0, VV.e)(cU, XU, [dU - EU[0] + .5, HU - EU[1] + .5, sU - EU[2] + .5], wr, aU);
```

#### 1107. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16371` → after: `L16730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16730) · [Before (L16371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16371)

```diff
-           rgb: aD ? uV : IV,
+           rgb: aU ? UT : Or,
```

#### 1108. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16438` → after: `L16822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16822) · [Before (L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16438)

```diff
-         const nD = kD > this.budget ? this.budget / kD : 1;
+         const sU = XU > this.budget ? this.budget / XU : 1;
```

#### 1109. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16452` → after: `L16836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16836) · [Before (L16452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16452)

```diff
-             vD = 0 === ED && TD > 0 ? Math.min(.5, .1 * TD) / TD : 0;
+             HU = 0 === pU && dU > 0 ? Math.min(.5, .1 * dU) / dU : 0;
```

#### 1110. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16463-L16486` → after: `L16847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16847) · [Before (L16463-L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16463-L16486)

```diff
-         this.budget -= CD, this.particles ??= DD.createParticles(function(DD) {
-           const [ED, aD] = DD.colours;
-           return {
-             texture: "square_particle",
-             capacity: 400,
-             minLifeTime: DD.life[0] / SV,
-             maxLifeTime: DD.life[1] / SV,
-             minSize: DD.size[0],
-             maxSize: DD.size[1],
-             minEmitPower: 1,
-             maxEmitPower: 1,
-             emitRate: 0,
-             colorGradients: [{
-               timeFraction: 0,
-               minColor: [ED[0], ED[1], ED[2], 1],
-               maxColor: [aD[0], aD[1], aD[2], 1]
- ... (8 more removed lines; see GitHub link above)
+         this.budget -= MU, this.particles ??= UU.createParticles(HT(this.style), {
```

#### 1111. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16495-L16498` → after: `L16861-L16866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16861-L16866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16861-L16866) · [Before (L16495-L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16495-L16498)

```diff
-       return "Air" !== ED || aD || ! function(DD) {
-         const ED = DD.split("|")[0];
-         return void 0 !== gE[ED] || bV.has(ED)
-       }(cD) ? null : DD
+       return "Air" !== pU || aU || !DT(EU) ? null : UU
+     }
+ 
+     function AT(UU, pU) {
+       const aU = UU.split("|")[0];
+       return lU(aU) && pU !== Vc && "Sky Pack" !== pU ? aU : null
```

#### 1112. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16556` → after: `L16928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16928) · [Before (L16556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16556)

```diff
-         blendMode: Cv.d.OneOne
+         blendMode: hs.e.OneOne
```

#### 1113. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16568` → after: `L16940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16940) · [Before (L16568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16568)

```diff
-         for (const [mD, kD] of this.flames)(mD === ED ? cD : this.lit.has(mD)) || this.setEmitting(kD, !1), mD === ED || DD.getPositionView(mD) ? !kD.emitting && aD - kD.offAt >= 1300 && (kD.particles.stop(), this.flames.delete(mD)) : (kD.particles.dispose(), this.flames.delete(m … [truncated]
+         for (const [cU, XU] of this.flames)(cU === pU ? EU : this.lit.has(cU)) || this.setEmitting(XU, !1), cU === pU || UU.getPositionView(cU) ? !XU.emitting && aU - XU.offAt >= 1300 && (XU.particles.stop(), this.flames.delete(cU)) : (XU.particles.dispose(), this.flames.delete(c … [truncated]
```

#### 1114. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16580` → after: `L16952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16952) · [Before (L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16580)

```diff
-           option: null !== (aD = DD.getClientOption(ED, "jumpHoldThrust")) && void 0 !== aD ? aD : null,
+           option: null !== (aU = UU.getClientOption(pU, "jumpHoldThrust")) && void 0 !== aU ? aU : null,
```

#### 1115. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16596-L16597` → after: `L16968-L16969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16968-L16969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16968-L16969) · [Before (L16596-L16597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16596-L16597)

```diff
-         const vD = null !== (cD = this.flames.get(aD)) && void 0 !== cD ? cD : this.create(DD, aD, kD),
-           nD = null !== (mD = DD.getDrawnHeading(aD)) && void 0 !== mD ? mD : 0,
+         const HU = null !== (EU = this.flames.get(aU)) && void 0 !== EU ? EU : this.create(UU, aU, XU),
+           sU = null !== (cU = UU.getDrawnHeading(aU)) && void 0 !== cU ? cU : 0,
```

#### 1116. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16627` → after: `L17032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17032) · [Before (L16627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16627)

```diff
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Wm.l.subscribe("setDirectionArrow", (DD => {
+         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [kc.n.subscribe("setDirectionArrow", (UU => {
```

#### 1117. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16633` → after: `L17038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17038) · [Before (L16633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16633)

```diff
-         })), Wm.l.subscribe("clearDirectionArrow", (DD => {
+         })), kc.n.subscribe("clearDirectionArrow", (UU => {
```

#### 1118. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16641` → after: `L17046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17046) · [Before (L16641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16641)

```diff
-         for (const DD of this.subs) Wm.l.unsubscribe(DD)
+         for (const UU of this.subs) kc.n.unsubscribe(UU)
```

#### 1119. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16646-L16659` → after: `L17051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17051) · [Before (L16646-L16659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16646-L16659)

```diff
-         aD - this.checkedAt > 1e3 && (this.checkedAt = aD, this.open = function(DD, ED) {
-           const [aD, cD, mD] = DD.map(Math.floor);
-           if (!KV(ED(aD, cD, mD))) return null;
-           for (const [kD, TD] of [
-               [1, 0],
-               [0, 1]
-             ]) {
-             const DD = ED(aD + kD, cD, mD + TD),
-               vD = ED(aD - kD, cD, mD - TD);
-             if (tV(vD) && KV(DD)) return [kD, 0, TD];
-             if (tV(DD) && KV(vD)) return [0 - kD, 0, 0 - TD]
-           }
-           return null
-         }(mD, ((ED, aD, cD) => DD.blockIdToBlockName(DD.getBlockId(ED, aD, cD)))));
+         aU - this.checkedAt > 1e3 && (this.checkedAt = aU, this.open = fT(cU, ((pU, aU, EU) => UU.blockIdToBlockName(UU.getBlockId(pU, aU, EU)))));
```

#### 1120. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16670` → after: `L17062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17062) · [Before (L16670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16670)

```diff
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
+         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
```

#### 1121. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16672` → after: `L17064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17064) · [Before (L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16672)

```diff
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.cW = () => {
+         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mV = () => {
```

#### 1122. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16677-L16678` → after: `L17069-L17070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17069-L17070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17069-L17070) · [Before (L16677-L16678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16677-L16678)

```diff
-           this.queued = !1, this.ZC || this.clear()
-         }, window.addEventListener("resize", this.cW)
+           this.queued = !1, this.gM || this.clear()
+         }, window.addEventListener("resize", this.mV)
```

#### 1123. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16682` → after: `L17074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17074) · [Before (L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16682)

```diff
-         this.api = DD, this.project = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.projectWorldPosToScreenPos) && void 0 !== aD ? aD : null, this.queued || this.ZC || (this.queued = !0, queueMicrotask(this.run))
+         this.api = UU, this.project = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.projectWorldPosToScreenPos) && void 0 !== aU ? aU : null, this.queued || this.gM || (this.queued = !0, queueMicrotask(this.run))
```

#### 1124. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16685` → after: `L17077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17077) · [Before (L16685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16685)

```diff
-         this.ZC = !0;
+         this.gM = !0;
```

#### 1125. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16689` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17081) · [Before (L16689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16689)

```diff
-         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.cW)
+         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.mV)
```

#### 1126. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16709` → after: `L17101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17101) · [Before (L16709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16709)

```diff
-             const DD = 0 === vD ? `translateX(${TD}px)` : `translate(${TD}px, ${vD}px)`;
+             const UU = 0 === HU ? `translateX(${dU}px)` : `translate(${dU}px, ${HU}px)`;
```

#### 1127. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16716` → after: `L17108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17108) · [Before (L16716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16716)

```diff
-         const aD = null !== (DD = this.tracker) && void 0 !== DD && DD.isConnected ? this.tracker : null !== (ED = this.trackers[0]) && void 0 !== ED ? ED : null;
+         const aU = null !== (UU = this.tracker) && void 0 !== UU && UU.isConnected ? this.tracker : null !== (pU = this.trackers[0]) && void 0 !== pU ? pU : null;
```

#### 1128. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16722-L16723` → after: `L17114-L17115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17114-L17115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17114-L17115) · [Before (L16722-L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16722-L16723)

```diff
-             TD = DD && ED ? Math.max(DD.top, ED.top) : null !== (mD = null === DD || void 0 === DD ? void 0 : DD.top) && void 0 !== mD ? mD : 0,
-             vD = DD && ED ? Math.min(DD.bottom, ED.bottom) : null !== (kD = null === DD || void 0 === DD ? void 0 : DD.bottom) && void 0 !== kD ? kD : 0;
+             dU = UU && pU ? Math.max(UU.top, pU.top) : null !== (cU = null === UU || void 0 === UU ? void 0 : UU.top) && void 0 !== cU ? cU : 0,
+             HU = UU && pU ? Math.min(UU.bottom, pU.bottom) : null !== (XU = null === UU || void 0 === UU ? void 0 : UU.bottom) && void 0 !== XU ? XU : 0;
```

#### 1129. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16749` → after: `L17141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17141) · [Before (L16749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16749)

```diff
-         const aD = null !== (ED = this.toasts[0]) && void 0 !== ED ? ED : null;
+         const aU = null !== (pU = this.toasts[0]) && void 0 !== pU ? pU : null;
```

#### 1130. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16766` → after: `L17158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17158) · [Before (L16766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16766)

```diff
-         const kD = mD.x + aD + (null !== (cD = this.labelOffsets.get(DD)) && void 0 !== cD ? cD : 0),
+         const XU = cU.x + aU + (null !== (EU = this.labelOffsets.get(UU)) && void 0 !== EU ? EU : 0),
```

#### 1131. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16776` → after: `L17168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17168) · [Before (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16776)

```diff
-         this.tracker && this.sizes.unobserve(this.tracker), null === (ED = this.hud) || void 0 === ED || ED.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = DD, this.hud = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.closest(". … [truncated]
+         this.tracker && this.sizes.unobserve(this.tracker), null === (pU = this.hud) || void 0 === pU || pU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = UU, this.hud = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.closest(". … [truncated]
```

#### 1132. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16789` → after: `L17181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17181) · [Before (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16789)

```diff
-         } = cD, kD = cD.x + (null !== (aD = this.labelOffsets.get(DD)) && void 0 !== aD ? aD : 0), TD = this.em, {
+         } = EU, XU = EU.x + (null !== (aU = this.labelOffsets.get(UU)) && void 0 !== aU ? aU : 0), dU = this.em, {
```

#### 1133. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16801-L16802` → after: `L17193-L17194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17193-L17194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17193-L17194) · [Before (L16801-L16802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16801-L16802)

```diff
-         } = this.extentOf(DD), mD = aD.x + (null !== (ED = this.labelOffsets.get(DD)) && void 0 !== ED ? ED : 0), kD = mD + cD - (this.innerWidth - 6);
-         return kD > 0 ? -kD : Math.max(0, 6 - (mD - cD))
+         } = this.extentOf(UU), cU = aU.x + (null !== (pU = this.labelOffsets.get(UU)) && void 0 !== pU ? pU : 0), XU = cU + EU - (this.innerWidth - 6);
+         return XU > 0 ? -XU : Math.max(0, 6 - (cU - EU))
```

#### 1134. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16814` → after: `L17206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17206) · [Before (L16814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16814)

```diff
-         return kD !== (null !== (aD = this.sideLabels.get(cD)) && void 0 !== aD ? aD : 0) && (cD.style.transform = 0 === kD ? "" : `translateX(-50%) translateX(${kD}px)`, 0 === kD ? this.sideLabels.delete(cD) : this.sideLabels.set(cD, kD)), kD
+         return XU !== (null !== (aU = this.sideLabels.get(EU)) && void 0 !== aU ? aU : 0) && (EU.style.transform = 0 === XU ? "" : `translateX(-50%) translateX(${XU}px)`, 0 === XU ? this.sideLabels.delete(EU) : this.sideLabels.set(EU, XU)), XU
```

#### 1135. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16864` → after: `L17263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17263) · [Before (L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16864)

```diff
-         null !== cD && this.OC(DD, cD, aD)
+         null !== EU && this.mM(UU, EU, aU)
```

#### 1136. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16873` → after: `L17272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17272) · [Before (L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16873)

```diff
-             kD !== cD && (null !== kD && ED(cD) > mD ? this.OC(aD, kD, ED) : this.picks.delete(aD))
+             XU !== EU && (null !== XU && pU(EU) > cU ? this.mM(aU, XU, pU) : this.picks.delete(aU))
```

#### 1137. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16885` → after: `L17284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17284) · [Before (L16885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16885)

```diff
-     }(wm.q);
+     }(oc.o);
```

#### 1138. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16897` → after: `L17296-L17300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17296-L17300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17296-L17300) · [Before (L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16897)

```diff
-       DD.getClientOption(ED, "canCraft") && "inventory" !== (null === (mD = Tm.f.topDialog()) || void 0 === mD ? void 0 : mD.menu) && (JV.open(aD, cD.get(), RV(DD)), Tm.f.toggleDialog("inventory", aD))
+       UU.getClientOption(pU, "canCraft") && "inventory" !== (null === (cU = Bc.d.topDialog()) || void 0 === cU ? void 0 : cU.menu) && (xT.open(aU, EU.get(), zT(UU)), Bc.d.toggleDialog("inventory", aU))
+     }
+ 
+     function uT(UU, pU, aU, EU, cU) {
+       "Workbench" === EU.split("|")[0] && UU.getClientOption(aU, "canCraft") && (xT.open("Workbench", cU.get(), zT(UU)), pU.send("baf2WorkbenchOpened", null))
```

#### 1139. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16903-L16915` → after: `L17306-L17307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17306-L17307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17306-L17307) · [Before (L16903-L16915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16903-L16915)

```diff
-       const ED = (0, nk.d)();
-       DD === oV && ED === LV || (oV = DD, LV = ED, (0, wm.t)(function(DD, ED) {
-         const aD = new Map;
-         for (let cD = DD + 1; cD <= mD.length; cD++) {
-           const mD = Kk(cD, DD, ED);
-           if (mD)
-             for (const ED of VD(cD).unlocks) aD.set(ED, {
-               ...mD,
-               stepsAway: cD - DD
-             })
-         }
-         return aD
-       }(DD, ED)))
+       const pU = (0, iX.e)();
+       UU === YT && pU === NT || (YT = UU, NT = pU, (0, oc.q)(Ad(UU, pU)))
```

#### 1140. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16919-L16920` → after: `L17311-L17327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17311-L17327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17311-L17327) · [Before (L16919-L16920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16919-L16920)

```diff
-       return (0, wm.A)(tk(Object.keys(PD), Mk)), () => {
-         (0, wm.A)([])
+       const UU = document.documentElement,
+         pU = (0, lK.e)(".InvenBodyRight", [], (() => {
+           const pU = document.querySelector(".InvenBodyRight");
+           pU && UU.style.setProperty("--baf2-backpack-width", `${pU.offsetWidth}px`)
+         }));
+       return () => {
+         pU(), UU.style.removeProperty("--baf2-backpack-width")
+       }
+     }
+ 
+     function ST(UU) {
+       const pU = zT(UU),
+         aU = kc.n.subscribe(mc, (UU => {
+           xT.follow(UU, pU)
+         }));
+       return () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 1141. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16927-L16935` → after: `L17334-L17346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17334-L17346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17334-L17346) · [Before (L16927-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16927-L16935)

```diff
-       if (!kD || ! function(DD, ED, aD) {
-           if ("Chest" !== ED) return !1;
-           const cD = DD.split("|")[0];
-           if (!dE(cD) || 0 === AE[cD].outputSlots.length) return !1;
-           const mD = Tj(DD);
-           return aD[0] === mD[0] && aD[1] === mD[1] && aD[2] === mD[2]
-         }(aD, null === (cD = DD.gJ(ED)) || void 0 === cD ? void 0 : cD.name, kD.normal)) return !1;
-       const [TD, vD, nD] = kD.NK, sD = DD.getBlockId(TD, vD, nD);
-       return 0 === sD || !0 === (null === (mD = tD.m[sD]) || void 0 === mD ? void 0 : mD.canBePlacedOver)
+       if (!XU || !uC(aU, null === (EU = UU.rY(pU)) || void 0 === EU ? void 0 : EU.name, XU.normal)) return !1;
+       const [dU, HU, sU] = XU.vF, hU = UU.getBlockId(dU, HU, sU);
+       return 0 === hU || !0 === (null === (cU = ZU.l[hU]) || void 0 === cU ? void 0 : cU.canBePlacedOver)
+     }
+     var jT = aU(14390);
+ 
+     function eT(UU, pU, aU, EU, cU, XU, dU) {
+       const HU = vT(XU, dU, UU.isPlayerCrouching(pU));
+       if (null === HU) return;
+       if (UU.jA(aU, EU, cU, HU), !UU.getClientOption(pU, "canPickUpItems")) return;
+       const sU = da[HU.split("|")[0]];
+       var hU, DU, vU;
+       void 0 !== sU && (hU = UU.getInventoryItems(), DU = sU, vU = KV.f.maxItemStackSize, UU.getInventoryFreeSlotCount(pU) > 0 || hU.some((UU => null !== UU && UU.name === DU && null !== UU.amount && UU.amount < vU))) && UU.playSound(pU, (0, jT.e)("pickUp"), .5, 1)
```

#### 1142. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16937-L16938` → after: `L17348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17348) · [Before (L16937-L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16937-L16938)

```diff
-     var fV = aD(14255);
-     const lV = new Set(ka.b);
+     const QT = new Set(Va.e);
```

#### 1143. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16945-L16949` → after: `L17355-L17356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17355-L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17355-L17356) · [Before (L16945-L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16945-L16949)

```diff
-         if (!cD || function(DD) {
-             const ED = DD.split("|")[0];
-             return dE(ED) || null !== Sc(ED) || MD(ED) || ka.b.includes(ED)
-           }(aD) && !lV.has(aD.split("|")[0])) return;
-         const mD = DD.gJ(ED);
+         if (!EU || uE(aU) && !QT.has(aU.split("|")[0])) return;
+         const cU = UU.rY(pU);
```

#### 1144. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16952` → after: `L17359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17359) · [Before (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16952)

```diff
-           [TD, vD, nD] = cD.NK,
+           [dU, HU, sU] = EU.vF,
```

#### 1145. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16954-L16956` → after: `L17361-L17363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17361-L17363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17361-L17363) · [Before (L16954-L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16954-L16956)

```diff
-           ID = tD.m[sD];
-         (0 === sD || null !== ID && void 0 !== ID && ID.xy || null !== ID && void 0 !== ID && ID.canBePlacedOver) && DD.isSolidToPlayerBlockId(kD) && DD.canModifyBlockAt(TD, vD, nD) && DD.cED(TD, vD, nD, kD) && !DD.cED(TD, vD, nD, kD, ED) && (this.lastAt = Date.now(), this.toasts … [truncated]
-           baf2ToastText: [(0, zD.ad)({
+           DU = ZU.l[hU];
+         (0 === hU || null !== DU && void 0 !== DU && DU.YA || null !== DU && void 0 !== DU && DU.canBePlacedOver) && UU.isSolidToPlayerBlockId(XU) && UU.canModifyBlockAt(dU, HU, sU) && UU.IUU(dU, HU, sU, XU) && !UU.IUU(dU, HU, sU, XU, pU) && (this.lastAt = Date.now(), this.toasts … [truncated]
+           baf2ToastText: [(0, yU.ld)({
```

#### 1146. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16958` → after: `L17365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17365) · [Before (L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16958)

```diff
-           }, zD.w.whiteUiText)],
+           }, yU.y.whiteUiText)],
```

#### 1147. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16972` → after: `L17379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17379) · [Before (L16972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16972)

```diff
-         const mD = `${DD.x},${DD.y},${DD.z},${DD.held}`;
+         const cU = `${UU.x},${UU.y},${UU.z},${UU.held}`;
```

#### 1148. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16975` → after: `L17382-L17383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17382-L17383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17382-L17383) · [Before (L16975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16975)

```diff
-         const kD = Pc(DD.y) ? ij(DD.block, DD.held, DD.level) : null;
+         const XU = JE(UU.y) ? (dU = UU.block, HU = UU.held, sU = UU.level, kE(Kr, dU, HU, sU)) : null;
+         var dU, HU, sU;
```

#### 1149. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16979` → after: `L17387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17387) · [Before (L16979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16979)

```diff
-         aD - (null !== (cD = this.hintedAt.get(TD)) && void 0 !== cD ? cD : -1 / 0) < 5e3 || (this.hintedAt.set(TD, aD), this.show({
+         aU - (null !== (EU = this.hintedAt.get(hU)) && void 0 !== EU ? EU : -1 / 0) < 5e3 || (this.hintedAt.set(hU, aU), this.show({
```

#### 1150. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16986` → after: `L17394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17394) · [Before (L16986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16986)

```diff
-     var UV = aD(44);
+     var yT = aU(43);
```

#### 1151. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17002` → after: `L17410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17410) · [Before (L17002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17002)

```diff
-           of null !== (cD = null === (kD = TD.charge) || void 0 === kD ? void 0 : kD.items) && void 0 !== cD ? cD : []) {
+           of null !== (EU = null === (XU = dU.charge) || void 0 === XU ? void 0 : XU.items) && void 0 !== EU ? EU : []) {
```

#### 1152. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17039-L17046` → after: `L17487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17487) · [Before (L17039-L17046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17039-L17046)

```diff
-         wD = DD => function(DD, ED, aD) {
-           const cD = {};
-           for (const mD of aD) {
-             let aD = ZV.get(mD);
-             void 0 === aD && (aD = DD.getItemStat(ED, mD, "displayName"), ZV.set(mD, aD)), cD[mD] = aD
-           }
-           return cD
-         }(jD, kD, DD),
+         TU = UU => wT(VU, XU, UU),
```

#### 1153. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17048` → after: `L17489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17489) · [Before (L17048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17048)

```diff
-         PD = new QS((() => mm.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
+         qU = new jK((() => xc.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
```

#### 1154. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17061` → after: `L17502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17502) · [Before (L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17061)

```diff
-           read: () => !1 !== UV.h.getItem(gV),
+           read: () => !1 !== yT.g.getItem(oT),
```

#### 1155. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17063` → after: `L17504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17504) · [Before (L17063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17063)

```diff
-             UV.h.setItem(gV, DD)
+             yT.g.setItem(oT, UU)
```

#### 1156. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17068-L17076` → after: `L17509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17509) · [Before (L17068-L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17068-L17076)

```diff
-         iD = new pC(oD, (DD => function(DD, ED) {
-           const aD = rv(ED.w, ED.h, ED.d),
-             cD = new Uint8Array(aD);
-           for (let mD = 0; mD < aD; mD++) {
-             const aD = bC(DD, ia(ED, ha(ED, mD)));
-             cD[mD] = null === aD ? 0 : tv(aD)
-           }
-           return cD
-         }(jD, DD)), WD),
+         iU = new bb(LU, (UU => LV(VU, UU)), rU),
```

#### 1157. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17082` → after: `L17515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17515) · [Before (L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17082)

```diff
-             baf2ToastText: [(0, zD.ad)({
+             baf2ToastText: [(0, yU.ld)({
```

#### 1158. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17089` → after: `L17522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17522) · [Before (L17089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17089)

```diff
-             }, zD.w.whiteUiText)],
+             }, yU.y.whiteUiText)],
```

#### 1159. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17106-L17117` → after: `L17539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17539) · [Before (L17106-L17117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17106-L17117)

```diff
-           line: (DD, ED) => DD === fD ? function(DD, ED, aD) {
-             var cD;
-             const mD = ZD(null === (cD = ED.at(aD)) || void 0 === cD ? void 0 : cD.item);
-             return null === mD ? {
-               key: `${gj}lookFarmEmpty`
-             } : {
-               key: DD.blockIdToBlockName(DD.getBlockId(aD[0], aD[1], aD[2])).endsWith("|Running") ? `${gj}lookFarmRunning` : `${gj}lookFarmWaiting`,
-               keys: {
-                 mob: gD(mD)
-               }
-             }
-           }(jD, qD, ED) : vE.line(DD, ED),
+           line: (UU, pU) => UU === kU ? xr(VU, ZU, pU) : pp.line(UU, pU),
```

#### 1160. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17143` → after: `L17565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17565) · [Before (L17143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17143)

```diff
-         }), "power" === (null === (aD = vD.get()) || void 0 === aD ? void 0 : aD.kind) && "power" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && VD.send("baf2PowerClose", null), "water" === (null === (cD = vD.get()) || void 0 === cD ? void 0 : cD.kind) && "water" !== (n … [truncated]
+         }), "power" === (null === (aU = HU.get()) || void 0 === aU ? void 0 : aU.kind) && "power" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send("baf2PowerClose", null), "water" === (null === (EU = HU.get()) || void 0 === EU ? void 0 : EU.kind) && "water" !== (n … [truncated]
```

#### 1161. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17178` → after: `L17600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17600) · [Before (L17178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17178)

```diff
-           NE.push((0, cm.S)((0, cD.createElement)(cD.Fragment, null, (0, cD.createElement)(dy, {
+           Tp.push((0, Zc.R)((0, EU.createElement)(EU.Fragment, null, (0, EU.createElement)(XK, {
```

#### 1162. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17208` → after: `L17630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17630) · [Before (L17208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17208)

```diff
-               close: cm.r,
+               close: Zc.p,
```

#### 1163. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17218` → after: `L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17640) · [Before (L17218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17218)

```diff
-                 (0, cm.n)(), Tm.f.openPage(Ea.p.SOCIAL)
+                 (0, Zc.n)(), Bc.d.openPage(Aa.t.SOCIAL)
```

#### 1164. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17232` → after: `L17654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17654) · [Before (L17232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17232)

```diff
-           })), NE.push((0, am.u)({
+           })), Tp.push((0, Ic.s)({
```

#### 1165. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17243-L17276` → after: `L17665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17665) · [Before (L17243-L17276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17243-L17276)

```diff
-               }), (0, cm.F)()
-             }
-           })), NE.push(function(DD, ED) {
-             let aD = null,
-               cD = () => {};
-             const mD = ED => {
-               var mD;
-               let {
-                 tutorial: kD,
-                 tutorialKnown: TD
-               } = ED;
-               (null === (mD = aD) || void 0 === mD ? void 0 : mD.tutorial) === kD && aD.tutorialKnown === TD || (aD = {
-                 tutorial: kD,
-                 tutorialKnown: TD
-               }, cD = (0, am.u)({
-                 id: "baf2Tutorial",
- ... (18 more removed lines; see GitHub link above)
+               }), (0, Zc.D)()
```

#### 1166. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17278` → after: `L17667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17667) · [Before (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17278)

```diff
-           }(ND, AD)), HE = !1, NE.push((0, nk.i)((() => {
+           })), Tp.push(jv(lU, WU)), lp = !1, Tp.push((0, iX.l)((() => {
```

#### 1167. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17280-L17302` → after: `L17669-L17671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17669-L17671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17669-L17671) · [Before (L17280-L17302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17280-L17302)

```diff
-           }))), NE.push(iV()), NE.push(im()), NE.push(function(DD) {
-             const ED = RV(DD),
-               aD = Wm.l.subscribe(Am, (DD => {
-                 JV.follow(DD, ED)
-               }));
-             return () => {
-               Wm.l.unsubscribe(aD), JV.clear()
-             }
-           }(jD)), NE.push(function() {
-             const DD = document.documentElement,
-               ED = (0, VS.b)(".InvenBodyRight", [], (() => {
-                 const ED = document.querySelector(".InvenBodyRight");
-                 ED && DD.style.setProperty("--baf2-backpack-width", `${ED.offsetWidth}px`)
-               }));
-             return () => {
-               ED(), DD.style.removeProperty("--baf2-backpack-width")
- ... (7 more removed lines; see GitHub link above)
+           }))), Tp.push(((0, oc.v)(Dd(Object.keys(FU), cd)), () => {
+             (0, oc.v)([])
+           })), Tp.push(rX()), Tp.push(ST(VU)), Tp.push(GT()), Tp.push(IT()), Tp.push((() => {
```

#### 1168. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17309` → after: `L17678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17678) · [Before (L17309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17309)

```diff
-           (0, wm.x)([]), Lm = null, om = new Set, oV = null, (0, wm.t)(new Map), ZV.clear();
+           (0, oc.s)([]), bX = null, VX = new Set, YT = null, (0, oc.q)(new Map), mT.clear();
```

#### 1169. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17329-L17344` → after: `L17698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17698) · [Before (L17329-L17344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17329-L17344)

```diff
-           nE.onAfterRender(jD, kD, null !== (aD = null === nD || void 0 === nD ? void 0 : nD.rR) && void 0 !== aD ? aD : 0, null !== (cD = null === nD || void 0 === nD ? void 0 : nD.position) && void 0 !== cD ? cD : null), jE.onAfterRender(jD, ED), HD.onMining(function(DD, ED) {
-             var aD, cD;
-             const mD = DD.getMiningBlock();
-             if (!mD) return null;
-             const kD = (0, tD.i)(DD.getBlockId(mD[0], mD[1], mD[2])),
-               TD = null !== (aD = null === (cD = DD.gJ(ED)) || void 0 === cD ? void 0 : cD.name) && void 0 !== aD ? aD : null,
-               vD = DD.getItemStat(ED, kD.split("|")[0], "harvestLevel");
-             return {
-               block: kD,
-               x: mD[0],
-               y: mD[1],
-               z: mD[2],
-               held: TD,
-               level: vD
-             }
-           }(jD, kD), jD.isMining(), performance.now()), "dropMap" === (null === (mD = vD.get()) || void 0 === mD ? void 0 : mD.kind) && Pc(TD[1]) && tE()
+           ap.onAfterRender(VU, XU, null !== (aU = null === sU || void 0 === sU ? void 0 : sU.fN) && void 0 !== aU ? aU : 0, null !== (EU = null === sU || void 0 === sU ? void 0 : sU.position) && void 0 !== EU ? EU : null), Dp.onAfterRender(VU, pU), IU.onMining(OT(VU, XU), VU.isMi … [truncated]
```

#### 1170. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17347-L17354` → after: `L17701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17701) · [Before (L17347-L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17347-L17354)

```diff
-           DD === kD && function(DD, ED, aD, cD, mD, kD, TD) {
-             const vD = WV(kD, TD, DD.isPlayerCrouching(ED));
-             if (null === vD) return;
-             if (DD.Uy(aD, cD, mD, vD), !DD.getClientOption(ED, "canPickUpItems")) return;
-             const nD = gE[vD.split("|")[0]];
-             var sD, ID, uD;
-             void 0 !== nD && (sD = DD.getInventoryItems(), ID = nD, uD = EC.f.maxItemStackSize, DD.getInventoryFreeSlotCount(ED) > 0 || sD.some((DD => null !== DD && DD.name === ID && null !== DD.amount && DD.amount < uD))) && DD.playSound(ED, (0, fV.h)("pickUp"), .5, 1)
-           }(jD, DD, ED, aD, cD, mD, TD)
+           UU === XU && eT(VU, UU, pU, aU, EU, cU, dU)
```

#### 1171. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17359-L17363` → after: `L17706-L17707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17706-L17707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17706-L17707) · [Before (L17359-L17363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17359-L17363)

```diff
-           const nD = null !== (TD = null === (vD = jD.gJ(kD)) || void 0 === vD ? void 0 : vD.name) && void 0 !== TD ? TD : null,
-             sD = function(DD, ED) {
-               const aD = DD.split("|")[0];
-               return MD(aD) && ED !== hc && "Sky Pack" !== ED ? aD : null
-             }(mD, nD);
+           const sU = null !== (dU = null === (HU = VU.rY(XU)) || void 0 === HU ? void 0 : HU.name) && void 0 !== dU ? dU : null,
+             hU = AT(cU, sU);
```

#### 1172. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17367-L17370` → after: `L17711-L17712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17711-L17712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17711-L17712) · [Before (L17367-L17370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17367-L17370)

```diff
-             uD = function(DD, ED, aD) {
-               return !Kc(ED) || aD ? null : oc(DD)
-             }(mD, nD, jD.isPlayerCrouching(kD));
-           null !== uD && ID && jD.Uy(ED, aD, cD, uD)
+             vU = KT(cU, sU, VU.isPlayerCrouching(XU));
+           null !== vU && DU && VU.jA(pU, aU, EU, vU)
```

#### 1173. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17373-L17375` → after: `L17715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17715) · [Before (L17373-L17375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17373-L17375)

```diff
-           if (function(DD, ED, aD, cD, mD) {
-               "Workbench" === cD.split("|")[0] && DD.getClientOption(aD, "canCraft") && (JV.open("Workbench", mD.get(), RV(DD)), ED.send("baf2WorkbenchOpened", null))
-             }(jD, VD, kD, mD, AD), zV(jD, kD, mD)) return "preventAction";
+           if (uT(VU, bU, XU, cU, WU), iT(VU, XU, cU)) return "preventAction";
```

#### 1174. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17385-L17386` → after: `L17725-L17726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17725-L17726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17725-L17726) · [Before (L17385-L17386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17385-L17386)

```diff
-               power: null !== (aD = DD.baf2MachinePower) && void 0 !== aD ? aD : null,
-               opLeftMs: null !== (cD = DD.baf2MachineOpLeftMs) && void 0 !== cD ? cD : null,
+               power: null !== (aU = UU.baf2MachinePower) && void 0 !== aU ? aU : null,
+               opLeftMs: null !== (EU = UU.baf2MachineOpLeftMs) && void 0 !== EU ? EU : null,
```

#### 1175. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17391-L17392` → after: `L17731-L17732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17731-L17732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17731-L17732) · [Before (L17391-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17391-L17392)

```diff
-               powerCap: null !== (mD = DD.baf2MachinePowerCap) && void 0 !== mD ? mD : null,
-               powerRates: null !== (sD = DD.baf2MachinePowerRates) && void 0 !== sD ? sD : null,
+               powerCap: null !== (cU = UU.baf2MachinePowerCap) && void 0 !== cU ? cU : null,
+               powerRates: null !== (hU = UU.baf2MachinePowerRates) && void 0 !== hU ? hU : null,
```

#### 1176. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17394` → after: `L17734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17734) · [Before (L17394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17394)

```diff
-               couplerLevel: null !== (ID = DD.baf2MachineCoupler) && void 0 !== ID ? ID : 1,
+               couplerLevel: null !== (DU = UU.baf2MachineCoupler) && void 0 !== DU ? DU : 1,
```

#### 1177. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17397-L17401` → after: `L17737-L17741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17737-L17741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17737-L17741) · [Before (L17397-L17401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17397-L17401)

```diff
-               tier: null !== (uD = DD.baf2MachineTier) && void 0 !== uD ? uD : null,
-               input: null !== (yD = DD.baf2MachineInput) && void 0 !== yD ? yD : null,
-               inertCoupler: null !== (CD = DD.baf2MachineInertCoupler) && void 0 !== CD ? CD : null,
-               inputShort: null !== (eD = DD.baf2MachineInputShort) && void 0 !== eD ? eD : null,
-               field: null !== (bD = DD.baf2MachineField) && void 0 !== bD ? bD : null,
+               tier: null !== (vU = UU.baf2MachineTier) && void 0 !== vU ? vU : null,
+               input: null !== (AU = UU.baf2MachineInput) && void 0 !== AU ? AU : null,
+               inertCoupler: null !== (MU = UU.baf2MachineInertCoupler) && void 0 !== MU ? MU : null,
+               inputShort: null !== (CU = UU.baf2MachineInputShort) && void 0 !== CU ? CU : null,
+               field: null !== (rU = UU.baf2MachineField) && void 0 !== rU ? rU : null,
```

#### 1178. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17410-L17415` → after: `L17750-L17755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17750-L17755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17750-L17755) · [Before (L17410-L17415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17410-L17415)

```diff
-               fuelLeftMs: null !== (WD = DD.baf2MachineFuelLeftMs) && void 0 !== WD ? WD : null,
-               burning: null !== (MD = DD.baf2MachineBurning) && void 0 !== MD ? MD : null,
-               fuelKeep: null !== (ND = DD.baf2MachineFuelKeep) && void 0 !== ND ? ND : null,
-               water: null !== (tD = DD.baf2MachineWater) && void 0 !== tD ? tD : null,
-               farm: null !== (KD = DD.baf2MachineFarm) && void 0 !== KD ? KD : null,
-               cryo: null !== (HD = DD.baf2MachineCryo) && void 0 !== HD ? HD : null
+               fuelLeftMs: null !== (fU = UU.baf2MachineFuelLeftMs) && void 0 !== fU ? fU : null,
+               burning: null !== (lU = UU.baf2MachineBurning) && void 0 !== lU ? lU : null,
+               fuelKeep: null !== (FU = UU.baf2MachineFuelKeep) && void 0 !== FU ? FU : null,
+               water: null !== (PU = UU.baf2MachineWater) && void 0 !== PU ? PU : null,
+               farm: null !== (IU = UU.baf2MachineFarm) && void 0 !== IU ? IU : null,
+               cryo: null !== (xU = UU.baf2MachineCryo) && void 0 !== xU ? xU : null
```

#### 1179. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17424-L17425` → after: `L17764-L17765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17764-L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17764-L17765) · [Before (L17424-L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17424-L17425)

```diff
-             }), (0, cm.F)())
-           } else if (DD === kE.z) {
+             }), (0, Zc.D)())
+           } else if (UU === Ap.C) {
```

#### 1180. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17429` → after: `L17769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17769) · [Before (L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17429)

```diff
-             }), (0, cm.F)())
+             }), (0, Zc.D)())
```

#### 1181. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17433` → after: `L17773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17773) · [Before (L17433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17433)

```diff
-             oD.iy(DD);
+             LU.NA(UU);
```

#### 1182. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17436` → after: `L17776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17776) · [Before (L17436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17436)

```diff
-               return `${ED},${aD},${cD}`
+               return `${pU},${aU},${EU}`
```

#### 1183. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17446` → after: `L17786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17786) · [Before (L17446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17446)

```diff
-             }), (0, cm.F)())
+             }), (0, Zc.D)())
```

#### 1184. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17451-L17454` → after: `L17791-L17794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17791-L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17791-L17794) · [Before (L17451-L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17451-L17454)

```diff
-             }), (0, cm.F)())
-           } else if ("baf2RxAlarm" === DD) UD.iy(ED);
-           else if ("baf2Bomb" === DD) OD.iy(ED, jD.getPositionView(kD));
-           else if ("baf2Fallout" === DD) DE.iy(ED);
+             }), (0, Zc.D)())
+           } else if ("baf2RxAlarm" === UU) tU.NA(pU);
+           else if ("baf2Bomb" === UU) oU.NA(pU, VU.getPositionView(XU));
+           else if ("baf2Fallout" === UU) mU.NA(pU);
```

#### 1185. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17459` → after: `L17799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17799) · [Before (L17459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17459)

```diff
-             if (aE.onStatus(DD), DD.baf2ColOpen) aE.onOpen(null !== (LD = null === (xD = jD.gJ(kD)) || void 0 === xD ? void 0 : xD.name) && void 0 !== LD ? LD : null), GE({
+             if (wU.onStatus(UU), UU.baf2ColOpen) wU.onOpen(null !== (SU = null === (QU = VU.rY(XU)) || void 0 === QU ? void 0 : QU.name) && void 0 !== SU ? SU : null), fp({
```

#### 1186. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17461` → after: `L17801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17801) · [Before (L17461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17461)

```diff
-             }), (0, cm.F)()
+             }), (0, Zc.D)()
```

#### 1187. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17467` → after: `L17807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17807) · [Before (L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17467)

```diff
-             }), (0, cm.F)());
+             }), (0, Zc.D)());
```

#### 1188. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17472-L17474` → after: `L17812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17812) · [Before (L17472-L17474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17472-L17474)

```diff
-             if (nD(!0 === DD.baf2CoreNuclear), function(DD, ED) {
-                 return "core" === (null === DD || void 0 === DD ? void 0 : DD.kind) && ED.baf2CoreTier > DD.core.message.baf2CoreTier
-               }(vD.get(), DD)) return void(0, cm.n)();
+             if (sU(!0 === UU.baf2CoreNuclear), yM(HU.get(), UU)) return void(0, Zc.n)();
```

#### 1189. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17479` → after: `L17817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17817) · [Before (L17479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17479)

```diff
-             }), DD.baf2CoreRefresh || (0, cm.F)()
+             }), UU.baf2CoreRefresh || (0, Zc.D)()
```

#### 1190. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17485` → after: `L17823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17823) · [Before (L17485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17485)

```diff
-             jD.Uy(DD[0], DD[1], DD[2], aD)
+             VU.jA(UU[0], UU[1], UU[2], aU)
```

#### 1191. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17492-L17524` → after: `L17830-L17831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17830-L17831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17830-L17831) · [Before (L17492-L17524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17492-L17524)

```diff
-             nD(!0 === DD.baf2QuestNuclear), AD.set(DD, function(DD, ED) {
-               var aD, cD, mD, kD, TD;
-               const vD = [];
-               for (const [, , ID, , , , , , uD, yD] of DD.baf2QuestSteps) null !== ID && vD.push(ID), vD.push(...null !== uD && void 0 !== uD ? uD : [], ...null !== yD && void 0 !== yD ? yD : []);
-               DD.baf2QuestReward && vD.push(DD.baf2QuestReward);
-               const nD = null === (aD = DD.baf2QuestSide) || void 0 === aD ? void 0 : aD[2][2];
-               nD && vD.push(nD), vD.push(...null !== (cD = null === (mD = DD.baf2QuestSide) || void 0 === mD ? void 0 : mD[2][8]) && void 0 !== cD ? cD : [], ...null !== (kD = null === (TD = DD.baf2QuestSide) || void 0 === TD ? void 0 : TD[2][9]) && void 0 !== kD ? kD : []);
-               for (const [ID] of null !== (sD = DD.baf2QuestAlso) && void 0 !== sD ? sD : []) {
-                 var sD;
-                 vD.push(ID)
-               }
-               return ED(vD)
-             }(DD, wD)), xV(DD.baf2QuestTier)
-           } else if ("baf2Route" === DD) ! function(DD, ED) {
-             let {
-               baf2RouteCells: aD,
- ... (17 more removed lines; see GitHub link above)
+             sU(!0 === UU.baf2QuestNuclear), WU.set(UU, gT(UU, TU)), LT(UU.baf2QuestTier)
+           } else if ("baf2Route" === UU) TT(VU, pU);
```

#### 1192. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17527-L17529` → after: `L17834-L17836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17834-L17836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17834-L17836) · [Before (L17527-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17527-L17529)

```diff
-           else if (DD === ka.p) FD.onMoves(ED);
-           else if (DD === ka.j) FD.onLines(ED);
-           else if ("baf2Labels" === DD) qD.iy(ED);
+           else if (UU === Va.k) KU.onMoves(pU);
+           else if (UU === Va.g) KU.onLines(pU);
+           else if ("baf2Labels" === UU) ZU.NA(pU);
```

#### 1193. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17533` → after: `L17840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17840) · [Before (L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17533)

```diff
-           }), (0, cm.F)();
+           }), (0, Zc.D)();
```

#### 1194. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17540` → after: `L17847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17847) · [Before (L17540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17540)

```diff
-               const ED = Tm.f.stack(),
+               const pU = Bc.d.stack(),
```

#### 1195. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17545-L17547` → after: `L17852-L17854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17852-L17854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17852-L17854) · [Before (L17545-L17547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17545-L17547)

```diff
-                   panel: null !== (gD = null === (ZD = vD.get()) || void 0 === ZD ? void 0 : ZD.kind) && void 0 !== gD ? gD : null,
-                   inGameMenu: (0, nm.u)(ED),
-                   everythingMenu: (0, nm.g)(ED, Ea.p.SHOP) ? "shop" : (0, nm.d)(ED) ? "other" : null,
+                   panel: null !== (OU = null === (Up = HU.get()) || void 0 === Up ? void 0 : Up.kind) && void 0 !== OU ? OU : null,
+                   inGameMenu: (0, uc.y)(pU),
+                   everythingMenu: (0, uc.m)(pU, Aa.t.SHOP) ? "shop" : (0, uc.h)(pU) ? "other" : null,
```

#### 1196. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17549` → after: `L17856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17856) · [Before (L17549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17549)

```diff
-                 }).everythingMenu && (!!IE.focusInvite || "islands" === IE.panel && "clientGame" === IE.inGameMenu || !(IE.nowMs - IE.reaskedAtMs < Mm.b) && (IE.nowMs - IE.askedAtMs < Mm.b ? "core" === IE.panel && "clientGame" === IE.inGameMenu && null === IE.everythingMenu : "sh … [truncated]
+                 }).everythingMenu && (!!Cp.focusInvite || "islands" === Cp.panel && "clientGame" === Cp.inGameMenu || !(Cp.nowMs - Cp.reaskedAtMs < gc.c) && (Cp.nowMs - Cp.askedAtMs < gc.c ? "core" === Cp.panel && "clientGame" === Cp.inGameMenu && null === Cp.everythingMenu : "sh … [truncated]
```

#### 1197. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17552` → after: `L17859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17859) · [Before (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17552)

```diff
-             const aD = (TE = DD.baf2IslandsOpen, vE = "islands" === (null === (pD = vD.get()) || void 0 === pD ? void 0 : pD.kind), nE = ME, sE = Date.now(), TE && !vE && sE - nE < Mm.b);
+             const aU = (cp = UU.baf2IslandsOpen, Dp = "islands" === (null === (gU = HU.get()) || void 0 === gU ? void 0 : gU.kind), np = bp, Mp = Date.now(), cp && !Dp && Mp - np < gc.c);
```

#### 1198. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17561` → after: `L17868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17868) · [Before (L17561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17561)

```diff
-               })), DD.baf2IslandsOpen) "clientGame" !== (null === (dD = Tm.f.topDialog()) || void 0 === dD ? void 0 : dD.menu) && (0, km.k)(), (0, cm.F)()
+               })), UU.baf2IslandsOpen) "clientGame" !== (null === (pp = Bc.d.topDialog()) || void 0 === pp ? void 0 : pp.menu) && (0, zc.l)(), (0, Zc.D)()
```

#### 1199. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17569` → after: `L17876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17876) · [Before (L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17569)

```diff
-             }), (0, cm.F)()) : "transfer" === (null === (cE = vD.get()) || void 0 === cE ? void 0 : cE.kind) && (0, cm.n)()
+             }), (0, Zc.D)()) : "transfer" === (null === (ap = HU.get()) || void 0 === ap ? void 0 : ap.kind) && (0, Zc.n)()
```

#### 1200. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17572-L17573` → after: `L17879-L17880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17879-L17880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17879-L17880) · [Before (L17572-L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17572-L17573)

```diff
-             GD.dropHeld(), null !== vD.get() && tE(), "inventory" === (null === (mE = Tm.f.topDialog()) || void 0 === mE ? void 0 : mE.menu) && (0, km.k)()
-           } else "baf2Arc" === DD ? yE.iy(jD, ED) : "baf2Blade" === DD ? SE.onBlade(jD, ED) : "baf2JetFlame" === DD ? CE.iy(jD, ED) : "baf2GearPower" === DD && FE.iy(ED);
+             RU.dropHeld(), null !== HU.get() && Wp(), "inventory" === (null === (Ep = Bc.d.topDialog()) || void 0 === Ep ? void 0 : Ep.menu) && (0, zc.l)()
+           } else "baf2Arc" === UU ? Xp.NA(VU, pU) : "baf2Blade" === UU ? dp.onBlade(VU, pU) : "baf2JetFlame" === UU ? sp.NA(VU, pU) : "baf2GearPower" === UU && hp.NA(pU);
```

#### 1201. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17580` → after: `L17887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17887) · [Before (L17580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17580)

```diff
-   66380: (DD, ED, aD) => {
+   66800: (UU, pU, aU) => {
```

#### 1202. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17582-L17583` → after: `L17889-L17890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17889-L17890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17889-L17890) · [Before (L17582-L17583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17582-L17583)

```diff
-       e: () => TD,
-       g: () => vD
+       d: () => dU,
+       h: () => HU
```

#### 1203. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17585-L17587` → after: `L17892-L17894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17892-L17894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17892-L17894) · [Before (L17585-L17587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17585-L17587)

```diff
-     var cD = aD(148),
-       mD = aD(40103),
-       kD = aD(6974);
+     var EU = aU(153),
+       cU = aU(40373),
+       XU = aU(7096);
```

#### 1204. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17590-L17591` → after: `L17897-L17898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17897-L17898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17897-L17898) · [Before (L17590-L17591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17590-L17591)

```diff
-       const ED = (0, kD.d)(DD);
-       return (0, cD.Jb)(DD, void 0 === ED ? void 0 : (0, mD.displayNameOf)(ED))
+       const pU = (0, XU.e)(UU);
+       return (0, EU.Nb)(UU, void 0 === pU ? void 0 : (0, cU.displayNameOf)(pU))
```

#### 1205. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17598` → after: `L17905-L17910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17905-L17910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17905-L17910) · [Before (L17598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17598)

```diff
-   66421: (DD, ED, aD) => {
+   66826: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => cU
+     });
+     var EU = aU(4855);
+ 
```

#### 1206. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17613-L17622` → after: `L17925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17925) · [Before (L17613-L17622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17613-L17622)

```diff
-           ED.some((DD => "attributes" === DD.type)) && aD(), ED.some((ED => function(DD, ED, aD) {
-             if ("childList" !== DD.type) return !1;
-             for (const cD of DD.addedNodes)
-               if (cD instanceof Element && (cD.matches(ED) || cD.querySelector(ED))) return !0;
-             for (const cD of DD.removedNodes)
-               if (cD instanceof Element)
-                 for (const DD of aD)
-                   if (cD.contains(DD)) return !0;
-             return !1
-           }(ED, DD, cD))) && kD()
+           pU.some((UU => "attributes" === UU.type)) && aU(), pU.some((pU => XU(pU, UU, cU))) && HU()
```

#### 1207. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17629-L17630` → after: `L17932-L17934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17932-L17934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17932-L17934) · [Before (L17629-L17630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17629-L17630)

```diff
-       return window.addEventListener("resize", aD), kD(), aD(), () => {
-         mD.disconnect(), TD.disconnect(), window.removeEventListener("resize", aD)
+       const hU = (0, EU.k)(aU);
+       return HU(), aU(), () => {
+         dU.disconnect(), sU.disconnect(), hU()
```

#### 1208. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17633-L17635` → after: `L17937-L17947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17937-L17947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17937-L17947) · [Before (L17633-L17635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17633-L17635)

```diff
-     aD.d(ED, {
-       b: () => cD
-     })
+ 
+     function XU(UU, pU, aU) {
+       if ("childList" !== UU.type) return !1;
+       for (const EU of UU.addedNodes)
+         if (EU instanceof Element && (EU.matches(pU) || EU.querySelector(pU))) return !0;
+       for (const EU of UU.removedNodes)
+         if (EU instanceof Element)
+           for (const UU of aU)
+             if (EU.contains(UU)) return !0;
+       return !1
+     }
```

#### 1209. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17637` → after: `L17949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17949) · [Before (L17637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17637)

```diff
-   66386: (DD, ED, aD) => {
+   66804: (UU, pU, aU) => {
```

#### 1210. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17641` → after: `L17952-L17953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17952-L17953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17952-L17953) · [Before (L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17641)

```diff
-       i: () => TD
+       i: () => HU,
+       l: () => dU
```

#### 1211. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17643` → after: `L17955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17955) · [Before (L17643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17643)

```diff
-     var cD = aD(1187);
+     var EU = aU(1207);
```

#### 1212. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17647` → after: `L17959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17959) · [Before (L17647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17647)

```diff
-       return (0, cD.c)(mD)
+       return (0, EU.e)(cU)
```

#### 1213. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17651` → after: `L17963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17963) · [Before (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17651)

```diff
-       return (0, cD.g)(mD, DD)
+       return (0, EU.i)(cU, UU)
```

#### 1214. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17655` → after: `L17967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17967) · [Before (L17655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17655)

```diff
-       return (0, cD.e)(mD)
+       return (0, EU.h)(cU)
```

#### 1215. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17658` → after: `L17970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17970) · [Before (L17658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17658)

```diff
-   66428: (DD, ED, aD) => {
+   66832: (UU, pU, aU) => {
```

#### 1216. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17660` → after: `L17972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17972) · [Before (L17660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17660)

```diff
-       e: () => CD
+       d: () => MU
```

#### 1217. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17662-L17663` → after: `L17974-L17975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17974-L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17974-L17975) · [Before (L17662-L17663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17662-L17663)

```diff
-     var cD = aD(879),
-       mD = aD(55086);
+     var EU = aU(951),
+       cU = aU(55253);
```

#### 1218. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17677-L17678` → after: `L17989-L17990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17989-L17990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17989-L17990) · [Before (L17677-L17678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17677-L17678)

```diff
-         Rn: .5,
-         aaD: !1
+         Fh: .5,
+         qpU: !1
```

#### 1219. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17691-L17692` → after: `L18003-L18004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18003-L18004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18003-L18004) · [Before (L17691-L17692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17691-L17692)

```diff
-         Rn: .5,
-         aaD: !1
+         Fh: .5,
+         qpU: !1
```

#### 1220. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17696-L17697` → after: `L18008-L18009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18008-L18009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18008-L18009) · [Before (L17696-L17697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17696-L17697)

```diff
-           width: cD.f.lC,
-           height: cD.f.hC
+           width: EU.f.eM,
+           height: EU.f.QM
```

#### 1221. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17700-L17701` → after: `L18012-L18013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18012-L18013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18012-L18013) · [Before (L17700-L17701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17700-L17701)

```diff
-           width: cD.f.lC + .4,
-           height: cD.f.hC + .6
+           width: EU.f.eM + .4,
+           height: EU.f.QM + .6
```

#### 1222. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17703-L17706` → after: `L18015-L18018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18015-L18018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18015-L18018) · [Before (L17703-L17706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17703-L17706)

```diff
-         eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
-         rideHeight: cD.f.hC - .3,
-         Rn: .5,
-         aaD: !1
+         eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
+         rideHeight: EU.f.QM - .3,
+         Fh: .5,
+         qpU: !1
```

#### 1223. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17719-L17720` → after: `L18031-L18032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18031-L18032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18031-L18032) · [Before (L17719-L17720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17719-L17720)

```diff
-         Rn: .5,
-         aaD: !1
+         Fh: .5,
+         qpU: !1
```

#### 1224. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17733-L17734` → after: `L18045-L18046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18045-L18046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18045-L18046) · [Before (L17733-L17734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17733-L17734)

```diff
-         Rn: .5,
-         aaD: !1
+         Fh: .5,
+         qpU: !1
```

#### 1225. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17747-L17748` → after: `L18059-L18060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18059-L18060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18059-L18060) · [Before (L17747-L17748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17747-L17748)

```diff
-         Rn: .5,
-         aaD: !1
+         Fh: .5,
+         qpU: !1
```

#### 1226. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17761-L17762` → after: `L18073-L18074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18073-L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18073-L18074) · [Before (L17761-L17762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17761-L17762)

```diff
-         Rn: .5,
-         aaD: !1
+         Fh: .5,
+         qpU: !1
```

#### 1227. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17768-L17769` → after: `L18080-L18081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18080-L18081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18080-L18081) · [Before (L17768-L17769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17768-L17769)

```diff
-             width: cD.f.lC,
-             height: cD.f.hC
+             width: EU.f.eM,
+             height: EU.f.QM
```

#### 1228. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17772-L17773` → after: `L18084-L18085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18084-L18085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18084-L18085) · [Before (L17772-L17773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17772-L17773)

```diff
-             width: cD.f.lC + .4,
-             height: cD.f.hC + .6
+             width: EU.f.eM + .4,
+             height: EU.f.QM + .6
```

#### 1229. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17775-L17778` → after: `L18087-L18090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18087-L18090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18087-L18090) · [Before (L17775-L17778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17775-L17778)

```diff
-           eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
-           rideHeight: cD.f.hC - .1,
-           Rn: mD.d.Rn,
-           aaD: !0
+           eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
+           rideHeight: EU.f.QM - .1,
+           Fh: cU.e.Fh,
+           qpU: !0
```

#### 1230. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17794-L17795` → after: `L18106-L18107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18106-L18107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18106-L18107) · [Before (L17794-L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17794-L17795)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1231. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17808-L17809` → after: `L18120-L18121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18120-L18121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18120-L18121) · [Before (L17808-L17809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17808-L17809)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1232. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17822-L17823` → after: `L18134-L18135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18134-L18135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18134-L18135) · [Before (L17822-L17823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17822-L17823)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1233. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17836-L17837` → after: `L18148-L18149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18148-L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18148-L18149) · [Before (L17836-L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17836-L17837)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1234. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17851-L17852` → after: `L18163-L18164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18163-L18164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18163-L18164) · [Before (L17851-L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17851-L17852)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1235. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17865-L17866` → after: `L18177-L18178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18177-L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18177-L18178) · [Before (L17865-L17866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17865-L17866)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1236. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17882-L17883` → after: `L18194-L18195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18194-L18195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18194-L18195) · [Before (L17882-L17883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17882-L17883)

```diff
-             width: cD.f.lC,
-             height: cD.f.hC
+             width: EU.f.eM,
+             height: EU.f.QM
```

#### 1237. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17886` → after: `L18198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18198) · [Before (L17886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17886)

```diff
-             width: cD.f.lC + .4,
+             width: EU.f.eM + .4,
```

#### 1238. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17891-L17892` → after: `L18203-L18204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18203-L18204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18203-L18204) · [Before (L17891-L17892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17891-L17892)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1239. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17907-L17908` → after: `L18219-L18220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18219-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18219-L18220) · [Before (L17907-L17908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17907-L17908)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1240. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17922-L17923` → after: `L18234-L18235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18234-L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18234-L18235) · [Before (L17922-L17923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17922-L17923)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1241. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17937-L17938` → after: `L18249-L18250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18249-L18250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18249-L18250) · [Before (L17937-L17938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17937-L17938)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1242. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17958-L17959` → after: `L18270-L18271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18270-L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18270-L18271) · [Before (L17958-L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17958-L17959)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1243. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17973-L17974` → after: `L18285-L18286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18285-L18286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18285-L18286) · [Before (L17973-L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17973-L17974)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1244. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17987-L17988` → after: `L18299-L18300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18299-L18300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18299-L18300) · [Before (L17987-L17988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17987-L17988)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1245. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17992-L17993` → after: `L18304-L18305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18304-L18305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18304-L18305) · [Before (L17992-L17993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17992-L17993)

```diff
-             width: cD.f.lC,
-             height: cD.f.hC
+             width: EU.f.eM,
+             height: EU.f.QM
```

#### 1246. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17996-L17997` → after: `L18308-L18309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18308-L18309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18308-L18309) · [Before (L17996-L17997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17996-L17997)

```diff
-             width: cD.f.lC + .4,
-             height: cD.f.hC + .6
+             width: EU.f.eM + .4,
+             height: EU.f.QM + .6
```

#### 1247. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17999-L18002` → after: `L18311-L18314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18311-L18314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18311-L18314) · [Before (L17999-L18002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17999-L18002)

```diff
-           eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
-           rideHeight: cD.f.hC - .1,
-           Rn: .5,
-           aaD: !1
+           eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
+           rideHeight: EU.f.QM - .1,
+           Fh: .5,
+           qpU: !1
```

#### 1248. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18015-L18016` → after: `L18327-L18328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18327-L18328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18327-L18328) · [Before (L18015-L18016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18015-L18016)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1249. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18020-L18021` → after: `L18332-L18333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18332-L18333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18332-L18333) · [Before (L18020-L18021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18020-L18021)

```diff
-             width: cD.f.lC,
-             height: cD.f.hC
+             width: EU.f.eM,
+             height: EU.f.QM
```

#### 1250. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18024-L18025` → after: `L18336-L18337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18336-L18337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18336-L18337) · [Before (L18024-L18025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18024-L18025)

```diff
-             width: cD.f.lC + .4,
-             height: cD.f.hC + .6
+             width: EU.f.eM + .4,
+             height: EU.f.QM + .6
```

#### 1251. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18027-L18030` → after: `L18339-L18342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18339-L18342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18339-L18342) · [Before (L18027-L18030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18027-L18030)

```diff
-           eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
-           rideHeight: cD.f.hC - .1,
-           Rn: .5,
-           aaD: !1
+           eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
+           rideHeight: EU.f.QM - .1,
+           Fh: .5,
+           qpU: !1
```

#### 1252. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18043-L18044` → after: `L18355-L18356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18355-L18356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18355-L18356) · [Before (L18043-L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18043-L18044)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1253. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18057-L18058` → after: `L18369-L18370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18369-L18370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18369-L18370) · [Before (L18057-L18058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18057-L18058)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1254. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18071-L18072` → after: `L18383-L18384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18383-L18384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18383-L18384) · [Before (L18071-L18072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18071-L18072)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1255. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18085-L18086` → after: `L18397-L18398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18397-L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18397-L18398) · [Before (L18085-L18086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18085-L18086)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1256. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18099-L18100` → after: `L18411-L18412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18411-L18412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18411-L18412) · [Before (L18099-L18100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18099-L18100)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1257. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18113-L18114` → after: `L18425-L18426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18425-L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18425-L18426) · [Before (L18113-L18114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18113-L18114)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1258. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18127-L18128` → after: `L18439-L18440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18439-L18440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18439-L18440) · [Before (L18127-L18128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18127-L18128)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1259. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18141-L18142` → after: `L18453-L18454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18453-L18454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18453-L18454) · [Before (L18141-L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18141-L18142)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1260. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18164-L18165` → after: `L18476-L18477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18476-L18477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18476-L18477) · [Before (L18164-L18165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18164-L18165)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1261. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18178-L18179` → after: `L18490-L18491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18490-L18491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18490-L18491) · [Before (L18178-L18179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18178-L18179)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1262. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18192-L18193` → after: `L18504-L18505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18504-L18505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18504-L18505) · [Before (L18192-L18193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18192-L18193)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1263. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18206-L18207` → after: `L18518-L18519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18518-L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18518-L18519) · [Before (L18206-L18207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18206-L18207)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1264. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18220-L18221` → after: `L18532-L18533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18532-L18533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18532-L18533) · [Before (L18220-L18221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18220-L18221)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1265. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18235-L18236` → after: `L18547-L18548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18547-L18548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18547-L18548) · [Before (L18235-L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18235-L18236)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1266. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18258-L18259` → after: `L18570-L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18570-L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18570-L18571) · [Before (L18258-L18259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18258-L18259)

```diff
-           Rn: .5,
-           aaD: !1
+           Fh: .5,
+           qpU: !1
```

#### 1267. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18267` → after: `L18579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18579) · [Before (L18267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18267)

```diff
-   10649: (DD, ED, aD) => {
+   10776: (UU, pU, aU) => {
```

#### 1268. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18269` → after: `L18581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18581) · [Before (L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18269)

```diff
-       b: () => cD
+       d: () => EU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (224 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4)

```diff
-   66416: (DD, ED, aD) => {
+   66818: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6)

```diff
-       b: () => TD
+       e: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8)

```diff
-     var cD = aD(46154);
+     var EU = aU(46353);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17)

```diff
-         const ED = null !== (DD = this.free.pop()) && void 0 !== DD ? DD : this.count++;
+         const pU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L28-L29)

```diff
-         } = this, vD = DD * cD.d;
-         kD[vD] = ED - TD[0], kD[vD + 1] = aD - TD[1], kD[vD + 2] = mD - TD[2], kD[vD + cD.e] = 0, this.pool.markDirty(DD)
+         } = this, HU = UU * EU.b;
+         XU[HU] = pU - dU[0], XU[HU + 1] = aU - dU[1], XU[HU + 2] = cU - dU[2], XU[HU + EU.c] = 0, this.pool.markDirty(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L32)

```diff
-         this.pool.records[DD * cD.d + cD.e] = 1, this.pool.markDirty(DD)
+         this.pool.records[UU * EU.b + EU.c] = 1, this.pool.markDirty(UU)
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74)

```diff
-   66441: (DD, ED, aD) => {
+   66840: (UU, pU, aU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L84` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L88) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L84)

```diff
-         kD = null !== (aD = mD.stripStart) && void 0 !== aD ? aD : 0;
+         XU = null !== (aU = cU.stripStart) && void 0 !== aU ? aU : 0;
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L131-L134` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L158-L161) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L131-L134)

```diff
-     var yD = aD(70),
-       SD = aD(4997),
-       CD = aD(66211),
-       FD = aD(10653);
+     var MU = aU(76),
+       KU = aU(5128),
+       VU = aU(66573),
+       bU = aU(10782);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L260` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L287) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L260)

```diff
-           const aD = null !== (ED = this.api.getDrawnHeading(this.playerId)) && void 0 !== ED ? ED : 0,
+           const aU = null !== (pU = this.api.getDrawnHeading(this.playerId)) && void 0 !== pU ? pU : 0,
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L391` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L418) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L391)

```diff
-         for (const [cD, mD, kD] of null !== (ED = DD.add) && void 0 !== ED ? ED : []) {
+         for (const [EU, cU, XU] of null !== (pU = UU.add) && void 0 !== pU ? pU : []) {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L395` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L422) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L395)

```diff
-         for (const cD of null !== (aD = DD.del) && void 0 !== aD ? aD : []) {
+         for (const EU of null !== (aU = UU.del) && void 0 !== aU ? aU : []) {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L409` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L436) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L409)

```diff
-           for (const ED of DD) ED.Fy();
+           for (const pU of UU) pU.nA();
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L550` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L594) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L550)

```diff
-             const mD = 3 === Math.abs(ED) ? cD : aD;
+             const cU = 3 === Math.abs(pU) ? EU : aU;
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L573` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L617) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L573)

```diff
-           const vD = TD % 2 === 0 ? ED : aD;
+           const HU = dU % 2 === 0 ? pU : aU;
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L737-L751` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L802) · [Before (L737-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L737-L751)

```diff
-         const sD = this.meshes(function() {
-           const DD = XD("#f2b705"),
-             ED = XD("#c92a2a"),
-             aD = XD("#212529"),
-             cD = XD("#868e96"),
-             mD = XD("#a5d8ff"),
-             kD = 1.6,
-             TD = [zD(-13, .4, -kD, 0, 1.2, kD, aD), zD(-12.7, 1.2, .2 - kD, -.3, 3.2, kD - .2, DD), zD(-12.7, 1.9, .15 - kD, -.3, 2.3, kD - .15, ED), zD(-12.4, 3.2, .2 - kD, -8.5, 4.6, kD - .2, DD), zD(-12.5, 3.5, -1.5, -8.4, 4.2, 1.5, mD), zD(-12.6, 4.6, -1.5, -8.2, 4.85, 1.5, a … [truncated]
-           let vD = -14.2;
-           for (let nD = 0; nD < 5; nD++) {
-             const DD = XD(nD % 2 === 0 ? "#8d4a2b" : "#5c7c8a");
-             TD.push(zD(vD - lD, .4, -kD, vD, 1.1, kD, aD), zD(vD - lD + .2, 1.1, -1.5, vD - .2, 3.8, 1.5, DD), zD(vD - lD + .1, 3.8, -kD, vD - .1, 4.1, kD, cD), zD(vD - 5.5 - 1.2, 1.3, -1.55, vD - 5.5 + 1.2, 3.5, 1.55, aD), zD(vD, .8, -.25, vD + hD, 1.1, .25, aD)), vD -= 12.2
-           }
-           return TD
-         }(), [aD, ED, DD]);
+         const hU = this.meshes(oU(), [aU, pU, UU]);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L782-L801` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L833) · [Before (L782-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L782-L801)

```diff
-         if (0 === this.freightKeys.length && (this.freightKeys = function() {
-             const DD = XD("#f2b705"),
-               ED = XD("#c92a2a"),
-               aD = XD("#212529"),
-               cD = XD("#a5d8ff"),
-               mD = 1.6,
-               kD = [{
-                 len: 10,
-                 boxes: [zD(-5, .4, -mD, 5, 1.2, mD, aD), zD(-4.7, 1.2, .2 - mD, 4.7, 3.2, mD - .2, DD), zD(-4.7, 1.9, .15 - mD, 4.7, 2.3, mD - .15, ED), zD(-4.4, 3.2, .2 - mD, 4.2 - 5, 4.6, mD - .2, DD), zD(-4.5, 3.5, -1.5, 4.3 - 5, 4.2, 1.5, cD), zD(4.65, 2.4, -.5, 4.95, 3, .5,  … [truncated]
-               }];
-             for (let TD = 0; TD < 4; TD++) {
-               const DD = XD(TD % 2 === 0 ? "#8d4a2b" : "#5c7c8a"),
-                 ED = 3.5;
-               kD.push({
-                 len: 7,
-                 boxes: [zD(-ED, .4, -mD, ED, 1.1, mD, aD), zD(.2 - ED, 1.1, -1.5, ED - .2, 3.8, 1.5, DD), zD(.1 - ED, 3.8, -mD, ED - .1, 4.1, mD, XD("#868e96")), zD(-1.2, 1.3, -1.55, 1.2, 3.5, 1.55, aD)]
- ... (4 more removed lines; see GitHub link above)
+         if (0 === this.freightKeys.length && (this.freightKeys = ap().map((pU => ({
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L892` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L924) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L892)

```diff
-         }), VD) && (VD.__carDashShadows = (null !== (TD = VD.__carDashShadows) && void 0 !== TD ? TD : 0) + 1)
+         }), rU) && (rU.__carDashShadows = (null !== (dU = rU.__carDashShadows) && void 0 !== dU ? dU : 0) + 1)
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1101` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1133) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1101)

```diff
-           rgb: nD ? AE : ME
+           rgb: sU ? Pp : Fp
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1255` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1317) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1255)

```diff
-         rgb: uD % 2 === 0 ? ED ? XD("#e03131") : nD : ED ? XD("#f8f9fa") : kD
+         rgb: vU % 2 === 0 ? pU ? SU("#e03131") : sU : pU ? SU("#f8f9fa") : XU
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1300` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1362) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1300)

```diff
-         mD = DD < 0 ? 1.15 - cD : cD - 2.65;
+         cU = UU < 0 ? 1.15 - EU : EU - 2.65;
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1315` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1377) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1315)

```diff
-         const aD = DD < 0 ? .9 - ED : ED - 2.9;
+         const aU = UU < 0 ? .9 - pU : pU - 2.9;
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1370-L1398` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1432) · [Before (L1370-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1370-L1398)

```diff
-         const vD = this.meshes(function(DD, ED) {
-           let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const cD = XD(aD ? "#868e96" : ED ? "#343a40" : "#ffffff");
-           return [{
-             x0: -DD,
-             y0: .3 * DD,
-             z0: .6 * -DD,
-             x1: DD,
-             y1: 1.7 * DD,
-             z1: .6 * DD,
-             rgb: cD
-           }, {
-             x0: .6 * -DD,
-             y0: 0,
-             z0: .6 * -DD,
-             x1: .6 * DD,
- ... (13 more removed lines; see GitHub link above)
+         const HU = this.meshes(zp(EU / 2, XU, dU), [UU, pU + 26, aU], !XU && !dU);
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1503-L1568` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1620) · [Before (L1503-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1503-L1568)

```diff
-         this.api = DD, this.localPlayerId = ED, this.fill = void 0, this.rim = void 0, this.on = !1, this.popMs = null, this.t = 0, this.at = [0, 0, 0], this.fill = DD.createGameMesh(function(DD, ED) {
-           const aD = (1 + Math.sqrt(5)) / 2;
-           let cD = [
-               [-1, aD, 0],
-               [1, aD, 0],
-               [-1, -aD, 0],
-               [1, -aD, 0],
-               [0, -1, aD],
-               [0, 1, aD],
-               [0, -1, -aD],
-               [0, 1, -aD],
-               [aD, 0, -1],
-               [aD, 0, 1],
-               [-aD, 0, -1],
-               [-aD, 0, 1]
-             ],
- ... (50 more removed lines; see GitHub link above)
+         this.api = UU, this.localPlayerId = pU, this.fill = void 0, this.rim = void 0, this.on = !1, this.popMs = null, this.t = 0, this.at = [0, 0, 0], this.fill = UU.createGameMesh(ep(1.85, 2), {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1571-L1585` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1623) · [Before (L1571-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1571-L1585)

```diff
-         }, [0, 0, 0]), this.rim = DD.createGameMesh(function(DD, ED, aD) {
-           const cD = [],
-             mD = [];
-           for (let kD = 0; kD < aD; kD++) {
-             const TD = kD / aD * Math.PI * 2;
-             cD.push(Math.cos(TD) * DD, -ED / 2, Math.sin(TD) * DD, Math.cos(TD) * DD, ED / 2, Math.sin(TD) * DD);
-             const vD = (kD + 1) % aD,
-               [nD, sD, ID, uD] = [2 * kD, 2 * kD + 1, 2 * vD, 2 * vD + 1];
-             mD.push(nD, ID, sD, sD, ID, uD, nD, sD, ID, sD, uD, ID)
-           }
-           return {
-             positions: cD,
-             indices: mD
-           }
-         }(1.8685, .12, 48), {
+         }, [0, 0, 0]), this.rim = UU.createGameMesh(Qp(1.8685, .12, 48), {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1676` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1714) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1676)

```diff
-         const DD = (null !== (kD = null === cD || void 0 === cD ? void 0 : cD[TD]) && void 0 !== kD ? kD : aD) / 2,
+         const UU = (null !== (XU = null === EU || void 0 === EU ? void 0 : EU[dU]) && void 0 !== XU ? XU : aU) / 2,
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1856` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1895) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1856)

```diff
-                 key: vD,
+                 key: UU(Ea(pU, cU.height, cU.ragged, EU, null !== (dU = cU.skirt) && void 0 !== dU ? dU : 0), SU(cU.colour), cU.alpha),
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1951` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1996) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1951)

```diff
-         if (this.nextMs -= aD, this.nextMs <= 0 && (this.nextMs = Ea[0] + this.random() * Ea[1], this.launch(this.OC())), this.showerInMs -= aD, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= aD, this.shower.nextMs <= 0)) {
+         if (this.nextMs -= aU, this.nextMs <= 0 && (this.nextMs = Da[0] + this.random() * Da[1], this.launch(this.mM())), this.showerInMs -= aU, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= aU, this.shower.nextMs <= 0)) {
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1997-L1998` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2042-L2043) · [Before (L1997-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1997-L1998)

```diff
-           kD = null !== (aD = null !== (cD = "fireball" === DD && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== cD ? cD : "green" === DD ? mD(this.greens) : void 0) && void 0 !== aD ? aD : mD(this.whites);
-         kD && (kD.live = !0, kD.at = 0, kD.mirror = null !== ED && void 0 !== ED ? ED : this.random() < .5 ? -1 : 1, kD.offset = [(this.random() - .5) * (void 0 === ED ? 24 : 40), 6 * (this.random() - .5), 0])
+           XU = null !== (aU = null !== (EU = "fireball" === UU && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== EU ? EU : "green" === UU ? cU(this.greens) : void 0) && void 0 !== aU ? aU : cU(this.whites);
+         XU && (XU.live = !0, XU.at = 0, XU.mirror = null !== pU && void 0 !== pU ? pU : this.random() < .5 ? -1 : 1, XU.offset = [(this.random() - .5) * (void 0 === pU ? 24 : 40), 6 * (this.random() - .5), 0])
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2007-L2011` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2052) · [Before (L2007-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2007-L2011)

```diff
-           kD = function(DD, ED, aD) {
-             const cD = [Math.cos(DD), 0, -Math.sin(DD)],
-               mD = [-Math.sin(DD) * Math.sin(ED), Math.cos(ED), -Math.cos(DD) * Math.sin(ED)];
-             return [0, 1, 2].map((DD => mD[DD] * Math.cos(aD) + cD[DD] * Math.sin(aD)))
-           }(ED.az, ED.el, ED.heading),
+           XU = Ma(pU.az, pU.el, pU.heading),
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2215-L2234` → after: `L2385-L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2385-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2385-L2402) · [Before (L2215-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2215-L2234)

```diff
-       ]), XD("#FFFFFF"), .85)), aD.push(DD(function(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16;
-         const cD = {
-             positions: [],
-             indices: []
-           },
-           mD = LE(Aa.az, Aa.el),
-           [kD, TD] = Pa(Aa.az, Aa.el),
-           vD = [mD[0] * DD, mD[1] * DD, mD[2] * DD],
-           nD = Math.tan(Aa.size / 2) * DD,
-           sD = Math.acos(ED),
-           ID = (DD, ED) => [vD[0] + kD[0] * DD * nD + TD[0] * ED * nD, vD[1] + kD[1] * DD * nD + TD[1] * ED * nD, vD[2] + kD[2] * DD * nD + TD[2] * ED * nD];
-         cD.positions.push(...ID((1 + ED) / 2, 0));
-         for (let uD = 0; uD <= aD; uD++) {
-           const DD = 2 * sD * uD / aD - sD;
-           cD.positions.push(...ID(Math.cos(DD), Math.sin(DD)))
- ... (4 more removed lines; see GitHub link above)
+       ]), SU("#FFFFFF"), .85)), aU.push(UU(ia(1.015 * pU, .3), SU("#06102A"), .9)), aU
+     }
+ 
+     function ea(UU, pU) {
+       const aU = [];
+       aU.push(UU(Xa(1.12 * pU, -1.57, 0), SU("#07040E"), 1));
+       const EU = Jp(29),
+         cU = [],
+         XU = [],
+         dU = [],
+         HU = [];
+       for (let sU = 0; sU < 420; sU++) {
+         const UU = EU() * Math.PI * 2,
+           pU = -(.02 + 1.2 * Math.pow(EU(), 1.6)),
+           aU = .45 + .55 * EU() + (EU() < .08 ? .6 : 0);
+         EU() < .7 ? (cU.push(kp(UU, pU)), XU.push(aU)) : (dU.push(kp(UU, pU)), HU.push(aU))
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2315-L2317` → after: `L2580-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2580-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2580-L2612) · [Before (L2315-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2315-L2317)

```diff
-       const [aD, cD] = function(DD) {
-         return [Xa, Math.atan2(xa + .6, DD * oa)]
-       }(ED), mD = ED * oa * .98, kD = [];
+       const aU = [];
+       for (const [dU, HU, sU, hU] of cE) aU.push(UU(Xa(1.12 * pU, dU, HU), SU(sU), hU));
+       aU.push(UU(Op(XE, .03, 1.08 * pU, .32 * pU, 24), SU("#C9C2A8"), .35)), aU.push(UU(Op(XE, .03, 1.07 * pU, .16 * pU, 20), SU("#E4DDC4"), .4));
+       const EU = pU * dE,
+         cU = kp(XE, 0),
+         XU = (UU, pU, aU) => [cU[0] * (EU + aU) + Math.cos(XE) * UU, pU, cU[2] * (EU + aU) - Math.sin(XE) * UU];
+       return aU.push(UU(mp([{
+         at: XU(-14, HE + 2, 0),
+         size: [40, 5, 12]
+       }, {
+         at: XU(-24, HE + 4, 2),
+         size: [18, 5, 10]
+       }]), SU("#2A3036"), 1)), aU.push(UU(mp([{
+         at: XU(0, HE + 5 + 6, 0),
+         size: [4, 12, 4]
+       }, {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2521-L2536` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2827) · [Before (L2521-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2521-L2536)

```diff
-           for (const cD of function(DD, ED) {
-               const aD = [];
-               aD.push(DD(gE(1.12 * ED, -1.57, 0), XD("#07040E"), 1));
-               const cD = XE(29),
-                 mD = [],
-                 kD = [],
-                 TD = [],
-                 vD = [];
-               for (let nD = 0; nD < 420; nD++) {
-                 const DD = cD() * Math.PI * 2,
-                   ED = -(.02 + 1.2 * Math.pow(cD(), 1.6)),
-                   aD = .45 + .55 * cD() + (cD() < .08 ? .6 : 0);
-                 cD() < .7 ? (mD.push(LE(DD, ED)), kD.push(aD)) : (TD.push(LE(DD, ED)), vD.push(aD))
-               }
-               return aD.push(DD(fE(mD, 1.05 * ED, .6, kD), XD("#FFFFFF"), .95)), aD.push(DD(fE(TD, 1.05 * ED, .6, vD), XD("#BFD8FF"), .9)), aD
-             }(this.make, fa)) this.stars.push({
+           for (const EU of ea(this.make, ME)) this.stars.push({
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2541-L2558` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2832) · [Before (L2541-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2541-L2558)

```diff
-           for (const cD of function(DD, ED) {
-               const aD = [],
-                 cD = [
-                   [-1.57, 0, "#0B3B5C", 1],
-                   [0, 1.57, "#04122B", 1],
-                   [0, .32, "#082A48", .75],
-                   [0, .16, "#0B3B5C", .7],
-                   [0, .06, "#0E4A6E", .55]
-                 ];
-               for (const [kD, TD, vD, nD] of cD) aD.push(DD(gE(1.12 * ED, kD, TD), XD(vD), nD));
-               const mD = [
-                 [-.32, .62, .35],
-                 [.05, .7, .2],
-                 [.38, .6, -.3]
-               ];
-               for (const [kD, TD, vD] of mD) aD.push(DD(hE(kD, TD, 1.05 * ED, Math.PI + vD, 150, 6, 22), XD("#9FE8F0"), .07)), aD.push(DD(hE(kD, TD, 1.04 * ED, Math.PI + vD, 110, 3, 10), XD("#CFF6FA"), .06));
- ... (2 more removed lines; see GitHub link above)
+           for (const EU of ma(this.make, ME)) this.stars.push({
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2562-L2608` → after: `L2836-L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2836-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2836-L2837) · [Before (L2562-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2562-L2608)

```diff
-         if (ED.sea && (this.sea = function(DD) {
-             const ED = {
-               positions: [],
-               indices: []
-             };
-             return ED.positions.push(-24, 0, -300, -900, 0, -300, -900, 0, 900, -24, 0, 900), ED.indices.push(0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2), DD(ED, XD("#1FC7C1"), 1)
-           }(this.make)), ED.flood && (this.sea = function(DD) {
-             const ED = {
-               positions: [],
-               indices: []
-             };
-             for (const [aD, cD] of [
-                 [-24, -900],
-                 [24, 900]
-               ]) {
-               const DD = ED.positions.length / 3;
- ... (31 more removed lines; see GitHub link above)
+         if (pU.sea && (this.sea = wa(this.make)), pU.flood && (this.sea = UE(this.make)), pU.storm) {
+           for (const UU of DE(this.make, ME)) this.stars.push({
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2612-L2642` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2841) · [Before (L2612-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2612-L2642)

```diff
-           this.beams = za(this.make, fa), this.sea = function(DD) {
-             const ED = {
-               positions: [],
-               indices: []
-             };
-             return ED.positions.push(-24, -8, -300, -900, -8, -300, -900, -8, 900, -24, -8, 900), ED.indices.push(0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2), DD(ED, XD("#1F3A40"), 1)
-           }(this.make), this.surf = this.mesh(function() {
-             const DD = {
-                 positions: [],
-                 indices: []
-               },
-               ED = (ED, aD, cD, mD) => {
-                 const kD = DD.positions.length / 3;
-                 DD.positions.push(ED, 0, cD, aD, 0, cD, aD, 0, mD, ED, 0, mD), DD.indices.push(kD, kD + 1, kD + 2, kD, kD + 2, kD + 3, kD, kD + 2, kD + 1, kD, kD + 3, kD + 2)
-               },
-               aD = XE(917),
- ... (15 more removed lines; see GitHub link above)
+           this.beams = AE(this.make, ME), this.sea = Oa(this.make), this.surf = this.mesh(EE(), aE, 1, !0)
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2650-L2657` → after: `L2849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2849) · [Before (L2650-L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2650-L2657)

```diff
-           for (const cD of function(DD, ED) {
-               const aD = [];
-               for (const [cD, mD, kD, TD] of Fa) aD.push(DD(gE(1.12 * ED, cD, mD), XD(kD), TD));
-               return wa.forEach(((cD, mD) => {
-                 const kD = ea - mD * ba;
-                 aD.push(DD(Ma(1.05 * ED, kD - ba, kD), XD(cD), .62))
-               })), aD
-             }(this.make, fa)) this.stars.push({
+           for (const EU of Na(this.make, ME)) this.stars.push({
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2662-L2681` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2854) · [Before (L2662-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2662-L2681)

```diff
-           for (const cD of function(DD, ED) {
-               const aD = [];
-               for (const [TD, vD, nD, sD] of Ka) aD.push(DD(gE(1.12 * ED, TD, vD), XD(nD), sD));
-               aD.push(DD(lE(Ha, Qa, 1.1 * ED, .34 * ED, 28), XD("#FFD27A"), .3)), aD.push(DD(lE(Ha, Qa, 1.09 * ED, .14 * ED, 24), XD("#FFE6A0"), .55)), aD.push(DD(lE(Ha, Qa, 1.08 * ED, .075 * ED, 20), XD("#FFFBEA"), 1));
-               const cD = [qa(-1.15, -.72, .026, .008, .05), qa(-.64, -.36, .034, .01, .04), qa(-.3, -.22, .022, .008, .02), qa(.14, .5, .03, .009, .05), qa(.56, .95, .02, .006, .05)];
-               aD.push(DD(ra(1.07 * ED, cD.flatMap((DD => DD[0]))), XD("#C9978A"), 1));
-               const mD = [qa(-.52, -.44, .05, .016, .03), qa(.2, .27, .046, .014, .03), qa(.33, .36, .034, .012, .015)],
-                 kD = [qa(-.17, -.105, .088, .03, .05), qa(-.094, -.086, .064, .03, .004), qa(-.03, .028, .076, .026, .045)];
-               for (const [TD, vD, nD, sD, ID] of [
-                   [mD, 1.06, "#B4674D", "#D9B8A0", "#985440"],
-                   [kD, 1.05, "#9E4A32", "#E2C2A6", "#7A3424"]
-                 ]) {
-                 const cD = (cD, mD, kD) => {
-                   const vD = TD.flatMap((DD => DD[cD]));
-                   aD.push(DD(ra(ED * mD, vD), XD(kD), 1))
-                 };
- ... (4 more removed lines; see GitHub link above)
+           for (const EU of ga(this.make, ME)) this.stars.push({
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2686-L2774` → after: `L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2859) · [Before (L2686-L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2686-L2774)

```diff
-           for (const cD of function(DD, ED) {
-               const aD = [];
-               for (const [CD, FD, jD, VD] of ya) aD.push(DD(gE(1.12 * ED, CD, FD), XD(jD), VD));
-               const {
-                 foot: cD,
-                 crater: mD,
-                 height: kD
-               } = Sa, TD = 1.06 * ED;
-               aD.push(DD(lE(Sa.az, .5 * kD, 1.1 * ED, .26 * ED, 24), XD("#FF6A22"), .42)), aD.push(DD(lE(Sa.az + .01, kD + .01, 1.09 * ED, .13 * ED, 20), XD("#FF8A2A"), .45));
-               const vD = [],
-                 nD = (DD, ED, aD) => {
-                   const cD = [];
-                   for (let mD = 0; mD < 10; mD++) {
-                     const kD = mD / 10 * Math.PI * 2;
-                     cD.push([DD + Math.cos(kD) * aD, ED + Math.sin(kD) * aD * .8])
-                   }
- ... (73 more removed lines; see GitHub link above)
+           for (const EU of Fa(this.make, ME)) this.stars.push({
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2779-L2786` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2864) · [Before (L2779-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2779-L2786)

```diff
-           for (const cD of function(DD, ED) {
-               const aD = [];
-               for (const [mD, kD, TD, vD] of Ta) aD.push(DD(gE(1.12 * ED, mD, kD), XD(TD), vD));
-               aD.push(DD(lE(va, na, 1.05 * ED, Math.tan(sa) * ED * 1.05 * 2.9, 24), XD("#FF4AA0"), .16)), aD.push(DD(lE(va, na, 1.04 * ED, Math.tan(sa) * ED * 1.04 * 2.2, 24), XD("#FF7A5A"), .14));
-               let cD = 1;
-               for (const mD of Ia) aD.push(DD(ua(1.03 * ED, mD.from, cD), XD(mD.colour), 1)), cD = mD.from;
-               return aD
-             }(this.make, fa)) this.stars.push({
+           for (const EU of Wa(this.make, ME)) this.stars.push({
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2834-L2843` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2912) · [Before (L2834-L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2834-L2843)

```diff
-         this.beams.length > 0 && function(DD) {
-           const ED = DD % 4200 / 4200 * ia,
-             aD = [];
-           for (let mD = 0; mD < ia; mD++) {
-             const DD = Math.min(Math.abs(ED - mD), ia - Math.abs(ED - mD));
-             aD.push(Math.max(0, 1 - DD))
-           }
-           const cD = ED / ia * Math.PI * 2;
-           return aD.push(Math.max(0, -1 * Math.sin(cD)) ** 6), aD
-         }(this.t).forEach(((DD, ED) => {
+         this.beams.length > 0 && nE(this.t).forEach(((UU, pU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2914` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2983) · [Before (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2914)

```diff
-         DD.at[0] = ED[0] + mD * (20 + 130 * this.random()), DD.at[1] = 84 + (null !== (cD = Ua[this.kind].cloudLift) && void 0 !== cD ? cD : 0) + 24 * this.random(), DD.at[2] = aD
+         UU.at[0] = pU[0] + cU * (20 + 130 * this.random()), UU.at[1] = 84 + (null !== (EU = CE[this.kind].cloudLift) && void 0 !== EU ? EU : 0) + 24 * this.random(), UU.at[2] = aU
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2933` → after: `L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3002) · [Before (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2933)

```diff
-     var ga = aD(4700);
+     var TE = aU(4816);
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2958` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3027) · [Before (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2958)

```diff
-         blendMode: ga.d.Add
+         blendMode: TE.e.Add
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2984` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3053) · [Before (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2984)

```diff
-     var Ec = aD(66416);
+     var RE = aU(66818);
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3008-L3028` → after: `L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3099) · [Before (L3008-L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3008-L3028)

```diff
-         this.used >= this.lamps.length && this.lamps.push(this.api.createGameMesh(function(DD) {
-           const ED = DD / 2,
-             aD = [];
-           for (const kD of [-ED, ED])
-             for (const DD of [-ED, ED])
-               for (const cD of [-ED, ED]) aD.push(kD, DD, cD);
-           const cD = [
-               [0, 1, 3, 2],
-               [4, 6, 7, 5],
-               [0, 4, 5, 1],
-               [2, 3, 7, 6],
-               [0, 2, 6, 4],
-               [1, 5, 7, 3]
-             ],
-             mD = [];
-           for (const [kD, TD, vD, nD] of cD) mD.push(kD, TD, vD, kD, vD, nD, kD, vD, TD, kD, nD, vD);
- ... (5 more removed lines; see GitHub link above)
+         this.used >= this.lamps.length && this.lamps.push(this.api.createGameMesh(PE(.42), {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3047` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3118) · [Before (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3047)

```diff
-         mD = cD < 1 ? .45 + .3 * cD : mc + .25 * aD,
+         cU = EU < 1 ? .45 + .3 * EU : ZE + .25 * aU,
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3065-L3084` → after: `L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3157) · [Before (L3065-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3065-L3084)

```diff
-       const mD = ED ? function(DD, ED, aD) {
-         let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
-         const mD = ED[0] - DD[0],
-           kD = ED[1] - DD[1],
-           TD = ED[2] - DD[2],
-           vD = Math.hypot(mD, kD, TD);
-         if (vD <= 7) return 1;
-         let nD = Math.max(.35, 7 / vD);
-         for (let sD = 0; 6 * sD < aD.length; sD++) {
-           if (sD === cD) continue;
-           const ED = 6 * sD,
-             vD = sc(DD, mD, kD, TD, [
-               [aD[ED] - aD[ED + 3] - Tc, aD[ED] + aD[ED + 3] + Tc],
-               [aD[ED + 1] - Tc, aD[ED + 1] + aD[ED + 4] + Tc],
-               [aD[ED + 2] - aD[ED + 5] - Tc, aD[ED + 2] + aD[ED + 5] + Tc]
-             ]);
- ... (4 more removed lines; see GitHub link above)
+       const cU = pU ? uE(pU, aU, EU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1) : 1;
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3291-L3293` → after: `L3364-L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3364-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3364-L3366) · [Before (L3291-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3291-L3293)

```diff
-         this.carZ = DD, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(ED), this.eye && (vc(this.boxes, aD, cD - .1, DD, ...tc), vc(this.boxes, aD, cD - .1, DD, ...Kc)), this.heads.Fy(), this.tails.Fy(), this.headHalos.Fy(), this.tailHalos.Fy();
-         for (const mD of this.beams) mD.Fy();
-         for (const mD of this.all()) mD.Fy()
+         this.carZ = UU, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(pU), this.eye && (BE(this.boxes, aU, EU - .1, UU, ...pc), BE(this.boxes, aU, EU - .1, UU, ...ac)), this.heads.nA(), this.tails.nA(), this.headHalos.nA(), this.tailHalos.nA();
+         for (const cU of this.beams) cU.nA();
+         for (const cU of this.all()) cU.nA()
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3296` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3369) · [Before (L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3296)

```diff
-         for (const ED of this.ownPools) ED.Fy();
+         for (const pU of this.ownPools) pU.nA();
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3353` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3426) · [Before (L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3353)

```diff
-         const [kD, TD, vD] = DD.endsWith("Kart") ? Gc : Hc;
+         const [XU, dU, HU] = UU.endsWith("Kart") ? Uc : Ec;
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3396` → after: `L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3469) · [Before (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3396)

```diff
-         for (const vD of kD) vD.Fy();
+         for (const HU of XU) HU.nA();
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3456-L3458` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3533) · [Before (L3456-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3456-L3458)

```diff
-           const mD = function(DD) {
-               return DD.endsWith("Kart") ? zc : "INTERNAL_MESH_Car" === DD ? fc : "INTERNAL_MESH_Truck" === DD ? lc : null
-             }(ED),
+           const cU = Cc(pU),
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3460-L3461` → after: `L3535-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3535-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3535-L3536) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3460-L3461)

```diff
-             TD = (0, FD.k)(DD % 5),
-             vD = null !== (ID = null === kD || void 0 === kD ? void 0 : kD.kindOf(TD)) && void 0 !== ID ? ID : null;
+             dU = (0, bU.j)(UU % 5),
+             HU = null !== (DU = null === XU || void 0 === XU ? void 0 : XU.kindOf(dU)) && void 0 !== DU ? DU : null;
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3492` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3567) · [Before (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3492)

```diff
-         const aD = `${DD?"o":"s"}${ED}`;
+         const aU = `${UU?"o":"s"}${pU}`;
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3494` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3569) · [Before (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3494)

```diff
-         return cD || (cD = new Ec.b(this.api, {
+         return EU || (EU = new RE.e(this.api, {
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3518` → after: `L3593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3593) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3518)

```diff
-       return nD < 4 ? nD : 1 / 0
+       return sU < 4 ? sU : 1 / 0
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3529` → after: `L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3645) · [Before (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3529)

```diff
-         this.lane = -1, this.hold = 0, this.holdV = 0, this.mF = 0
+         this.lane = -1, this.hold = 0, this.holdV = 0, this.qP = 0
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3532` → after: `L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3648) · [Before (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3532)

```diff
-         this.lane = -1, this.hold = 0, this.holdV = 0, this.mF = 0
+         this.lane = -1, this.hold = 0, this.holdV = 0, this.qP = 0
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3541` → after: `L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3657) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3541)

```diff
-           return !(sD < 2 && ED >= 2 && sD !== this.lane) || ID === 1 / 0 && vD ? ID : 0
+           return !(hU < 2 && pU >= 2 && hU !== this.lane) || DU === 1 / 0 && HU ? DU : 0
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3543-L3558` → after: `L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3659) · [Before (L3543-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3543-L3558)

```diff
-         return this.lane = function(DD, ED, aD) {
-           if (DD !== ED) {
-             const cD = DD + Math.sign(ED - DD);
-             if (aD[cD] >= 1.8) return cD
-           }
-           if (aD[DD] >= 1.1) return DD;
-           let cD = DD;
-           for (const mD of [DD - 1, DD + 1]) {
-             if (mD < 0 || mD >= aD.length) continue;
-             const kD = Math.min(aD[mD], 1.8),
-               TD = Math.min(aD[cD], 1.8),
-               vD = Math.abs(mD - ED) - Math.abs(cD - ED);
-             (kD > TD || kD === TD && cD !== DD && (vD < 0 || 0 === vD && mD > cD)) && aD[mD] >= .55 && (cD = mD)
-           }
-           return cD
-         }(this.lane, ED, nD), DD + Yc[this.lane]
+         return this.lane = lc(this.lane, pU, sU), UU + Tc[this.lane]
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3563-L3565` → after: `L3664-L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3664-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3664-L3666) · [Before (L3563-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3563-L3565)

```diff
-         this.mF += Math.max(-45 * cD, Math.min(45 * cD, mD - this.mF));
-         const kD = DD + this.mF * cD;
-         return (ED - DD) * (ED - kD) < 0 ? (this.mF = 0, ED) : kD
+         this.qP += Math.max(-45 * EU, Math.min(45 * EU, cU - this.qP));
+         const XU = UU + this.qP * EU;
+         return (pU - UU) * (pU - XU) < 0 ? (this.qP = 0, pU) : XU
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3573-L3595` → after: `L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3674) · [Before (L3573-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3573-L3595)

```diff
-           } = function(DD, ED, aD, cD, mD, kD) {
-             let TD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
-               vD = 1 / 0,
-               nD = 1 / 0,
-               sD = -30,
-               ID = !1;
-             for (const uD of mD) {
-               if (!Uc(DD, cD, uD) || uD.v < 0 && !uD.player) continue;
-               const mD = cD.hl + uD.hl + 1.2,
-                 yD = uD.z - ED,
-                 SD = yD - TD;
-               uD.player && kD && SD < 0 ? (sD = Math.max(sD, yD + mD), ID = !0) : SD < -mD / 2 || (vD = Math.min(vD, yD - mD - .45 * Math.max(0, aD - uD.v)), nD = Math.min(nD, yD - mD + .6))
-             }
-             return ID && sD > nD ? {
-               target: sD,
-               lo: sD,
- ... (7 more removed lines; see GitHub link above)
+           } = Rc(UU, pU, aU, EU, cU, dU, this.hold),
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3660` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3739) · [Before (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3660)

```diff
-           cop: new Ec.b(DD, {
+           cop: new RE.e(UU, {
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3664` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3743) · [Before (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3664)

```diff
-           ghost: new Ec.b(DD, {
+           ghost: new RE.e(UU, {
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3668` → after: `L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3747) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3668)

```diff
-           guide: new Ec.b(DD, {
+           guide: new RE.e(UU, {
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3722` → after: `L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3801) · [Before (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3722)

```diff
-         !DD || this.state && this.state.kind === DD.kind || (this.x = "cop" === DD.kind ? ED : DD.x, this.resetPlacement(), this.release());
+         !UU || this.state && this.state.kind === UU.kind || (this.x = "cop" === UU.kind ? pU : UU.x, this.resetPlacement(), this.release());
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3725` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3804) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3725)

```diff
-         (this.ramAt = mD ? null !== (cD = this.ramAt) && void 0 !== cD ? cD : this.nowMs : null, DD && this.state && this.state.kind === DD.kind && null !== this.drawnZ && Math.abs(this.drawnZ - DD.z) < 25) ? this.offset = this.drawnZ - DD.z: (this.offset = 0, this.speed = null ! … [truncated]
+         (this.ramAt = cU ? null !== (EU = this.ramAt) && void 0 !== EU ? EU : this.nowMs : null, UU && this.state && this.state.kind === UU.kind && null !== this.drawnZ && Math.abs(this.drawnZ - UU.z) < 25) ? this.offset = this.drawnZ - UU.z: (this.offset = 0, this.speed = null ! … [truncated]
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3744` → after: `L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3823) · [Before (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3744)

```diff
-           const DD = Math.min(1, (this.nowMs - (null !== (uD = this.ramAt) && void 0 !== uD ? uD : this.nowMs)) / (null !== (yD = ID.inMs) && void 0 !== yD ? yD : 2e3));
+           const UU = Math.min(1, (this.nowMs - (null !== (vU = this.ramAt) && void 0 !== vU ? vU : this.nowMs)) / (null !== (AU = DU.inMs) && void 0 !== AU ? AU : 2e3));
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3760-L3764` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3839) · [Before (L3760-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3760-L3764)

```diff
-             nD = function(DD) {
-               let ED = 0;
-               for (let aD = 1; aD < Yc.length; aD++) Math.abs(DD - Yc[aD]) < Math.abs(DD - Yc[ED]) && (ED = aD);
-               return ED
-             }(kD.x - aD),
+             sU = Sc(XU.x - aU),
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3766` → after: `L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3841) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3766)

```diff
-           vD = this.dodge.steer(aD + mD(sD), nD, sD, FD, SD, cD, (DD => this.walled(aD + Yc[DD], sD, mD)), 135 - (sD - ED[2]) >= 4 * (FD + .45 * (null !== (jD = null === CD || void 0 === CD ? void 0 : CD.v) && void 0 !== jD ? jD : FD))), this.x = this.dodge.moveX(this.x, vD, DD)
+           HU = this.dodge.steer(aU + cU(hU), sU, hU, KU, nU, EU, (UU => this.walled(aU + Tc[UU], hU, cU)), 135 - (hU - pU[2]) >= 4 * (KU + .45 * (null !== (VU = null === MU || void 0 === MU ? void 0 : MU.v) && void 0 !== VU ? VU : KU))), this.x = this.dodge.moveX(this.x, HU, UU)
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3812-L3813` → after: `L3887-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3887-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3887-L3888) · [Before (L3812-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3812-L3813)

```diff
-                 anchor: [this.x + 1.3 * (null !== (MD = kD.blink) && void 0 !== MD ? MD : 0), DD + 1.6, TD - 2.6],
-                 visible: ED && 0 !== (null !== (AD = kD.blink) && void 0 !== AD ? AD : 0)
+                 anchor: [this.x + 1.3 * (null !== (WU = XU.blink) && void 0 !== WU ? WU : 0), UU + 1.6, dU - 2.6],
+                 visible: pU && 0 !== (null !== (qU = XU.blink) && void 0 !== qU ? qU : 0)
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3915` → after: `L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3996) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3915)

```diff
-             const DD = this.kindsFor(TD.ratio < 0, null !== (ED = TD.scale) && void 0 !== ED ? ED : 1).kindOf(TD.item);
+             const UU = this.kindsFor(dU.ratio < 0, null !== (pU = dU.scale) && void 0 !== pU ? pU : 1).kindOf(dU.item);
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3939` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4020) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3939)

```diff
-           this.carLights.lit = DD.on, this.carLights.shaded = DD.on && (null !== (aD = DD.shade) && void 0 !== aD ? aD : 1) >= 1, this.carLights.darkness = DD.on ? null !== (cD = DD.shade) && void 0 !== cD ? cD : 1 : 0
+           this.carLights.lit = UU.on, this.carLights.shaded = UU.on && (null !== (aU = UU.shade) && void 0 !== aU ? aU : 1) >= 1, this.carLights.darkness = UU.on ? null !== (EU = UU.shade) && void 0 !== EU ? EU : 1 : 0
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3942` → after: `L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4023) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3942)

```diff
-           const ED = null !== (mD = DD.slot) && void 0 !== mD ? mD : "cop" === (null === (kD = DD.rival) || void 0 === kD ? void 0 : kD.kind) ? "behind" : "ahead";
+           const pU = null !== (cU = UU.slot) && void 0 !== cU ? cU : "cop" === (null === (XU = UU.rival) || void 0 === XU ? void 0 : XU.kind) ? "behind" : "ahead";
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3945` → after: `L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4026) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3945)

```diff
-         else if ("cones" === DD.op) this.coneLamps.iy(DD);
+         else if ("cones" === UU.op) this.coneLamps.NA(UU);
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3977` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4058) · [Before (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3977)

```diff
-         this.blinkers.Fy(), this.carLights.Fy(ED, cD, this.me[0], this.me[1]), this.drivers.Fy(cD);
+         this.blinkers.nA(), this.carLights.nA(pU, EU, this.me[0], this.me[1]), this.drivers.nA(EU);
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3990` → after: `L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4071) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3990)

```diff
-           if (null !== this.coastFromMs && null === wD.knockedAt && DD.ratio < 0) wD.holdFrom ??= AD, AD = Math.min(null !== (TD = wD.heldAt) && void 0 !== TD ? TD : AD, em(AD, Vm(wD.holdFrom, ED))), wD.heldAt = AD;
+           if (null !== this.coastFromMs && null === fU.knockedAt && UU.ratio < 0) fU.holdFrom ??= qU, qU = Math.min(null !== (dU = fU.heldAt) && void 0 !== dU ? dU : qU, oc(qU, kc(fU.holdFrom, pU))), fU.heldAt = qU;
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4012` → after: `L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4093) · [Before (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4012)

```diff
-           tD < 1 && (MD += .7 * Math.sin(tD * Math.PI)), this.drivers.place(WD, DD.item, null !== (kD = DD.scale) && void 0 !== kD ? kD : 1, DD.ratio < 0, bD, MD, AD, PD, !ND && null === wD.knockedAt && !GD);
+           PU < 1 && (WU += .7 * Math.sin(PU * Math.PI)), this.drivers.place(TU, UU.item, null !== (XU = UU.scale) && void 0 !== XU ? XU : 1, UU.ratio < 0, rU, WU, qU, lU, !RU && null === fU.knockedAt && !FU);
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4015` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4096) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4015)

```diff
-             const ED = DD.item.endsWith("Kart") ? Im : DD.item.includes("Truck") ? ym : um,
+             const pU = UU.item.endsWith("Kart") ? ic : UU.item.includes("Truck") ? ec : jc,
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4025` → after: `L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4106) · [Before (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4025)

```diff
-           if (GD && !ND) null === KD || void 0 === KD || KD.kind.write(KD.slot, bD, MD + .35 + .09 * Math.sin(this.nowMs / 260 + WD), AD), null === (nD = this.water) || void 0 === nD || nD.hoverCar(bD, MD, AD, DD.ratio < 0, PD), this.carLights.box(DD.item, bD, MD, AD, null !== (y … [truncated]
+           if (FU && !RU) null === IU || void 0 === IU || IU.kind.write(IU.slot, rU, WU + .35 + .09 * Math.sin(this.nowMs / 260 + TU), qU), null === (sU = this.water) || void 0 === sU || sU.hoverCar(rU, WU, qU, UU.ratio < 0, lU), this.carLights.box(UU.item, rU, WU, qU, null !== (h … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4028-L4029` → after: `L4109-L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4109-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4109-L4110) · [Before (L4028-L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4028-L4029)

```diff
-             if (cD.write(eD, bD, MD, AD), null === wD.knockedAt) this.carLights.car(DD.item, bD, MD, AD, null !== (SD = DD.scale) && void 0 !== SD ? SD : 1, DD.ratio < 0);
-             else this.carLights.silhouette(DD.item, bD, MD, AD, null !== (CD = DD.scale) && void 0 !== CD ? CD : 1);
+             if (EU.write(CU, rU, WU, qU), null === fU.knockedAt) this.carLights.car(UU.item, rU, WU, qU, null !== (DU = UU.scale) && void 0 !== DU ? DU : 1, UU.ratio < 0);
+             else this.carLights.silhouette(UU.item, rU, WU, qU, null !== (MU = UU.scale) && void 0 !== MU ? MU : 1);
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4031` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4112) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4031)

```diff
-               mD = null === wD.knockedAt ? uD(DD, aD, this.nowMs) || ED : 0;
+               cU = null === fU.knockedAt ? nU(UU, aU, this.nowMs) || pU : 0;
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4033` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4114) · [Before (L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4033)

```diff
-             if (0 !== mD) this.blinkers.pair(DD.item, bD, MD, AD, null !== (FD = DD.scale) && void 0 !== FD ? FD : 1, mD);
+             if (0 !== cU) this.blinkers.pair(UU.item, rU, WU, qU, null !== (KU = UU.scale) && void 0 !== KU ? KU : 1, cU);
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4036` → after: `L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4117) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4036)

```diff
-             if (null === wD.knockedAt && kD && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(DD.item, bD, MD, AD, null !== (jD = DD.scale) && void 0 !== jD ? jD : 1, -1), this.blinkers.pair(DD.item, bD, MD, AD, null !== (VD = DD.scale) && void 0 !== VD ? VD : 1, 1)
+             if (null === fU.knockedAt && XU && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(UU.item, rU, WU, qU, null !== (VU = UU.scale) && void 0 !== VU ? VU : 1, -1), this.blinkers.pair(UU.item, rU, WU, qU, null !== (bU = UU.scale) && void 0 !== bU ? bU : 1, 1)
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4069` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4150) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4069)

```diff
-         return cD || (cD = new Ec.b(this.api, {
+         return EU || (EU = new RE.e(this.api, {
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4092` → after: `L4173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4173) · [Before (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4092)

```diff
-       return DD >= ED + 8 ? DD : ED + 8 * Math.exp((DD - ED - 8) / 8)
+       return UU >= pU + 8 ? UU : pU + 8 * Math.exp((UU - pU - 8) / 8)
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4117` → after: `L4198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4198) · [Before (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4117)

```diff
-         blendMode: ga.d.Standard,
+         blendMode: TE.e.Standard,
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4592` → after: `L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4673) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4592)

```diff
-         for (const [cD, mD, kD] of null !== (ED = DD.add) && void 0 !== ED ? ED : []) {
+         for (const [EU, cU, XU] of null !== (pU = UU.add) && void 0 !== pU ? pU : []) {
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4601` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4682) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4601)

```diff
-         for (const [cD, mD, kD, TD] of null !== (aD = DD.pickups) && void 0 !== aD ? aD : []) {
+         for (const [EU, cU, XU, dU] of null !== (aU = UU.pickups) && void 0 !== aU ? aU : []) {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4637` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4718) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4637)

```diff
-         for (const TD of null !== (mD = DD.took) && void 0 !== mD ? mD : []) {
+         for (const dU of null !== (cU = UU.took) && void 0 !== cU ? cU : []) {
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4642` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4723) · [Before (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4642)

```diff
-         for (const TD of null !== (kD = DD.del) && void 0 !== kD ? kD : []) {
+         for (const dU of null !== (XU = UU.del) && void 0 !== XU ? XU : []) {
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4673-L4694` → after: `L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4754) · [Before (L4673-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4673-L4694)

```diff
-         const ED = function(DD) {
-           if ("prev" === DD || "next" === DD) return vD("next" === DD ? 1 : -1, 1);
-           const ED = DD.indexOf(":");
-           if (ED > 0) {
-             const aD = DD.slice(0, ED),
-               cD = DD.slice(ED + 1);
-             if ("tab" === aD) {
-               const DD = Number(cD);
-               return "" !== cD && Number.isInteger(DD) && DD >= 0 ? {
-                 carDashPress: "tab",
-                 carDashTab: DD
-               } : null
-             }
-             return ("warn" === aD || "gate" === aD) && cD.length > 0 && cD.length <= 64 ? {
-               carDashPress: aD,
-               carDashChoice: cD
- ... (6 more removed lines; see GitHub link above)
+         const pU = hU(UU);
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4754` → after: `L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4826) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4754)

```diff
-         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.ZC = !1, this.hold = new lm, this.link = void 0, this.link = {
+         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.gM = !1, this.hold = new fX, this.link = void 0, this.link = {
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4850` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4922) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4850)

```diff
-         this.ZC || (this.hold.stop(), this.client.press(DD))
+         this.gM || (this.hold.stop(), this.client.press(UU))
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4854` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4926) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4854)

```diff
-         if (this.ZC) return;
+         if (this.gM) return;
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4871-L4882` → after: `L4943-L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4943-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4943-L4944) · [Before (L4871-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4871-L4882)

```diff
-         if (this.ZC || "level" !== aD.screen || aD.level.warn) return !1;
-         const cD = function(DD, ED, aD) {
-           var cD, mD;
-           let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ED;
-           const TD = DD.flatMap(((DD, ED) => DD ? [] : [ED])),
-             vD = null !== (cD = TD[0]) && void 0 !== cD ? cD : 0,
-             nD = null !== (mD = TD[TD.length - 1]) && void 0 !== mD ? mD : DD.length - 1,
-             sD = kD < vD ? 0 : vD,
-             ID = kD > nD ? DD.length - 1 : nD,
-             uD = ED + aD;
-           return aD > 0 && ED < kD || aD < 0 && ED > kD || ED < sD || ED > ID || uD < sD || uD > ID ? -1 : uD
-         }(this.levels.map((DD => !!DD.soon)), this.levelIndex, DD, ED);
+         if (this.gM || "level" !== aU.screen || aU.level.warn) return !1;
+         const EU = TX(this.levels.map((UU => !!UU.soon)), this.levelIndex, UU, pU);
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4886` → after: `L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4948) · [Before (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4886)

```diff
-         if (this.ZC) return;
+         if (this.gM) return;
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4909` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4971) · [Before (L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4909)

```diff
-         if (!this.ZC) {
+         if (!this.gM) {
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4929` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4991) · [Before (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4929)

```diff
-           level: "level" === DD.screen && this.levels.length > 0 ? mD(this.levels, this.levelIndex, null !== (ED = DD.level.warn) && void 0 !== ED ? ED : null) : null
+           level: "level" === UU.screen && this.levels.length > 0 ? XU(this.levels, this.levelIndex, null !== (pU = UU.level.warn) && void 0 !== pU ? pU : null) : null
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4933` → after: `L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4995) · [Before (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4933)

```diff
-         this.ZC = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
+         this.gM = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4965-L4970` → after: `L5027-L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5027-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5027-L5032) · [Before (L4965-L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4965-L4970)

```diff
-     var pm = aD(2238),
-       gm = aD(6175),
-       Zm = aD(2478),
-       Om = aD(2915),
-       dm = aD(2036),
-       Dk = aD(1435);
+     var RX = aU(2231),
+       FX = aU(6291),
+       PX = aU(2485),
+       IX = aU(2926),
+       ZX = aU(2034),
+       xX = aU(1455);
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4980` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5042) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4980)

```diff
-         className: `CdBig ${cD}`,
+         className: `CdBig ${EU}`,
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5010` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5072) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5010)

```diff
-           const cD = `+${aD.toLocaleString()}`;
+           const EU = `+${aU.toLocaleString()}`;
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5037-L5038` → after: `L5099-L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5099-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5099-L5100) · [Before (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5037-L5038)

```diff
-         className: `CdCoin ${ED}`,
-         children: (0, Dk.jsx)(Om.e, {
+         className: `CdCoin ${pU}`,
+         children: (0, xX.jsx)(IX.d, {
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5054` → after: `L5116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5116) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5054)

```diff
-         className: `CdBar ${mD}`,
+         className: `CdBar ${cU}`,
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5072` → after: `L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5134) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5072)

```diff
-         className: `CdPips CdPips-${cD}`,
+         className: `CdPips CdPips-${EU}`,
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5087` → after: `L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5149) · [Before (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5087)

```diff
-         className: `CdFStar ${ED}`,
+         className: `CdFStar ${pU}`,
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5100` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5162) · [Before (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5100)

```diff
-         className: `CdStarMini ${cD}`,
+         className: `CdStarMini ${EU}`,
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5133` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5195) · [Before (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5133)

```diff
-       vD && null === ID.current && (ID.current = null !== (uD = null === TD || void 0 === TD ? void 0 : TD.ui) && void 0 !== uD ? uD : null);
+       HU && null === DU.current && (DU.current = null !== (vU = null === dU || void 0 === dU ? void 0 : dU.ui) && void 0 !== vU ? vU : null);
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5144` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5206) · [Before (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5144)

```diff
-       const CD = (0, dm.g)((() => {
+       const nU = (0, ZX.f)((() => {
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5146` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5208) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5146)

```diff
-         kD || (aD(), ID.current = null, nD(null !== (DD = null === TD || void 0 === TD ? void 0 : TD.link.takeTicket()) && void 0 !== DD ? DD : null))
+         XU || (aU(), DU.current = null, sU(null !== (UU = null === dU || void 0 === dU ? void 0 : dU.link.takeTicket()) && void 0 !== UU ? UU : null))
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5149` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5211) · [Before (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5149)

```diff
-         className: SD ? `${cD} CdWait` : cD,
+         className: AU ? `${EU} CdWait` : EU,
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5176` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5238) · [Before (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5176)

```diff
-         className: `CdPill CdPill-${cD} ${mD}`,
+         className: `CdPill CdPill-${EU} ${cU}`,
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5280` → after: `L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5342) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5280)

```diff
-                 cD.press(`tab:${ED}`)
+                 EU.press(`tab:${pU}`)
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5290` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5352) · [Before (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5290)

```diff
-               className: `CdBoardRow CdRank${DD.rank}${DD.me?" CdBoardMe":""}`,
+               className: `CdBoardRow CdRank${UU.rank}${UU.me?" CdBoardMe":""}`,
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5312` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5374) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5312)

```diff
-               children: TD.mine ? `${TD.mine.metres.toLocaleString()} m` : "no run yet"
+               children: dU.mine ? `${dU.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5393` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5455) · [Before (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5393)

```diff
-           "--acc": nD ? Vk : aD
+           "--acc": sU ? oX : aU
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5400` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5462) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5400)

```diff
-             colour: nD ? Vk : aD
+             colour: sU ? oX : aU
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5443` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5505) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5443)

```diff
-               children: ["NEXT: LEVEL ", null !== (ED = kD.campaignNext) && void 0 !== ED ? ED : 1]
+               children: ["NEXT: LEVEL ", null !== (pU = XU.campaignNext) && void 0 !== pU ? pU : 1]
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5450` → after: `L5512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5512) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5450)

```diff
-           }) : `PLAY LEVEL ${null!==(aD=kD.campaignNext)&&void 0!==aD?aD:1}`,
+           }) : `PLAY LEVEL ${null!==(aU=XU.campaignNext)&&void 0!==aU?aU:1}`,
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5461` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5523) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5461)

```diff
-           status: kD.pitOpen ? kD.pitReady ? `${kD.pitReady} READY` : "POWER-UPS" : null !== (mD = kD.pitNote) && void 0 !== mD ? mD : "LOCKED",
+           status: XU.pitOpen ? XU.pitReady ? `${XU.pitReady} READY` : "POWER-UPS" : null !== (cU = XU.pitNote) && void 0 !== cU ? cU : "LOCKED",
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5472` → after: `L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5534) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5472)

```diff
-           status: kD.todayRank ? `YOU #${kD.todayRank} ${cD[0]}` : "ALL-TIME BEST",
+           status: XU.todayRank ? `YOU #${XU.todayRank} ${EU[0]}` : "ALL-TIME BEST",
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5488` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5550) · [Before (L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5488)

```diff
-         vD = null !== (ED = null === TD || void 0 === TD || null === (aD = TD.mine) || void 0 === aD ? void 0 : aD.rank) && void 0 !== ED ? ED : null;
+         HU = null !== (pU = null === dU || void 0 === dU || null === (aU = dU.mine) || void 0 === aU ? void 0 : aU.rank) && void 0 !== pU ? pU : null;
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5516` → after: `L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5578) · [Before (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5516)

```diff
-                 text: mD.best > 0 ? `${mD.best.toLocaleString()} M` : "SET A BEST!",
+                 text: cU.best > 0 ? `${cU.best.toLocaleString()} M` : "SET A BEST!",
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5563` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5625) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5563)

```diff
-       const TD = null !== (ED = mD.play) && void 0 !== ED ? ED : null,
+       const dU = null !== (pU = cU.play) && void 0 !== pU ? pU : null,
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5643` → after: `L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5705) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5643)

```diff
-         children: [vD ? uD : sD(!0), (0, Dk.jsxs)("div", {
+         children: [HU ? vU : hU(!0), (0, xX.jsxs)("div", {
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5656` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5718) · [Before (L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5656)

```diff
-       const mD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.rows.slice(0, 3)) && void 0 !== ED ? ED : [],
+       const cU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.rows.slice(0, 3)) && void 0 !== pU ? pU : [],
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5681` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5743) · [Before (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5681)

```diff
-             className: `CdTodayRow${1===DD.rank?" CdTodayFirst":""}${DD.rank<=3?` CdTodayRank${DD.rank}`:""}${DD.me?" CdTodayMe":""}`,
+             className: `CdTodayRow${1===UU.rank?" CdTodayFirst":""}${UU.rank<=3?` CdTodayRank${UU.rank}`:""}${UU.me?" CdTodayMe":""}`,
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5693` → after: `L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5755) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5693)

```diff
-             className: "CdTodayRow CdTodayMe" + (aD.mine && aD.mine.rank <= 3 ? ` CdTodayRank${aD.mine.rank}` : ""),
+             className: "CdTodayRow CdTodayMe" + (aU.mine && aU.mine.rank <= 3 ? ` CdTodayRank${aU.mine.rank}` : ""),
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5702` → after: `L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5764) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5702)

```diff
-               children: aD.mine ? `${aD.mine.metres.toLocaleString()} m` : "no run yet"
+               children: aU.mine ? `${aU.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5722` → after: `L5784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5784) · [Before (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5722)

```diff
-         className: `CdQuest${aD?" CdQuestDaily":""}${mD?" CdQuestDone":""}${cD?" CdQuestExtra":""}`,
+         className: `CdQuest${aU?" CdQuestDaily":""}${cU?" CdQuestDone":""}${EU?" CdQuestExtra":""}`,
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5755` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5817) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5755)

```diff
-           backgroundImage: `url(${cD})`
+           backgroundImage: `url(${EU})`
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5802` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5878) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5802)

```diff
-                 animationDelay: `${Kk[ED]}ms`
+                 animationDelay: `${Hd[pU]}ms`
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5807` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5883) · [Before (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5807)

```diff
-                 "--at": `${mD}ms`
+                 "--at": `${cU}ms`
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5818` → after: `L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5894) · [Before (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5818)

```diff
-                   animationDelay: `${mD}ms`
+                   animationDelay: `${cU}ms`
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5826-L5828` → after: `L5902-L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5902-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5902-L5904) · [Before (L5826-L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5826-L5828)

```diff
-                       "--a": `${aD}deg`,
-                       "--d": `${cD}em`,
-                       "--r": `${kD}deg`,
+                       "--a": `${aU}deg`,
+                       "--d": `${EU}em`,
+                       "--r": `${XU}deg`,
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5830` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5906) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5830)

```diff
-                       animationDelay: `${mD+ED%3*40}ms`
+                       animationDelay: `${cU+pU%3*40}ms`
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5846-L5850` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5922) · [Before (L5846-L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5846-L5850)

```diff
-       const cD = function(DD) {
-         var ED;
-         const aD = null === (ED = DD.have) || void 0 === ED ? void 0 : ED.match(/^(\d+)\/(\d+)$/);
-         return aD && !DD.got ? Number(aD[2]) - Number(aD[1]) + " TO GO" : null
-       }(ED);
+       const EU = vd(pU);
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5855` → after: `L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5927) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5855)

```diff
-           "--land": `${Kk[aD]+Hk}ms`
+           "--land": `${Hd[aU]+sd}ms`
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5886` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5958) · [Before (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5886)

```diff
-       const vD = mD.stars >= 3 && null !== (ED = mD.maxed) && void 0 !== ED ? ED : null,
+       const HU = cU.stars >= 3 && null !== (pU = cU.maxed) && void 0 !== pU ? pU : null,
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5888-L5894` → after: `L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5960) · [Before (L5888-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5888-L5894)

```diff
-         sD = function(DD, ED) {
-           const aD = (0, yD.useRef)(0);
-           return (cD, mD) => {
-             const kD = Math.floor(Math.max(0, cD) / 130);
-             mD > 0 && mD < 1 && kD > aD.current && DD > 0 && (aD.current = kD, ED.sound("rpgHandleCoins1", .22, 1 + .05 * kD))
-           }
-         }(mD.coins, TD),
+         hU = Ad(cU.coins, dU),
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5915` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5981) · [Before (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5915)

```diff
-         className: `CdResult CdFin${vD?" CdStarsMaxed":""}${"new"===vD?" CdResultMaxed":""}`,
+         className: `CdResult CdFin${HU?" CdStarsMaxed":""}${"new"===HU?" CdResultMaxed":""}`,
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5918` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5984) · [Before (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5918)

```diff
-           "--badge": `${Qk}ms`
+           "--badge": `${hd}ms`
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5944` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6010) · [Before (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5944)

```diff
-             animationDelay: `${FD}ms`
+             animationDelay: `${KU}ms`
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5957` → after: `L6023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6023) · [Before (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5957)

```diff
-                   animationDelay: `${Qk}ms`
+                   animationDelay: `${hd}ms`
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6125` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6191) · [Before (L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6125)

```diff
-             text: null !== (ED = null !== (aD = null === (cD = kD.gate) || void 0 === cD ? void 0 : cD.head) && void 0 !== aD ? aD : kD.head) && void 0 !== ED ? ED : vD.text,
+             text: null !== (pU = null !== (aU = null === (EU = XU.gate) || void 0 === EU ? void 0 : EU.head) && void 0 !== aU ? aU : XU.head) && void 0 !== pU ? pU : HU.text,
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6134` → after: `L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6200) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6134)

```diff
-               text: `${kD.metres.toLocaleString()}`,
+               text: `${XU.metres.toLocaleString()}`,
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6197` → after: `L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6263) · [Before (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6197)

```diff
-                 TD.press(`gate:${null!==(DD=null===(ED=kD.gate)||void 0===ED?void 0:ED.fix.id)&&void 0!==DD?DD:""}`)
+                 dU.press(`gate:${null!==(UU=null===(pU=XU.gate)||void 0===pU?void 0:pU.fix.id)&&void 0!==UU?UU:""}`)
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6272` → after: `L6338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6338) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6272)

```diff
-             else if (fk.has(cD.code)) cD.repeat || aD.press(`warn:${ED.choices[kD.current].id}`);
+             else if (Wd.has(EU.code)) EU.repeat || aU.press(`warn:${pU.choices[XU.current].id}`);
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6313` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6379) · [Before (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6313)

```diff
-                   aD.press(`warn:${DD.id}`)
+                   aU.press(`warn:${UU.id}`)
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6342` → after: `L6408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6408) · [Before (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6342)

```diff
-       return `rgb(${Math.round((aD>>16&255)*ED)}, ${Math.round((aD>>8&255)*ED)}, ${Math.round((255&aD)*ED)})`
+       return `rgb(${Math.round((aU>>16&255)*pU)}, ${Math.round((aU>>8&255)*pU)}, ${Math.round((255&aU)*pU)})`
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6352` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6418) · [Before (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6352)

```diff
-         Iy: vD
+         sA: HU
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6357` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6423) · [Before (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6357)

```diff
-           animationDuration: `${cD}s`
+           animationDuration: `${EU}s`
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6367` → after: `L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6433) · [Before (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6367)

```diff
-           "--carDashTilt": `${mD}deg`
+           "--carDashTilt": `${cU}deg`
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6371` → after: `L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6437) · [Before (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6371)

```diff
-           children: void 0 === vD ? nD : (0, Dk.jsx)("div", {
+           children: void 0 === HU ? sU : (0, xX.jsx)("div", {
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6374` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6440) · [Before (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6374)

```diff
-               transform: `rotateY(${vD}deg)`
+               transform: `rotateY(${HU}deg)`
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6388` → after: `L6454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6454) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6388)

```diff
-         transform: `translate3d(${cD*aD}px, ${-mD*aD}px, ${kD*aD}px)`
+         transform: `translate3d(${EU*aU}px, ${-cU*aU}px, ${XU*aU}px)`
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6390-L6391` → after: `L6456-L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6456-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6456-L6457) · [Before (L6390-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6390-L6391)

```diff
-         width: `${DD}px`,
-         height: `${aD}px`,
+         width: `${UU}px`,
+         height: `${aU}px`,
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6401` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6467) · [Before (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6401)

```diff
-           style: ID(TD, vD, `translateZ(${nD/2}px)`, Yk)
+           style: DU(dU, HU, `translateZ(${sU/2}px)`, Rd)
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6403` → after: `L6469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6469) · [Before (L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6403)

```diff
-           style: ID(TD, vD, `rotateY(180deg) translateZ(${nD/2}px)`, Uk)
+           style: DU(dU, HU, `rotateY(180deg) translateZ(${sU/2}px)`, Fd)
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6405` → after: `L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6471) · [Before (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6405)

```diff
-           style: ID(nD, vD, `rotateY(90deg) translateZ(${TD/2}px)`, pk)
+           style: DU(sU, HU, `rotateY(90deg) translateZ(${dU/2}px)`, Pd)
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6407` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6473) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6407)

```diff
-           style: ID(nD, vD, `rotateY(-90deg) translateZ(${TD/2}px)`, gk)
+           style: DU(sU, HU, `rotateY(-90deg) translateZ(${dU/2}px)`, Id)
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6409` → after: `L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6475) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6409)

```diff
-           style: ID(TD, nD, `rotateX(90deg) translateZ(${vD/2}px)`, hk)
+           style: DU(dU, sU, `rotateX(90deg) translateZ(${HU/2}px)`, ld)
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6411` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6477) · [Before (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6411)

```diff
-           style: ID(TD, nD, `rotateX(-90deg) translateZ(${vD/2}px)`, Zk)
+           style: DU(dU, sU, `rotateX(-90deg) translateZ(${HU/2}px)`, Zd)
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6434` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6500) · [Before (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6434)

```diff
-         mD = [cT([0, -3.2, 0], [7, 1, 9], "#33363b"), cT([0, -1.4, 0], [8, 2.6, 10], "#868c94"), cT([-2.6, .9, 0], [3.2, 2, 9.4], ED), cT([2.6, .9, 0], [3.2, 2, 9.4], ED), cT([0, 1.2, 0], [2, 2.4, 8], aD), cT([0, 3, .6], [3.6, 1.4, DD >= 3 ? 5.4 : 4], DD >= 3 ? ED : "#2b2e33"), c … [truncated]
+         cU = [Nd([0, -3.2, 0], [7, 1, 9], "#33363b"), Nd([0, -1.4, 0], [8, 2.6, 10], "#868c94"), Nd([-2.6, .9, 0], [3.2, 2, 9.4], pU), Nd([2.6, .9, 0], [3.2, 2, 9.4], pU), Nd([0, 1.2, 0], [2, 2.4, 8], aU), Nd([0, 3, .6], [3.6, 1.4, UU >= 3 ? 5.4 : 4], UU >= 3 ? pU : "#2b2e33"), N … [truncated]
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6467` → after: `L6533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6533) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6467)

```diff
-                 text: `${ED.index+1}/${ED.total}`,
+                 text: `${pU.index+1}/${pU.total}`,
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6642` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6708) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6642)

```diff
-         className: `CdUpgrade CdUpgrade-${ED}`,
+         className: `CdUpgrade CdUpgrade-${pU}`,
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6650` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6716) · [Before (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6650)

```diff
-             Iy: "speed" === ED ? void 0 : -58,
+             sA: "speed" === pU ? void 0 : -58,
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6768` → after: `L6834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6834) · [Before (L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6768)

```diff
-                 children: [(0, Dk.jsx)(yT, {}), " ", aD.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(ED=aD.needs)&&void 0!==ED?ED:aD.index} FIRST`]
+                 children: [(0, xX.jsx)(yd, {}), " ", aU.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(pU=aU.needs)&&void 0!==pU?pU:aU.index} FIRST`]
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6782` → after: `L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6848) · [Before (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6782)

```diff
-             const kD = (null !== (mD = aD.stripStart) && void 0 !== mD ? mD : 0) + ED;
+             const XU = (null !== (cU = aU.stripStart) && void 0 !== cU ? cU : 0) + pU;
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6784` → after: `L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6850) · [Before (L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6784)

```diff
-               className: `CdLevelTile${kD===aD.index?" Current":""}${DD.open?"":" Locked"}${DD.open&&DD.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${XU===aU.index?" Current":""}${UU.open?"":" Locked"}${UU.open&&UU.stars>=3?" Maxed":""}`,
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6899-L6901` → after: `L6965-L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6965-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6965-L6967) · [Before (L6899-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6899-L6901)

```diff
-               mD.current.style.left = nD(ID), kD.current.style.left = nD(uD + ED.fix), "catch" === ED.phase ? (aD = "Coming", sD = "TRAIN COMING!") : ID > ED.zc + 2 ? (aD = "Won", sD = "YOU BEAT IT!") : DD >= 0 ? (aD = "Lead", sD = `YOU LEAD ${DD} m`) : (aD = "Behind", sD = `TRAI … [truncated]
-               const yD = `${aD}:${sD}`;
-               yD !== vD && (vD = yD, cD.current.className = `CdFreight CdFreight${aD}`, TD.current.textContent = sD)
+               cU.current.style.left = sU(DU), XU.current.style.left = sU(vU + pU.fix), "catch" === pU.phase ? (aU = "Coming", hU = "TRAIN COMING!") : DU > pU.zc + 2 ? (aU = "Won", hU = "YOU BEAT IT!") : UU >= 0 ? (aU = "Lead", hU = `YOU LEAD ${UU} m`) : (aU = "Behind", hU = `TRAI … [truncated]
+               const AU = `${aU}:${hU}`;
+               AU !== HU && (HU = AU, EU.current.className = `CdFreight CdFreight${aU}`, dU.current.textContent = hU)
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6984-L6988` → after: `L7056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7056) · [Before (L6984-L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6984-L6988)

```diff
-             TD(null === cD ? null : function(DD, ED) {
-               let aD = 0;
-               for (let cD = 1; cD < FT.length; cD++) Math.abs(DD - ED - FT[cD]) < Math.abs(DD - ED - FT[aD]) && (aD = cD);
-               return aD
-             }(cD, ED.centreX));
+             dU(null === EU ? null : md(EU, pU.centreX));
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7006` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7074) · [Before (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7006)

```diff
-         className: `CdLanes${uD?` CdLanes-${uD}`:""}${cD?" CdLanesOut":""}`,
+         className: `CdLanes${vU?` CdLanes-${vU}`:""}${EU?" CdLanesOut":""}`,
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7011` → after: `L7079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7079) · [Before (L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7011)

```diff
-               className: `CdLanePip${aD}${DD===kD?" CdLaneMe":""}`
+               className: `CdLanePip${aU}${UU===XU?" CdLaneMe":""}`
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7118` → after: `L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7186) · [Before (L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7118)

```diff
-                 keyLabel: `${cD+1}`,
+                 keyLabel: `${EU+1}`,
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7154` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222) · [Before (L7154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7154)

```diff
-         className: `CdUpgrade CdPerk-${ED.id}`,
+         className: `CdUpgrade CdPerk-${pU.id}`,
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7166` → after: `L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7234) · [Before (L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7166)

```diff
-                 rotate: `${ID.tilt}deg`
+                 rotate: `${DU.tilt}deg`
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7181` → after: `L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7249) · [Before (L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7181)

```diff
-             children: ED.next ? `Next: ${ED.next}` : ED.now
+             children: pU.next ? `Next: ${pU.next}` : pU.now
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7206-L7207` → after: `L7274-L7275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7274-L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7274-L7275) · [Before (L7206-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7206-L7207)

```diff
-     var MT = aD(85),
-       AT = aD(25);
+     var cH = aU(89),
+       XH = aU(28);
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7218` → after: `L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7286) · [Before (L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7218)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(ED=aD.step)&&void 0!==ED?ED:0}${cD?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(pU=aU.step)&&void 0!==pU?pU:0}${EU?" CdCopPulse-quiet":""}`,
```
