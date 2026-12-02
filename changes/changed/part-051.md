# Changed — Bundle Modifications Report (Part 051 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `51 / 134` (**330** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 050](part-050.md) · [Part 052 →](part-052.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (268 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 182. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2066-L2067` → after: `L14004-L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14004-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14004-L14076) · [Before (L2066-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2066-L2067)

```diff
-       addAtIndex(FF, jF) {
-         return this._m[FF] += jF, this.markAsUpdated(), this
+     }
+     async function KI(VV, XV, PV) {
+       const fV = {
+         fflateUrl: "https://unpkg.com/fflate@0.8.2",
+         includeAnchoringProperties: !0,
+         anchoringType: "plane",
+         planeAnchoringAlignment: "horizontal",
+         modelFileName: "model.usda",
+         precision: 5,
+         exportCamera: !1,
+         cameraSensorWidth: 35,
+         ...XV
+       };
+       "undefined" === typeof fflate && await pV.Tools.LoadScriptAsync(fV.fflateUrl);
+       const IV = {};
+       IV[fV.modelFileName] = null;
+ ... (57 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2069-L2070` → after: `L14078-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14078-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14078-L14092) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2069-L2070)

```diff
-       multiplyAtIndex(FF, jF) {
-         return this._m[FF] *= jF, this.markAsUpdated(), this
+       let ZV = 0;
+       for (const tV in IV) {
+         const VV = IV[tV];
+         if (!VV) continue;
+         ZV += 34 + tV.length;
+         const XV = 63 & ZV;
+         if (4 !== XV) {
+           const PV = new Uint8Array(64 - XV);
+           IV[tV] = [VV, {
+             extra: {
+               12345: PV
+             }
+           }]
+         }
+         ZV = VV.length
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2072-L2073` → after: `L14094-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14094-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14094-L14143) · [Before (L2072-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2072-L2073)

```diff
-       setTranslationFromFloats(FF, jF, pF) {
-         return this._m[12] = FF, this._m[13] = jF, this._m[14] = pF, this.markAsUpdated(), this
+       return fflate.zipSync(IV, {
+         level: 0
+       })
+     }
+     var rI = PV(44205);
+     class WI {
+       static Export(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           PV = arguments.length > 2 ? arguments[2] : void 0;
+         if (!VV || 0 === VV.bones.length) throw new Error("Invalid or empty skeleton provided");
+         let tV = XV;
+         XV && 0 !== XV.length || (tV = VV.animations.map((VV => VV.name)));
+         let pV = null;
+         for (const jV of tV) {
+           const XV = VV.getAnimationRange(jV);
+           XV && (pV = pV ? new rI.e("animation-range", Math.min(pV.from, XV.from), Math.max(pV.to, XV.to)) : XV)
+ ... (34 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2075-L2076` → after: `L14145-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14145-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14145-L14162) · [Before (L2075-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2075-L2076)

```diff
-       addTranslationFromFloats(FF, jF, pF) {
-         return this._m[12] += FF, this._m[13] += jF, this._m[14] += pF, this.markAsUpdated(), this
+       static _ExportHierarchy(VV, XV) {
+         let PV = "";
+         const tV = "    ".repeat(XV);
+         for (const pV of VV) {
+           const VV = pV.bone;
+           if (this._IsEndSite(pV)) {
+             PV += `${tV}End Site\n`, PV += `${tV}{\n`;
+             const XV = this._GetBoneOffset(VV);
+             PV += `${tV}    OFFSET ${XV.x.toFixed(6)} ${XV.y.toFixed(6)} ${XV.z.toFixed(6)}\n`, PV += `${tV}}\n`
+           } else {
+             PV += `${0===XV?"ROOT":`${tV}JOINT`} ${VV.name}\n`, PV += `${tV}{\n`;
+             const fV = this._GetBoneOffset(VV);
+             PV += `${tV}    OFFSET ${fV.x.toFixed(6)} ${fV.y.toFixed(6)} ${fV.z.toFixed(6)}\n`;
+             const IV = [];
+             pV.hasPositionChannels && IV.push("Xposition", "Yposition", "Zposition"), pV.hasRotationChannels && IV.push("Zrotation", "Xrotation", "Yrotation"), IV.length > 0 && (PV += `${tV}    CHANNELS ${IV.length} ${IV.join(" ")}\n`), pV.children.length > 0 && (PV += this._Expo … [truncated]
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2078-L2079` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14164-L14165) · [Before (L2078-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2078-L2079)

```diff
-       setTranslation(FF) {
-         return this.setTranslationFromFloats(FF._x, FF._y, FF._z)
+       static _IsEndSite(VV) {
+         return 0 === VV.children.length
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2081-L2082` → after: `L14167-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14167-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14167-L14173) · [Before (L2081-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2081-L2082)

```diff
-       getTranslation() {
-         return new gF(this._m[12], this._m[13], this._m[14])
+       static _GetBoneOffset(VV) {
+         try {
+           if (!VV.getParent()) return VV.getRestMatrix().getTranslation();
+           return VV.getLocalMatrix().getTranslation()
+         } catch (XV) {
+           return tV.hL.Zero()
+         }
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2084-L2085` → after: `L14175-L14181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14175-L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14175-L14181) · [Before (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2084-L2085)

```diff
-       getTranslationToRef(FF) {
-         return FF.x = this._m[12], FF.y = this._m[13], FF.z = this._m[14], FF
+       static _ExportMotionData(VV, XV, PV, tV) {
+         let pV = "";
+         for (let fV = 0; fV < XV; fV++) {
+           const XV = [];
+           this._CollectFrameValues(VV, fV + PV, XV, tV), pV += XV.map((VV => VV.toFixed(6))).join(" ") + "\n"
+         }
+         return pV
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2087-L2089` → after: `L14183-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14183-L14196) · [Before (L2087-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2087-L2089)

```diff
-       removeRotationAndScaling() {
-         const FF = this.m;
-         return sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF[12], FF[13], FF[14], FF[15], this), this._updateIdentityStatus(0 === FF[12] && 0 === FF[13] && 0 === FF[14] && 1 === FF[15]), this
+       static _CollectFrameValues(VV, XV, PV, tV) {
+         for (const pV of VV)
+           if (!this._IsEndSite(pV)) {
+             if (pV.hasPositionChannels) {
+               const VV = this._GetPositionAtFrameIndex(pV.positionKeys, XV);
+               PV.push(VV.x, VV.y, VV.z)
+             }
+             if (pV.hasRotationChannels) {
+               const VV = this._GetRotationAtFrameIndex(pV.rotationKeys, XV),
+                 tV = this._QuaternionToEuler(VV);
+               PV.push(tV.z, tV.x, tV.y)
+             }
+             pV.children.length > 0 && this._CollectFrameValues(pV.children, XV, PV, tV)
+           }
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2091-L2094` → after: `L14198-L14200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14198-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14198-L14200) · [Before (L2091-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2091-L2094)

```diff
-       wT(FF) {
-         FF.copyToArray(this._m);
-         const jF = FF;
-         return this.updateFlag = jF.updateFlag, this._updateIdentityStatus(jF._isIdentity, jF._isIdentityDirty, jF._isIdentity3x2, jF._isIdentity3x2Dirty), this
+       static _GetPositionAtFrameIndex(VV, XV) {
+         if (0 === VV.length) return tV.hL.Zero();
+         return VV[Math.max(0, Math.min(XV, VV.length - 1))].value.clone()
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2096-L2098` → after: `L14202-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14202-L14204) · [Before (L2096-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2096-L2098)

```diff
-       copyToArray(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return (0, KF.e)(this, FF, jF), this
+       static _GetRotationAtFrameIndex(VV, XV) {
+         if (0 === VV.length) return tV.Quaternion.Identity();
+         return VV[Math.max(0, Math.min(XV, VV.length - 1))].value.clone()
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2100-L2102` → after: `L14206-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14206-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14206-L14212) · [Before (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2100-L2102)

```diff
-       multiply(FF) {
-         const jF = new sF;
-         return this.multiplyToRef(FF, jF), jF
+       static _QuaternionToEuler(VV) {
+         const XV = new tV.Matrix;
+         VV.toRotationMatrix(XV);
+         const PV = XV.m;
+         let fV, IV, SV;
+         const gV = Math.sqrt(PV[0] * PV[0] + PV[1] * PV[1]);
+         return gV > iP.e ? (fV = Math.atan2(PV[6], PV[10]), IV = Math.atan2(-PV[2], gV), SV = Math.atan2(PV[1], PV[0])) : (fV = Math.atan2(-PV[9], PV[5]), IV = Math.atan2(-PV[2], gV), SV = 0), new tV.hL(pV.Tools.ToDegrees(fV), pV.Tools.ToDegrees(IV), pV.Tools.ToDegrees(SV))
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2104-L2108` → after: `L14214-L14228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14214-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14214-L14228) · [Before (L2104-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2104-L2108)

```diff
-       multiplyInPlace(FF) {
-         const jF = this._m,
-           pF = FF.m;
-         for (let HF = 0; HF < 16; HF++) jF[HF] *= pF[HF];
-         return this.markAsUpdated(), this
+     }
+ 
+     function dI(VV) {
+       return "string" === typeof VV?.name
+     }
+     const aI = Symbol("__xml:meta$__"),
+       iI = Symbol("__xml:name$__");
+ 
+     function zI(VV, XV) {
+       Object.prototype.hasOwnProperty.call(VV.metadata, aI) || (VV.metadata[aI] = []), VV.metadata[aI].push(XV)
+     }
+ 
+     function uI(VV) {
+       return (XV, PV) => {
+         XV[iI] = VV
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2110-L2113` → after: `L14230-L14294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14230-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14230-L14294) · [Before (L2110-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2110-L2113)

```diff
-       multiplyByFloats() {
-         const FF = this._m;
-         for (let jF = 0; jF < 16; jF++) FF[jF] *= jF < 0 || arguments.length <= jF ? void 0 : arguments[jF];
-         return this.markAsUpdated(), this
+     }
+ 
+     function vI() {
+       return (VV, XV) => zI(XV, {
+         kind: "none",
+         prop: String(XV.name),
+         ignore: !0
+       })
+     }
+ 
+     function DI(VV) {
+       return (XV, PV) => zI(PV, {
+         kind: "attr",
+         prop: String(PV.name),
+         ...VV
+       })
+ ... (49 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2115-L2188` → after: `L14296-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14296-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14296-L14322) · [Before (L2115-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2115-L2188)

```diff
-       multiplyByFloatsToRef() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         const HF = jF.pop(),
-           oF = this._m,
-           vF = HF._m,
-           WF = jF;
-         for (let tF = 0; tF < 16; tF++) vF[tF] = oF[tF] * WF[tF];
-         return HF.markAsUpdated(), HF
-       }
-       multiplyToRef(FF, jF) {
-         return this._isIdentity ? (jF.wT(FF), jF) : FF._isIdentity ? (jF.wT(this), jF) : (this.multiplyToArray(FF, jF._m, 0), jF.markAsUpdated(), jF)
-       }
-       multiplyToArray(FF, jF, pF) {
-         return (0, KF.p)(this, FF, jF, pF), this
-       }
-       divide(FF) {
- ... (58 more removed lines; see GitHub link above)
+     }
+ 
+     function GI(VV, XV) {
+       return XV ? `${XV}:${VV}` : VV
+     }
+     const JI = Object.freeze({
+         eps: 1e-6,
+         maxDecimalsCap: 15,
+         trimTrailingZeros: !0,
+         allowScientific: !1,
+         snapNearZero: !0
+       }),
+       NI = Object.freeze({
+         number: JI
+       });
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2190-L2196` → after: `L14324-L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14324-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14324-L14328) · [Before (L2190-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2190-L2196)

```diff
-       equalsWithEpsilon(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const pF = this._m,
-           HF = FF.m;
-         for (let oF = 0; oF < 16; oF++)
-           if (!(0, tF.WithinEpsilon)(pF[oF], HF[oF], jF)) return !1;
-         return !0
+     }
+ 
+     function MI(VV) {
+       return {
+         number: RI(VV?.number)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2198-L2202` → after: `L14330-L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14330-L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14330-L14347) · [Before (L2198-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2198-L2202)

```diff
-       wKF() {
-         const FF = this._m;
-         for (let jF = 0; jF < 16; jF++)
-           if (FF[jF] != (jF < 0 || arguments.length <= jF ? void 0 : arguments[jF])) return !1;
-         return !0
+     }
+     class AI {
+       constructor(VV) {
+         if (this.o = VV, this._o = VV.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(VV) {
+         if (!Number.isFinite(VV)) throw new Error(`Cannot format non-finite number: ${VV}`);
+         const XV = this._o,
+           PV = this._clampInt(XV.maxDecimalsCap ?? 15, 0, 20),
+           tV = XV.trimTrailingZeros ?? !0,
+           pV = XV.snapNearZero ?? !0,
+           fV = XV.zeroThreshold ?? XV.eps,
+           IV = 1 / XV.eps;
+         let SV, gV = Math.round(VV * IV) / IV;
+         if (Object.is(gV, -0) && (gV = 0), pV && Math.abs(gV) <= fV && (gV = 0), SV = void 0 !== XV.fixedDecimals ? this._clampInt(XV.fixedDecimals, 0, PV) : this._clampInt(Math.ceil(-Math.log10(XV.eps)), 0, PV), XV.allowScientific, 0 === SV) return String(Math.trunc(gV));
+         let jV = gV.toFixed(SV);
+ ... (2 more added lines; see GitHub link above)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2204-L2205` → after: `L14349-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14349-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14349-L14350) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2204-L2205)

```diff
-       floor() {
-         return this.floorToRef(new sF)
+       _clampInt(VV, XV, PV) {
+         return Number.isFinite(VV) ? (VV = Math.trunc(VV), Math.max(XV, Math.min(PV, VV))) : XV
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2207-L2211` → after: `L14352-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14352-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14352-L14371) · [Before (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2207-L2211)

```diff
-       floorToRef(FF) {
-         const jF = this._m,
-           pF = FF._m;
-         for (let HF = 0; HF < 16; HF++) pF[HF] = Math.floor(jF[HF]);
-         return FF.markAsUpdated(), FF
+     }
+ 
+     function yI(VV) {
+       return VV instanceof Date
+     }
+ 
+     function xI(VV) {
+       return "string" === typeof VV
+     }
+ 
+     function HI(VV) {
+       return "string" === typeof VV || "number" === typeof VV || "boolean" === typeof VV || "bigint" === typeof VV || yI(VV)
+     }
+ 
+     function mI(VV) {
+       return "number" === typeof VV || "boolean" === typeof VV || "bigint" === typeof VV || yI(VV)
+ ... (4 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2213-L2214` → after: `L14373-L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14373-L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14373-L14376) · [Before (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2213-L2214)

```diff
-       fract() {
-         return this.fractToRef(new sF)
+       withNamespace() {
+         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
+         for (const tV of XV) this._assignNamespace(tV);
+         return this
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2216-L2220` → after: `L14378-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14378-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14378-L14403) · [Before (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2216-L2220)

```diff
-       fractToRef(FF) {
-         const jF = this._m,
-           pF = FF._m;
-         for (let HF = 0; HF < 16; HF++) pF[HF] = jF[HF] - Math.floor(jF[HF]);
-         return FF.markAsUpdated(), FF
+       serialize(VV, XV) {
+         if (!(XV = XV ?? oI(VV))) throw new Error("can not find name for given object");
+         const PV = qI(XV);
+         PV.ns && this._assignNamespace(PV.ns, "xmlns"), this._gatherNamespaces(VV, new WeakSet);
+         const tV = this._builder.ele(null, PV.name);
+         for (const [pV, fV] of Array.from(this._ns.entries())) tV.att("xmlns", fV, pV);
+         this._writeObjectContent(tV, VV, (new WeakSet).add(VV)), this._builder.end()
+       }
+       _writeObject(VV, XV, PV) {
+         if (PV.has(XV)) return;
+         if (PV.add(XV), Array.isArray(XV)) {
+           for (const tV of XV) mI(tV) || (xI(tV) ? this._builder.text(tV) : this._writeObject(VV, tV, PV));
+           return
+         }
+         const tV = oI(XV);
+         if (!tV) return;
+ ... (10 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2222-L2224` → after: `L14405-L14441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14405-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14405-L14441) · [Before (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2222-L2224)

```diff
-       clone() {
-         const FF = new sF;
-         return FF.wT(this), FF
+       _writeObjectContent(VV, XV, PV) {
+         const tV = QI(XV) ?? [],
+           pV = new Map;
+         for (const IV of tV) {
+           const VV = pV.get(IV.prop) ?? [];
+           VV.push(IV), pV.set(IV.prop, VV)
+         }
+         const fV = Object.keys(XV).sort(((VV, XV) => {
+           const PV = (pV.get(VV) ?? []).some((VV => "attr" === VV.kind));
+           return PV === (pV.get(XV) ?? []).some((VV => "attr" === VV.kind)) ? 0 : PV ? -1 : 1
+         }));
+         for (const IV of fV) {
+           const tV = XV[IV];
+           if (null === tV || void 0 === tV) continue;
+           const fV = pV.get(IV);
+           if (fV) {
+ ... (21 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2226-L2227` → after: `L14443-L14478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14443-L14478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14443-L14478) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2226-L2227)

```diff
-       getClassName() {
-         return "Matrix"
+       _gatherNamespaces(VV, XV) {
+         if (XV.has(VV)) return;
+         if (XV.add(VV), Array.isArray(VV)) {
+           for (const PV of VV) HI(PV) || this._gatherNamespaces(PV, XV);
+           return
+         }
+         const PV = oI(VV);
+         PV && this._assignNamespace(PV);
+         const tV = QI(VV) ?? [],
+           pV = new Map;
+         for (const IV of tV) {
+           const VV = pV.get(IV.prop) ?? [];
+           VV.push(IV), pV.set(IV.prop, VV)
+         }
+         const fV = [];
+         for (const IV of Object.keys(VV)) {
+ ... (20 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2229-L2231` → after: `L14480-L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14480-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14480-L14489) · [Before (L2229-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2229-L2231)

```diff
-       getHashCode() {
-         let FF = CF(this._m[0]);
-         for (let jF = 1; jF < 16; jF++) FF = 397 * FF ^ CF(this._m[jF]);
+       _buildNsPrefix(VV) {
+         let XV, PV = !1;
+         do {
+           XV = "ns" + this._prefixCount++;
+           for (const VV of Array.from(this._ns.values()))
+             if (VV === XV) {
+               PV = !0;
+               break
+             }
+         } while (PV);
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2234-L2247` → after: `L14492-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14492-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14492-L14519) · [Before (L2234-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2234-L2247)

```diff
-       decomposeToTransformNode(FF) {
-         return FF.rotationQuaternion = FF.rotationQuaternion || new lF, this.decompose(FF.Xq, FF.rotationQuaternion, FF.position)
-       }
-       decompose(FF, jF, pF, HF) {
-         let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return pF && pF.OjF(0), FF && FF.OjF(1), jF && jF.FpF(0, 0, 0, 1), !0;
-         const vF = this._m;
-         if (pF && pF.FpF(vF[12], vF[13], vF[14]), (FF = FF || ZF.wl[0]).x = Math.sqrt(vF[0] * vF[0] + vF[1] * vF[1] + vF[2] * vF[2]), FF.y = Math.sqrt(vF[4] * vF[4] + vF[5] * vF[5] + vF[6] * vF[6]), FF.z = Math.sqrt(vF[8] * vF[8] + vF[9] * vF[9] + vF[10] * vF[10]), HF) {
-           const jF = (oF ? HF.absoluteScaling.x : HF.Xq.x) < 0 ? -1 : 1,
-             pF = (oF ? HF.absoluteScaling.y : HF.Xq.y) < 0 ? -1 : 1,
-             vF = (oF ? HF.absoluteScaling.z : HF.Xq.z) < 0 ? -1 : 1;
-           FF.x *= jF, FF.y *= pF, FF.z *= vF
-         } else this.determinant() <= 0 && (FF.y *= -1);
-         if (0 === FF._x || 0 === FF._y || 0 === FF._z) return jF && jF.FpF(0, 0, 0, 1), !1;
+     }
+     class XS {}
+     var PS;
+     XS.OpenTag = "<", XS.CloseTag = ">", XS.Slash = "/", XS.Question = "?", XS.Quote = '"', XS.Equal = "=", XS.Space = " ", XS.Semicolon = ":", XS.Dec = "<?xml", XS.Xml = "xml", XS.Xmlns = "xmlns", XS.Xsi = "xsi", XS.VersionKeyword = "version", XS.EncodingKeyword = "encoding", XS … [truncated]
+       function(VV) {
+         VV[VV.Declaration = 0] = "Declaration", VV[VV.Tag = 1] = "Tag", VV[VV.Attribute = 2] = "Attribute", VV[VV.Text = 3] = "Text"
+       }(PS || (PS = {}));
+     class tS {
+       constructor(VV) {
+         this._ctxStack = [], this._d = 0, this._w = VV
+       }
+       dec(VV, XV, PV) {
+         return this._w.write(XS.Dec), this._writeAttStr(XS.VersionKeyword, VV), XV && this._writeAttStr(XS.EncodingKeyword, XV), void 0 !== PV && this._writeAttStr(XS.StandaloneKeyword, PV ? "yes" : "no"), this._w.write(XS.Question, XS.CloseTag), this
+       }
+       att(VV, XV, PV) {
+         const tV = this._peekContext();
+ ... (12 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2249-L2252` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14521) · [Before (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2249-L2252)

```diff
-           const pF = 1 / FF._x,
-             HF = 1 / FF._y,
-             oF = 1 / FF._z;
-           sF.FromValuesToRef(vF[0] * pF, vF[1] * pF, vF[2] * pF, 0, vF[4] * HF, vF[5] * HF, vF[6] * HF, 0, vF[8] * oF, vF[9] * oF, vF[10] * oF, 0, 0, 0, 0, 1, ZF.Matrix[0]), lF.FromRotationMatrixToRef(ZF.Matrix[0], jF)
+           pV = `${this._ensurePrefixDeclared(tV,VV)}:${XV}`
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2254` → after: `L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14523) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2254)

```diff
-         return !0
+         return tV.lastToken = PS.Attribute, this._writeAttStr(pV, PV), this
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2256-L2264` → after: `L14525-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14525-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14525-L14590) · [Before (L2256-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2256-L2264)

```diff
-       getRow(FF) {
-         if (FF < 0 || FF > 3) return null;
-         const jF = 4 * FF;
-         return new iF(this._m[jF + 0], this._m[jF + 1], this._m[jF + 2], this._m[jF + 3])
-       }
-       getRowToRef(FF, jF) {
-         if (FF >= 0 && FF <= 3) {
-           const pF = 4 * FF;
-           jF.x = this._m[pF + 0], jF.y = this._m[pF + 1], jF.z = this._m[pF + 2], jF.w = this._m[pF + 3]
+       ele(VV, XV) {
+         const PV = this._peekContext();
+         PV && this._closeOpenTagIfNeeded(PV);
+         let tV = XV;
+         if (VV) {
+           tV = `${this._lookupPrefix(VV)??VV}:${XV}`
+         }
+         return this._pushContext(tV, ++this._d), this._w.write(XS.OpenTag, tV), this
+       }
+       text(VV) {
+         const XV = this._peekContext();
+         if (!XV) throw new Error("text() without open element");
+         return this._closeOpenTagIfNeeded(XV), XV.lastToken = PS.Text, this._w.write(this._escText(VV)), this
+       }
+       end() {
+         const VV = this._popContext();
+ ... (50 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2291-L2293` → after: `L14593-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14593-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14593-L14598) · [Before (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2291-L2293)

```diff
-       scaleAndAddToRef(FF, jF) {
-         for (let pF = 0; pF < 16; pF++) jF._m[pF] += this._m[pF] * FF;
-         return jF.markAsUpdated(), jF
+       _ensurePrefixDeclared(VV, XV) {
+         const PV = this._lookupPrefix(XV);
+         if (PV) return PV;
+         if (VV.closed) throw new Error(`can not declare namespace after start tag closed for <${VV.name}>`);
+         const tV = this._allocPrefix(VV);
+         return this._writeAttStr(`${XS.Xmlns}:${tV}`, XV), this._registerNamespace(VV, tV, XV), tV
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2295-L2298` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14600-L14601) · [Before (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2295-L2298)

```diff
-       scaleInPlace(FF) {
-         const jF = this._m;
-         for (let pF = 0; pF < 16; pF++) jF[pF] *= FF;
-         return this.markAsUpdated(), this
+       _closeOpenTagIfNeeded(VV) {
+         VV.closed || (this._w.write(XS.CloseTag), VV.closed = !0)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2300-L2304` → after: `L14603-L14606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14603-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14603-L14606) · [Before (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2300-L2304)

```diff
-       toNormalMatrix(FF) {
-         const jF = ZF.Matrix[0];
-         this.invertToRef(jF), jF.transposeToRef(FF);
-         const pF = FF._m;
-         return sF.FromValuesToRef(pF[0], pF[1], pF[2], 0, pF[4], pF[5], pF[6], 0, pF[8], pF[9], pF[10], 0, 0, 0, 0, 1, FF), FF
+     }
+     tS.Context = class {
+       constructor(VV, XV) {
+         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = VV, this.depth = XV
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2306-L2308` → after: `L14608-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14608-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14608-L14611) · [Before (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2306-L2308)

```diff
-       getRotationMatrix() {
-         const FF = new sF;
-         return this.getRotationMatrixToRef(FF), FF
+     };
+     class pS {
+       constructor() {
+         this.count = 0, this._chunks = []
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2310-L2317` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14613-L14617) · [Before (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2310-L2317)

```diff
-       getRotationMatrixToRef(FF) {
-         const jF = ZF.wl[0];
-         if (!this.decompose(jF)) return sF.IdentityToRef(FF), FF;
-         const pF = this._m,
-           HF = 1 / jF._x,
-           oF = 1 / jF._y,
-           vF = 1 / jF._z;
-         return sF.FromValuesToRef(pF[0] * HF, pF[1] * HF, pF[2] * HF, 0, pF[4] * oF, pF[5] * oF, pF[6] * oF, 0, pF[8] * vF, pF[9] * vF, pF[10] * vF, 0, 0, 0, 0, 1, FF), FF
+       write() {
+         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
+         if (0 === XV.length) return this;
+         const tV = XV.join("");
+         return this._chunks.push(tV), this.count += tV.length, this
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2319-L2321` → after: `L14619-L14620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14619-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14619-L14620) · [Before (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2319-L2321)

```diff
-       toggleModelMatrixHandInPlace() {
-         const FF = this._m;
-         return FF[2] *= -1, FF[6] *= -1, FF[8] *= -1, FF[9] *= -1, FF[14] *= -1, this.markAsUpdated(), this
+       toString() {
+         return this._chunks.join("")
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2323-L2325` → after: `L14622-L14623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14622-L14623) · [Before (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2323-L2325)

```diff
-       toggleProjectionMatrixHandInPlace() {
-         const FF = this._m;
-         return FF[8] *= -1, FF[9] *= -1, FF[10] *= -1, FF[11] *= -1, this.markAsUpdated(), this
+       clear() {
+         this._chunks = [], this.count = 0
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2327-L2328` → after: `L14625-L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14625-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14625-L14629) · [Before (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2327-L2328)

```diff
-       _convertProjectionToHalfZRangeInPlace() {
-         return this.multiplyToRef(JF, this), this
+     }
+     class fS {
+       constructor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this._sink = VV, this._opts = XV, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2330-L2333` → after: `L14631-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14631-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14631-L14638) · [Before (L2330-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2330-L2333)

```diff
-       static FromArray(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const pF = new sF;
-         return sF.FromArrayToRef(FF, jF, pF), pF
+       write() {
+         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
+         if (0 === XV.length) return this;
+         const tV = XV.join("");
+         if (0 === tV.length) return this;
+         this._pending += tV, this._pendingChars += tV.length;
+         const pV = this._opts.flushChars ?? 65536;
+         return this._pendingChars >= pV && this.flush(), this
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2335-L2337` → after: `L14640-L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14640-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14640-L14643) · [Before (L2335-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2335-L2337)

```diff
-       static FromArrayToRef(FF, jF, pF) {
-         for (let HF = 0; HF < 16; HF++) pF._m[HF] = FF[HF + jF];
-         return pF.markAsUpdated(), pF
+       flush() {
+         if (0 === this._pendingChars) return this;
+         const VV = this._encoder.encode(this._pending);
+         return this._sink.push(VV), this.count += VV.length, this._pending = "", this._pendingChars = 0, this
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2339-L2340` → after: `L14645-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14645-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14645-L14646) · [Before (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2339-L2340)

```diff
-       static FromFloat32ArrayToRefScaled(FF, jF, pF, HF) {
-         return HF._m[0] = FF[0 + jF] * pF, HF._m[1] = FF[1 + jF] * pF, HF._m[2] = FF[2 + jF] * pF, HF._m[3] = FF[3 + jF] * pF, HF._m[4] = FF[4 + jF] * pF, HF._m[5] = FF[5 + jF] * pF, HF._m[6] = FF[6 + jF] * pF, HF._m[7] = FF[7 + jF] * pF, HF._m[8] = FF[8 + jF] * pF, HF._m[9] = FF … [truncated]
+       finish() {
+         this.flush(), this._sink.push(new Uint8Array(0), !0)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2342-L2343` → after: `L14648-L14649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14648-L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14648-L14649) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2342-L2343)

```diff
-       static get IdentityReadOnly() {
-         return sF._IdentityReadOnly
+       clear() {
+         this._pending = "", this._pendingChars = 0, this.count = 0
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2345-L2347` → after: `L14651-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14651-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14651-L14674) · [Before (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2345-L2347)

```diff
-       static FromValuesToRef(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF) {
-         const yF = ZF._m;
-         yF[0] = FF, yF[1] = jF, yF[2] = pF, yF[3] = HF, yF[4] = oF, yF[5] = vF, yF[6] = WF, yF[7] = tF, yF[8] = KF, yF[9] = zF, yF[10] = CF, yF[11] = qF, yF[12] = gF, yF[13] = iF, yF[14] = lF, yF[15] = sF, ZF.markAsUpdated()
+     }
+     const IS = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
+       SS = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
+     var gS, jS;
+     ! function(VV) {
+       VV.micron = "micron", VV.millimeter = "millimeter", VV.centimeter = "centimeter", VV.inch = "inch", VV.foot = "foot", VV.meter = "meter"
+     }(gS || (gS = {})),
+     function(VV) {
+       VV.model = "model", VV.solidsupport = "solidsupport", VV.support = "support", VV.surface = "surface", VV.other = "other"
+     }(jS || (jS = {}));
+     const ZS = "http://schemas.openxmlformats.org/package/2006/content-types",
+       cS = "http://schemas.openxmlformats.org/package/2006/relationships";
+     var bS;
+     ! function(VV) {
+       VV.Relationships = "application/vnd.openxmlformats-package.relationships+xml", VV.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", VV.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", VV.Colors = "application/vnd.ms-package.3dmanufactur … [truncated]
+     }(bS || (bS = {}));
+ ... (8 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2349-L2352` → after: `L14676-L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14676-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14676-L14677) · [Before (L2349-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2349-L2352)

```diff
-       static FromValues(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, ZF) {
-         const yF = new sF,
-           JF = yF._m;
-         return JF[0] = FF, JF[1] = jF, JF[2] = pF, JF[3] = HF, JF[4] = oF, JF[5] = vF, JF[6] = WF, JF[7] = tF, JF[8] = KF, JF[9] = zF, JF[10] = CF, JF[11] = qF, JF[12] = gF, JF[13] = iF, JF[14] = lF, JF[15] = ZF, yF.markAsUpdated(), yF
+       static IsThreeDimModel(VV) {
+         return VV === eS.ThreeDimModel
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2354-L2386` → after: `L14679-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14679-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14679-L14882) · [Before (L2354-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2354-L2386)

```diff
-       static Compose(FF, jF, pF) {
-         const HF = new sF;
-         return sF.ComposeToRef(FF, jF, pF, HF), HF
-       }
-       static ComposeToRef(FF, jF, pF, HF) {
-         const oF = HF._m,
-           vF = jF._x,
-           WF = jF._y,
-           tF = jF._z,
-           KF = jF._w,
-           zF = vF + vF,
-           CF = WF + WF,
-           qF = tF + tF,
-           gF = vF * zF,
-           iF = vF * CF,
-           lF = vF * qF,
- ... (17 more removed lines; see GitHub link above)
+     }
+     eS.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", eS.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", eS.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", eS.MustPre … [truncated]
+     let sS = (() => {
+         let VV, XV, PV = [uI({
+             ns: ZS,
+             name: "Types"
+           })],
+           tV = [];
+         XV = class {
+           constructor() {
+             this.items = []
+           }
+         };
+         return (0, OV.m)(XV, "ThreeMfContentTypes"), (() => {
+           const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, OV.j)(null, VV = {
+ ... (188 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2389-L2390` → after: `L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14887) · [Before (L2389-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2389-L2390)

```diff
-         const FF = sF.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
-         return FF._updateIdentityStatus(!1), FF
+         return new ES([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2392-L2398` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14889-L14890) · [Before (L2392-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2392-L2398)

```diff
-       static RotationX(FF) {
-         const jF = new sF;
-         return sF.RotationXToRef(FF, jF), jF
-       }
-       static Invert(FF) {
-         const jF = new sF;
-         return FF.invertToRef(jF), jF
+       constructor(VV) {
+         this.values = VV
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2400-L2403` → after: `L14892-L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14892-L14893) · [Before (L2400-L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2400-L2403)

```diff
-       static RotationXToRef(FF, jF) {
-         const pF = Math.sin(FF),
-           HF = Math.cos(FF);
-         return sF.FromValuesToRef(1, 0, 0, 0, 0, HF, pF, 0, 0, -pF, HF, 0, 0, 0, 0, 1, jF), jF._updateIdentityStatus(1 === HF && 0 === pF), jF
+       toString() {
+         return this.values.join(" ")
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2405-L2407` → after: `L14895-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14895-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14895-L14898) · [Before (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2405-L2407)

```diff
-       static RotationY(FF) {
-         const jF = new sF;
-         return sF.RotationYToRef(FF, jF), jF
+     }
+     class OS {
+       constructor(VV) {
+         this.o = VV, this._f = new AI(VV)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2409-L2412` → after: `L14900-L14901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14900-L14901) · [Before (L2409-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2409-L2412)

```diff
-       static RotationYToRef(FF, jF) {
-         const pF = Math.sin(FF),
-           HF = Math.cos(FF);
-         return sF.FromValuesToRef(HF, 0, -pF, 0, 0, 1, 0, 0, pF, 0, HF, 0, 0, 0, 0, 1, jF), jF._updateIdentityStatus(1 === HF && 0 === pF), jF
+       toString(VV) {
+         return VV.values.map((VV => this._f.toString(VV))).join(" ")
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2414-L2416` → after: `L14903-L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14903-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L14903-L15871) · [Before (L2414-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2414-L2416)

```diff
-       static RotationZ(FF) {
-         const jF = new sF;
-         return sF.RotationZToRef(FF, jF), jF
+     }
+     let FS = (() => {
+         let VV, XV, PV, tV, pV, fV = [uI({
+             ns: IS,
+             name: "model"
+           })],
+           IV = [],
+           SV = [],
+           gV = [],
+           jV = [],
+           ZV = [],
+           cV = [],
+           bV = [];
+         XV = class {
+           constructor() {
+             this.unit = (0, OV.k)(this, SV, gS.millimeter), this.requiredextensions = ((0, OV.k)(this, gV), (0, OV.k)(this, jV, void 0)), this.recommendedextensions = ((0, OV.k)(this, ZV), (0, OV.k)(this, cV, void 0)), this.metadata = (0, OV.k)(this, bV)
+ ... (953 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2418-L2421` → after: `L15873-L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15873-L15874) · [Before (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2418-L2421)

```diff
-       static RotationZToRef(FF, jF) {
-         const pF = Math.sin(FF),
-           HF = Math.cos(FF);
-         return sF.FromValuesToRef(HF, pF, 0, 0, -pF, HF, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, jF), jF._updateIdentityStatus(1 === HF && 0 === pF), jF
+       withName(VV) {
+         return this._object.name = VV, this
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2423-L2425` → after: `L15876-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15876-L15877) · [Before (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2423-L2425)

```diff
-       static RotationAxis(FF, jF) {
-         const pF = new sF;
-         return sF.RotationAxisToRef(FF, jF, pF), pF
+       withThumbnail(VV) {
+         return this._object.thumbnail = VV, this
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2427-L2433` → after: `L15879-L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15879-L15881) · [Before (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2427-L2433)

```diff
-       static RotationAxisToRef(FF, jF, pF) {
-         const HF = Math.sin(-jF),
-           oF = Math.cos(-jF),
-           vF = 1 - oF;
-         FF = FF.normalizeToRef(ZF.wl[0]);
-         const WF = pF._m;
-         return WF[0] = FF._x * FF._x * vF + oF, WF[1] = FF._x * FF._y * vF - FF._z * HF, WF[2] = FF._x * FF._z * vF + FF._y * HF, WF[3] = 0, WF[4] = FF._y * FF._x * vF + FF._z * HF, WF[5] = FF._y * FF._y * vF + oF, WF[6] = FF._y * FF._z * vF - FF._x * HF, WF[7] = 0, WF[8] = FF._z … [truncated]
+       withProperty(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this._object.pid = VV, this._object.id = XV, this
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2435-L2445` → after: `L15883-L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15883-L15884) · [Before (L2435-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2435-L2445)

```diff
-       static RotationAlignToRef(FF, jF, pF) {
-         let oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const vF = gF.Dot(jF, FF),
-           WF = pF._m;
-         if (vF < -1 + HF.b) WF[0] = -1, WF[1] = 0, WF[2] = 0, WF[3] = 0, WF[4] = 0, WF[5] = oF ? 1 : -1, WF[6] = 0, WF[7] = 0, WF[8] = 0, WF[9] = 0, WF[10] = oF ? -1 : 1, WF[11] = 0;
-         else {
-           const pF = gF.Cross(jF, FF),
-             HF = 1 / (1 + vF);
-           WF[0] = pF._x * pF._x * HF + vF, WF[1] = pF._y * pF._x * HF - pF._z, WF[2] = pF._z * pF._x * HF + pF._y, WF[3] = 0, WF[4] = pF._x * pF._y * HF + pF._z, WF[5] = pF._y * pF._y * HF + vF, WF[6] = pF._z * pF._y * HF - pF._x, WF[7] = 0, WF[8] = pF._x * pF._z * HF - pF._y, WF … [truncated]
-         }
-         return WF[12] = 0, WF[13] = 0, WF[14] = 0, WF[15] = 1, pF.markAsUpdated(), pF
+       build() {
+         return this._object
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2447-L2449` → after: `L15886-L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15886-L15887) · [Before (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2447-L2449)

```diff
-       static RotationYawPitchRoll(FF, jF, pF) {
-         const HF = new sF;
-         return sF.RotationYawPitchRollToRef(FF, jF, pF, HF), HF
+       reset(VV, XV) {
+         this._object = new dS(VV, XV)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2451-L2452` → after: `L15889-L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15889-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15889-L15892) · [Before (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2451-L2452)

```diff
-       static RotationYawPitchRollToRef(FF, jF, pF, HF) {
-         return lF.RotationYawPitchRollToRef(FF, jF, pF, ZF.Quaternion[0]), ZF.Quaternion[0].toRotationMatrix(HF), HF
+     }
+     class JS extends GS {
+       constructor(VV) {
+         super(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jS.model), this._object.content = new DS
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2454-L2456` → after: `L15894-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15894-L15895) · [Before (L2454-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2454-L2456)

```diff
-       static Scaling(FF, jF, pF) {
-         const HF = new sF;
-         return sF.ScalingToRef(FF, jF, pF, HF), HF
+       withComponent(VV, XV) {
+         return this._object.content.component.push(new BS(VV, XV)), this
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2458-L2459` → after: `L15897-L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15897-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15897-L15900) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2458-L2459)

```diff
-       static ScalingToRef(FF, jF, pF, HF) {
-         return sF.FromValuesToRef(FF, 0, 0, 0, 0, jF, 0, 0, 0, 0, pF, 0, 0, 0, 0, 1, HF), HF._updateIdentityStatus(1 === FF && 1 === jF && 1 === pF), HF
+     }
+     class NS extends GS {
+       constructor(VV) {
+         super(VV, jS.model)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2461-L2463` → after: `L15902-L15903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15902-L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15902-L15903) · [Before (L2461-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2461-L2463)

```diff
-       static Translation(FF, jF, pF) {
-         const HF = new sF;
-         return sF.TranslationToRef(FF, jF, pF, HF), HF
+       withPostProcessHandlers(VV, XV) {
+         return this._vh = VV, this._th = XV, this
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2465-L2466` → after: `L15905-L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15905-L15906) · [Before (L2465-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2465-L2466)

```diff
-       static TranslationToRef(FF, jF, pF, HF) {
-         return sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF, jF, pF, 1, HF), HF._updateIdentityStatus(0 === FF && 0 === jF && 0 === pF), HF
+       withData(VV) {
+         return this._object.content = this._buildMesh(VV), this
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2468-L2470` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15908-L15909) · [Before (L2468-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2468-L2470)

```diff
-       static Lerp(FF, jF, pF) {
-         const HF = new sF;
-         return sF.LerpToRef(FF, jF, pF, HF), HF
+       withMaterial(VV, XV) {
+         return this._object.pid = VV, this._object.pindex = XV, this
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2472-L2477` → after: `L15911-L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15911-L15914) · [Before (L2472-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2472-L2477)

```diff
-       static LerpToRef(FF, jF, pF, HF) {
-         const oF = HF._m,
-           vF = FF.m,
-           WF = jF.m;
-         for (let tF = 0; tF < 16; tF++) oF[tF] = vF[tF] * (1 - pF) + WF[tF] * pF;
-         return HF.markAsUpdated(), HF
+       _buildMesh(VV) {
+         const XV = this._buildVertices(VV.positions),
+           PV = this._buildTriangle(VV.indices);
+         return new aS(XV, PV)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2479-L2499` → after: `L15916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15916) · [Before (L2479-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2479-L2499)

```diff
-       static DecomposeLerp(FF, jF, pF) {
-         const HF = new sF;
-         return sF.DecomposeLerpToRef(FF, jF, pF, HF), HF
-       }
-       static DecomposeLerpToRef(FF, jF, pF, HF) {
-         const oF = ZF.wl[0],
-           vF = ZF.Quaternion[0],
-           WF = ZF.wl[1];
-         FF.decompose(oF, vF, WF);
-         const tF = ZF.wl[2],
-           KF = ZF.Quaternion[1],
-           zF = ZF.wl[3];
-         jF.decompose(tF, KF, zF);
-         const CF = ZF.wl[4];
-         gF.LerpToRef(oF, tF, pF, CF);
-         const qF = ZF.Quaternion[2];
- ... (5 more removed lines; see GitHub link above)
+       _buildVertices(VV) {
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2501-L2539` → after: `L15918-L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15918-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15918-L15926) · [Before (L2501-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2501-L2539)

```diff
-         return sF.LookAtLHToRef(FF, jF, pF, HF), HF
-       }
-       static LookAtLHToRef(FF, jF, pF, HF) {
-         const oF = ZF.wl[0],
-           vF = ZF.wl[1],
-           WF = ZF.wl[2];
-         jF.subtractToRef(FF, WF), WF.normalize(), gF.CrossToRef(pF, WF, oF);
-         const tF = oF.lengthSquared();
-         0 === tF ? oF.x = 1 : oF.normalizeFromLength(Math.sqrt(tF)), gF.CrossToRef(WF, oF, vF), vF.normalize();
-         const KF = -gF.Dot(oF, FF),
-           zF = -gF.Dot(vF, FF),
-           CF = -gF.Dot(WF, FF);
-         return sF.FromValuesToRef(oF._x, vF._x, WF._x, 0, oF._y, vF._y, WF._y, 0, oF._z, vF._z, WF._z, 0, KF, zF, CF, 1, HF), HF
-       }
-       static LookAtRH(FF, jF, pF) {
-         const HF = new sF;
- ... (23 more removed lines; see GitHub link above)
+         if (VV)
+           for (let PV = 0; PV < VV.length;) {
+             const tV = VV[PV++],
+               pV = VV[PV++],
+               fV = VV[PV++];
+             let IV = new zS(tV, pV, fV);
+             this._vh && (IV = this._vh(IV)), XV.vertex.push(IV)
+           }
+         return XV
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2541` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15928) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2541)

```diff
-       static LookDirectionRH(FF, jF) {
+       _buildTriangle(VV) {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2543` → after: `L15930-L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15930-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15930-L15938) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2543)

```diff
-         return sF.LookDirectionRHToRef(FF, jF, pF), pF
+         if (VV)
+           for (let PV = 0; PV < VV.length;) {
+             const tV = VV[PV++],
+               pV = VV[PV++],
+               fV = VV[PV++];
+             let IV = new vS(tV, pV, fV);
+             this._th && (IV = this._th(IV)), XV.triangle.push(IV)
+           }
+         return XV
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2545-L2547` → after: `L15940-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15940-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15940-L15943) · [Before (L2545-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2545-L2547)

```diff
-       static LookDirectionRHToRef(FF, jF, pF) {
-         const HF = ZF.wl[2];
-         return gF.CrossToRef(jF, FF, HF), sF.FromValuesToRef(HF._x, HF._y, HF._z, 0, jF._x, jF._y, jF._z, 0, FF._x, FF._y, FF._z, 0, 0, 0, 0, 1, pF), pF
+     }
+     class RS {
+       constructor(VV) {
+         this._m = new QS(VV)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2549-L2551` → after: `L15945-L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15945-L15948) · [Before (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2549-L2551)

```diff
-       static OrthoLH(FF, jF, pF, HF, oF) {
-         const vF = new sF;
-         return sF.OrthoLHToRef(FF, jF, pF, HF, vF, oF), vF
+       withColor(VV, XV) {
+         this._m.base = this._m.base ?? [];
+         let PV = this._m.base.find((XV => XV.name.toLowerCase() === VV.toLowerCase()));
+         return PV ? (PV.displaycolor = this._rgbaToHex(XV), this) : (PV = new oS(VV, this._rgbaToHex(XV)), this._m.base.push(PV), this)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2553-L2558` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15950-L15951) · [Before (L2553-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2553-L2558)

```diff
-       static OrthoLHToRef(FF, jF, pF, HF, oF, vF) {
-         const WF = 2 / FF,
-           tF = 2 / jF,
-           KF = 2 / (HF - pF),
-           zF = -(HF + pF) / (HF - pF);
-         return sF.FromValuesToRef(WF, 0, 0, 0, 0, tF, 0, 0, 0, 0, KF, 0, 0, 0, zF, 1, oF), vF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(1 === WF && 1 === tF && 1 === KF && 0 === zF), oF
+       build() {
+         return this._m
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2560-L2580` → after: `L15953-L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15953-L15961) · [Before (L2560-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2560-L2580)

```diff
-       static OrthoOffCenterLH(FF, jF, pF, HF, oF, vF, WF) {
-         const tF = new sF;
-         return sF.OrthoOffCenterLHToRef(FF, jF, pF, HF, oF, vF, tF, WF), tF
-       }
-       static OrthoOffCenterLHToRef(FF, jF, pF, HF, oF, vF, WF, tF) {
-         const KF = 2 / (jF - FF),
-           zF = 2 / (HF - pF),
-           CF = 2 / (vF - oF),
-           qF = -(vF + oF) / (vF - oF),
-           gF = (FF + jF) / (FF - jF),
-           iF = (HF + pF) / (pF - HF);
-         return sF.FromValuesToRef(KF, 0, 0, 0, 0, zF, 0, 0, 0, 0, CF, 0, gF, iF, qF, 1, WF), tF && WF.multiplyToRef(JF, WF), WF.markAsUpdated(), WF
-       }
-       static ObliqueOffCenterLHToRef(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
-         const qF = -WF * Math.cos(tF),
-           gF = -WF * Math.sin(tF);
- ... (5 more removed lines; see GitHub link above)
+       _rgbaToHex(VV) {
+         const XV = VV => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(VV, 1 / 2.2)))),
+           PV = XV(VV.r).toString(16).padStart(2, "0").toUpperCase(),
+           tV = XV(VV.g).toString(16).padStart(2, "0").toUpperCase(),
+           pV = XV(VV.b).toString(16).padStart(2, "0").toUpperCase();
+         if ("number" === typeof VV.a) {
+           return `#${PV}${tV}${pV}${Math.round(Math.min(255,Math.max(0,255*VV.a))).toString(16).padStart(2,"0").toUpperCase()}`
+         }
+         return `#${PV}${tV}${pV}`
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2582-L2583` → after: `L15963-L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15963-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15963-L15966) · [Before (L2582-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2582-L2583)

```diff
-       static OrthoOffCenterRHToRef(FF, jF, pF, HF, oF, vF, WF, tF) {
-         return sF.OrthoOffCenterLHToRef(FF, jF, pF, HF, oF, vF, WF, tF), WF._m[10] *= -1, WF
+     }
+     class MS {
+       constructor() {
+         this._model = new FS, this._objects = new Map
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2585-L2588` → after: `L15968-L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15968-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15968-L15969) · [Before (L2585-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2585-L2588)

```diff
-       static ObliqueOffCenterRHToRef(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
-         const qF = WF * Math.cos(tF),
-           gF = WF * Math.sin(tF);
-         return sF.TranslationToRef(0, 0, KF, ZF.Matrix[1]), sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, qF, gF, 1, 0, 0, 0, 0, 1, ZF.Matrix[0]), ZF.Matrix[1].multiplyToRef(ZF.Matrix[0], ZF.Matrix[0]), sF.TranslationToRef(0, 0, -KF, ZF.Matrix[1]), ZF.Matrix[0].multiplyToRef(ZF.Matr … [truncated]
+       withMetaData(VV, XV, PV, tV) {
+         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new KS(VV, XV, PV, tV)), this
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2590-L2604` → after: `L15971-L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15971-L15972) · [Before (L2590-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2590-L2604)

```diff
-       static PerspectiveLH(FF, jF, pF, HF, oF) {
-         let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const WF = new sF,
-           tF = 2 * pF / FF,
-           KF = 2 * pF / jF,
-           zF = (HF + pF) / (HF - pF),
-           CF = -2 * HF * pF / (HF - pF),
-           qF = Math.tan(vF);
-         return sF.FromValuesToRef(tF, 0, 0, 0, 0, KF, 0, qF, 0, 0, zF, 1, 0, 0, CF, 0, WF), oF && WF.multiplyToRef(JF, WF), WF._updateIdentityStatus(!1), WF
-       }
-       static PerspectiveFovLH(FF, jF, pF, HF, oF) {
-         let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         const tF = new sF;
-         return sF.PerspectiveFovLHToRef(FF, jF, pF, HF, tF, !0, oF, vF, WF), tF
+       withMaterial(VV) {
+         return VV instanceof RS && (VV = VV.build()), VV && (this._model.resources = this._model.resources ?? new WS, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(VV)), this
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2606-L2635` → after: `L15974-L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15974-L15975) · [Before (L2606-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2606-L2635)

```diff
-       static PerspectiveFovLHToRef(FF, jF, pF, HF, oF) {
-         let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           WF = arguments.length > 6 ? arguments[6] : void 0,
-           tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
-           KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-         const zF = pF,
-           CF = HF,
-           qF = 1 / Math.tan(.5 * FF),
-           gF = vF ? qF / jF : qF,
-           iF = vF ? qF : qF * jF,
-           lF = KF && 0 === zF ? -1 : 0 !== CF ? (CF + zF) / (CF - zF) : 1,
-           ZF = KF && 0 === zF ? 2 * CF : 0 !== CF ? -2 * CF * zF / (CF - zF) : -2 * zF,
-           yF = Math.tan(tF);
-         return sF.FromValuesToRef(gF, 0, 0, 0, 0, iF, 0, yF, 0, 0, lF, 1, 0, 0, ZF, 0, oF), WF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(!1), oF
-       }
-       static PerspectiveFovReverseLHToRef(FF, jF, pF, HF, oF) {
- ... (14 more removed lines; see GitHub link above)
+       withMesh(VV) {
+         return VV instanceof NS && (VV = VV.build()), this._model.resources = this._model.resources ?? new WS, this._model.resources.object.push(VV), this
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2637-L2669` → after: `L15977-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15977-L15978) · [Before (L2637-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2637-L2669)

```diff
-       static PerspectiveFovRHToRef(FF, jF, pF, HF, oF) {
-         let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           WF = arguments.length > 6 ? arguments[6] : void 0,
-           tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
-           KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-         const zF = pF,
-           CF = HF,
-           qF = 1 / Math.tan(.5 * FF),
-           gF = vF ? qF / jF : qF,
-           iF = vF ? qF : qF * jF,
-           lF = KF && 0 === zF ? 1 : 0 !== CF ? -(CF + zF) / (CF - zF) : -1,
-           ZF = KF && 0 === zF ? 2 * CF : 0 !== CF ? -2 * CF * zF / (CF - zF) : -2 * zF,
-           yF = Math.tan(tF);
-         return sF.FromValuesToRef(gF, 0, 0, 0, 0, iF, 0, yF, 0, 0, lF, -1, 0, 0, ZF, 0, oF), WF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(!1), oF
-       }
-       static PerspectiveFovReverseRHToRef(FF, jF, pF, HF, oF) {
- ... (17 more removed lines; see GitHub link above)
+       withComponents(VV) {
+         return VV instanceof JS && (VV = VV.build()), this._model.resources = this._model.resources ?? new WS, this._model.resources.object.push(VV), this
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2671-L2674` → after: `L15980-L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15980-L15981) · [Before (L2671-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2671-L2674)

```diff
-       static GetAsMatrix2x2(FF) {
-         const jF = FF.m,
-           pF = [jF[0], jF[1], jF[4], jF[5]];
-         return vF.d.MatrixUse64Bits ? pF : new Float32Array(pF)
+       withBuild(VV, XV, PV) {
+         return this._model.build = this._model.build ?? new hS, this._model.build.item?.push(new qS(VV, XV, PV)), this
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2676-L2679` → after: `L15983-L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15983-L15984) · [Before (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2676-L2679)

```diff
-       static GetAsMatrix3x3(FF) {
-         const jF = FF.m,
-           pF = [jF[0], jF[1], jF[2], jF[4], jF[5], jF[6], jF[8], jF[9], jF[10]];
-         return vF.d.MatrixUse64Bits ? pF : new Float32Array(pF)
+       withUnit(VV) {
+         return this._model.unit = VV, this
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2681-L2683` → after: `L15986-L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15986-L15987) · [Before (L2681-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2681-L2683)

```diff
-       static Transpose(FF) {
-         const jF = new sF;
-         return sF.TransposeToRef(FF, jF), jF
+       reset() {
+         return this._model = new FS, this._objects = new Map, this
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2685-L2778` → after: `L15989-L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15989-L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L15989-L16015) · [Before (L2685-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2685-L2778)

```diff
-       static TransposeToRef(FF, jF) {
-         const pF = FF.m,
-           HF = pF[0],
-           oF = pF[4],
-           vF = pF[8],
-           WF = pF[12],
-           tF = pF[1],
-           KF = pF[5],
-           zF = pF[9],
-           CF = pF[13],
-           qF = pF[2],
-           gF = pF[6],
-           iF = pF[10],
-           lF = pF[14],
-           sF = pF[3],
-           ZF = pF[7],
- ... (78 more removed lines; see GitHub link above)
+       build() {
+         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
+         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
+         return this._model
+       }
+     }
+     MS.KnownMetaSet = new Set(FS.KnownMeta.map((VV => VV.toLowerCase())));
+     class AS {
+       withContentType(VV) {
+         this._cts || (this._cts = new sS);
+         const XV = this._cts.items;
+         return XV.some((XV => XV.ext === VV.ext && XV.ct === VV.ct)) || XV.push(VV), this
+       }
+       withRelationship(VV) {
+         this._rs || (this._rs = new US);
+         const XV = this._rs.items;
+ ... (11 more added lines; see GitHub link above)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2780` → after: `L16017-L16018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16017-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16017-L16018) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2780)

```diff
-       }), (0, zF.d)("BABYLON.Vector2", qF), (0, zF.d)("BABYLON.Vector3", gF), (0, zF.d)("BABYLON.Vector4", iF), (0, zF.d)("BABYLON.Matrix", sF))
+         return new lS(this._cts, this._rs, this._m)
+       }
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2790-L2799` → after: `L16022-L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16022-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16022-L16058) · [Before (L2790-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2790-L2799)

```diff
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 ? arguments[2] : void 0,
-           HF = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(FF, jF, pF, HF)
-       }
-       initialize(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 ? arguments[2] : void 0,
-           HF = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = FF, this.skipNextObservers = jF, this.target = pF, this.currentTarget = HF, this
+         this._o = VV
+       }
+       get options() {
+         return this._o
+       }
+       async serializeAsync(VV) {
+         const XV = await this.ensureZipLibReadyAsync();
+         if (!XV) return;
+         const PV = XV.Zip,
+           tV = XV.ZipDeflate;
+         if (!PV || !tV) throw new Error("fflate Zip / ZipDeflate not available");
+         const pV = function(VV, XV, PV) {
+           const pV = new tV(XV, {
+             level: 6
+           });
+           VV.add(pV);
+ ... (21 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2803-L2809` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16062-L16072) · [Before (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2803-L2809)

```diff
-       constructor(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = FF, this.mask = jF, this.scope = pF, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(FF)
+       static async SerializeToMemoryAsync(VV) {
+         const XV = new Array;
+         let PV = 0;
+         for (var tV = arguments.length, pV = new Array(tV > 1 ? tV - 1 : 0), fV = 1; fV < tV; fV++) pV[fV - 1] = arguments[fV];
+         if (await VV.serializeAsync((function(VV, tV, pV) {
+             XV.push(tV), PV += tV.length
+           }), ...pV), !PV) return;
+         const IV = new Uint8Array(PV);
+         let SV = 0;
+         for (const gV of XV) IV.set(gV, SV), SV += gV.length;
+         return IV
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2813-L2842` → after: `L16078-L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16078-L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16078-L16082) · [Before (L2813-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2813-L2842)

```diff
-       static FromPromise(FF, jF) {
-         const pF = new WF;
-         return FF.then((FF => {
-           pF.notifyObservers(FF)
-         })).catch((FF => {
-           if (!jF) throw FF;
-           jF.notifyObservers(FF)
-         })), pF
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = jF, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new oF(0), FF && (this._onObserverAdded = FF)
-       }
- ... (14 more removed lines; see GitHub link above)
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = VV, this._to = XV, this._step = PV, this._i = VV
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2844-L2845` → after: `L16084-L16087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16084-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16084-L16087) · [Before (L2844-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2844-L2845)

```diff
-       addOnce(FF) {
-         return this.add(FF, void 0, void 0, void 0, !0)
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const VV = this._i;
+         return this._i += this._step, VV
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2847-L2850` → after: `L16089-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16089-L16090) · [Before (L2847-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2847-L2850)

```diff
-       remove(FF) {
-         if (!FF) return !1;
-         FF._remove = null;
-         return -1 !== this._observers.indexOf(FF) && (this._deferUnregister(FF), !0)
+       reset() {
+         return this._i = this._from, this
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2852-L2855` → after: `L16092-L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16092-L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16092-L16128) · [Before (L2852-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2852-L2855)

```diff
-       removeCallback(FF, jF) {
-         for (let pF = 0; pF < this._observers.length; pF++) {
-           const HF = this._observers[pF];
-           if (!HF._willBeUnregistered && (HF.callback === FF && (!jF || jF === HF.scope))) return this._deferUnregister(HF), !0
+     }
+     class Vg extends yS {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         super({
+           ...Vg.DefaultOptions,
+           ...VV
+         })
+       }
+       toModel(VV) {
+         for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
+         PV = PV.filter((VV => VV instanceof jt.d || VV instanceof kV.c));
+         const pV = new mS,
+           fV = VV,
+           IV = new Map,
+           SV = this.options.exportInstances ? [] : null;
+ ... (21 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2857-L2900` → after: `L16130-L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16130-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16130-L16177) · [Before (L2857-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2857-L2900)

```diff
-         return !1
-       }
-       _deferUnregister(FF) {
-         FF._willBeUnregistered || (this._numObserversMarkedAsDeleted++, FF.unregisterOnNextCall = !1, FF._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(FF)
-         }), 0))
-       }
-       _remove(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!FF) return !1;
-         const pF = this._observers.indexOf(FF);
-         return -1 !== pF && (jF && this._numObserversMarkedAsDeleted--, this._observers.splice(pF, 1), !0)
-       }
-       makeObserverTopPriority(FF) {
-         this._remove(FF, !1), this._observers.unshift(FF)
-       }
- ... (28 more removed lines; see GitHub link above)
+         if (SV && SV.length) {
+           const VV = this._groupBy(SV, (VV => VV.RgV));
+           for (const [XV, PV] of Array.from(VV.entries()))
+             if (PV && PV.length)
+               for (let VV = 0; VV < PV.length; VV++) {
+                 const tV = PV[VV].getWorldMatrix(),
+                   pV = XV.YF;
+                 for (let VV = 0; VV < pV.length; VV++) {
+                   const XV = pV[VV],
+                     PV = IV.get(XV);
+                   PV && fV.withBuild(PV.id, this._handleBabylonTo3mfMatrixTransformToRef(tV, ES.Zero()))
+                 }
+               }
+         }
+         return fV.build()
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2907-L2909` → after: `L16180-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16180-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16180-L16187) · [Before (L2907-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2907-L2909)

```diff
-       clone() {
-         const FF = new WF;
-         return FF._observers = this._observers.slice(0), FF
+       _groupBy(VV, XV) {
+         const PV = new Map;
+         for (const tV of VV) {
+           const VV = XV(tV),
+             pV = PV.get(VV);
+           pV ? pV.push(tV) : PV.set(VV, [tV])
+         }
+         return PV
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2911-L2915` → after: `L16189-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L16189-L16191) · [Before (L2911-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2911-L2915)

```diff
-       hasSpecificMask() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const jF of this._observers)
-           if (jF.mask & FF || jF.mask === FF) return !0;
-         return !1
+       _handleBabylonTo3mfMatrixTransformToRef(VV, XV) {
+         const PV = VV.multiplyToRef(Vg._R_BJS_TO_3MF, BV.b.Zero()).m;
+         return XV.values = [PV[0], PV[1], PV[2], PV[4], PV[5], PV[6], PV[8], PV[9], PV[10], PV[12], PV[13], PV[14]], XV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (153 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   39509: (FF, jF, pF) => {
+   39991: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L9)

```diff
-       e: () => qF,
-       h: () => gF,
-       j: () => sF,
-       k: () => iF
+       c: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L11-L14` → after: `L8-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L46) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L11-L14)

```diff
-     var HF = pF(39420),
-       oF = pF(39416),
-       vF = pF(39433),
-       WF = pF(39443);
+     var tV = PV(39997);
+     class pV {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     pV.Instances = [], pV.OnEnginesDisposedObservable = new tV.b, pV._LastCreatedScene = null, pV.UseFallbackTexture = !0, pV.FallbackTexture = ""
+   },
+   39985: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => tV
+     });
+     class tV {
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L17` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L49) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L17)

```diff
-       return Math.pow(FF, oF.g)
+       VV.updateFlag = tV._UpdateFlagSeed++
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L20-L21` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L52-L88) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L20-L21)

```diff
-     function KF(FF) {
-       return FF <= .04045 ? .0773993808 * FF : Math.pow(.947867299 * (FF + .055), 2.4)
+     function fV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const pV = VV.lfV(),
+         fV = XV.lfV(),
+         IV = pV[0],
+         SV = pV[1],
+         gV = pV[2],
+         jV = pV[3],
+         ZV = pV[4],
+         cV = pV[5],
+         bV = pV[6],
+         kV = pV[7],
+         LV = pV[8],
+         TV = pV[9],
+         wV = pV[10],
+         nV = pV[11],
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L24-L25` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L91-L93) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L24-L25)

```diff
-     function zF(FF) {
-       return Math.pow(FF, oF.e)
+     function IV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       fV(VV, XV, PV.lfV(), tV), pV(PV)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L28-L29` → after: `L96-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L96-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L96-L162) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L28-L29)

```diff
-     function CF(FF) {
-       return FF <= .0031308 ? 12.92 * FF : 1.055 * Math.pow(FF, .41666) - .055
+     function SV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const tV = VV.lfV();
+       XV[PV] = tV[0], XV[PV + 1] = tV[1], XV[PV + 2] = tV[2], XV[PV + 3] = tV[3], XV[PV + 4] = tV[4], XV[PV + 5] = tV[5], XV[PV + 6] = tV[6], XV[PV + 7] = tV[7], XV[PV + 8] = tV[8], XV[PV + 9] = tV[9], XV[PV + 10] = tV[10], XV[PV + 11] = tV[11], XV[PV + 12] = tV[12], XV[PV + 13]  … [truncated]
+     }
+ 
+     function gV(VV, XV) {
+       const PV = jV(VV, XV.lfV());
+       return PV && pV(XV), PV
+     }
+ 
+     function jV(VV, XV) {
+       const PV = VV.lfV(),
+         tV = PV[0],
+         pV = PV[1],
+         fV = PV[2],
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L34-L36` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L187-L188) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L34-L36)

```diff
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = FF, this.g = jF, this.b = pF
+           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = VV, this.y = XV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L39` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L191) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L39)

```diff
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+         return `{X: ${this.x} Y: ${this.y}}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L42` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L194) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L42)

```diff
-         return "Color3"
+         return "Vector2"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L45-L46` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L197-L198) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L45-L46)

```diff
-         let FF = 255 * this.r | 0;
-         return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF
+         let VV = ZV(this.x);
+         return VV = 397 * VV ^ ZV(this.y), VV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L50` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L202) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L50)

```diff
-         return FF[jF] = this.r, FF[jF + 1] = this.g, FF[jF + 2] = this.b, this
+         return VV[XV] = this.x, VV[XV + 1] = this.y, this
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L56-L58` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L208-L209) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L56-L58)

```diff
-       toColor4() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         return new gF(this.r, this.g, this.b, FF)
+       lfV() {
+         return [this.x, this.y]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L60-L61` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L211-L212) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L60-L61)

```diff
-       RvF() {
-         return [this.r, this.g, this.b]
+       oB(VV) {
+         return this.x = VV.x, this.y = VV.y, this
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L63-L64` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L214-L215) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L63-L64)

```diff
-       toLuminance() {
-         return .3 * this.r + .59 * this.g + .11 * this.b
+       IPV(VV, XV) {
+         return this.x = VV, this.y = XV, this
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L66-L67` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L217-L218) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L66-L67)

```diff
-       multiply(FF) {
-         return new qF(this.r * FF.r, this.g * FF.g, this.b * FF.b)
+       set(VV, XV) {
+         return this.IPV(VV, XV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L69-L70` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L220-L221) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L69-L70)

```diff
-       multiplyToRef(FF, jF) {
-         return jF.r = this.r * FF.r, jF.g = this.g * FF.g, jF.b = this.b * FF.b, jF
+       KXV(VV) {
+         return this.IPV(VV, VV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L72-L73` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L223-L224) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L72-L73)

```diff
-       multiplyInPlace(FF) {
-         return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this
+       add(VV) {
+         return new cV(this.x + VV.x, this.y + VV.y)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L75-L76` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L226-L227) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L75-L76)

```diff
-       multiplyByFloats(FF, jF, pF) {
-         return new qF(this.r * FF, this.g * jF, this.b * pF)
+       addToRef(VV, XV) {
+         return XV.x = this.x + VV.x, XV.y = this.y + VV.y, XV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L78-L79` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L229-L230) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L78-L79)

```diff
-       divide(FF) {
-         throw new ReferenceError("Can not divide a color")
+       addInPlace(VV) {
+         return this.x += VV.x, this.y += VV.y, this
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L81-L82` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L232-L233) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L81-L82)

```diff
-       divideToRef(FF, jF) {
-         throw new ReferenceError("Can not divide a color")
+       addInPlaceFromFloats(VV, XV) {
+         return this.x += VV, this.y += XV, this
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L84-L85` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L235-L236) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L84-L85)

```diff
-       divideInPlace(FF) {
-         throw new ReferenceError("Can not divide a color")
+       addVector3(VV) {
+         return new cV(this.x + VV.x, this.y + VV.y)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L87-L88` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L238-L239) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L87-L88)

```diff
-       minimizeInPlace(FF) {
-         return this.minimizeInPlaceFromFloats(FF.r, FF.g, FF.b)
+       subtract(VV) {
+         return new cV(this.x - VV.x, this.y - VV.y)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L90-L91` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L241-L242) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L90-L91)

```diff
-       maximizeInPlace(FF) {
-         return this.maximizeInPlaceFromFloats(FF.r, FF.g, FF.b)
+       subtractToRef(VV, XV) {
+         return XV.x = this.x - VV.x, XV.y = this.y - VV.y, XV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L93-L94` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L244-L245) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L93-L94)

```diff
-       minimizeInPlaceFromFloats(FF, jF, pF) {
-         return this.r = Math.min(FF, this.r), this.g = Math.min(jF, this.g), this.b = Math.min(pF, this.b), this
+       UgV(VV) {
+         return this.x -= VV.x, this.y -= VV.y, this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L96-L97` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L247-L248) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L96-L97)

```diff
-       maximizeInPlaceFromFloats(FF, jF, pF) {
-         return this.r = Math.max(FF, this.r), this.g = Math.max(jF, this.g), this.b = Math.max(pF, this.b), this
+       multiplyInPlace(VV) {
+         return this.x *= VV.x, this.y *= VV.y, this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L99-L100` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L250-L251) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L99-L100)

```diff
-       floorToRef(FF) {
-         throw new ReferenceError("Can not floor a color")
+       multiply(VV) {
+         return new cV(this.x * VV.x, this.y * VV.y)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L102-L103` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L253-L254) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L102-L103)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a color")
+       multiplyToRef(VV, XV) {
+         return XV.x = this.x * VV.x, XV.y = this.y * VV.y, XV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L105-L106` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L256-L257) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L105-L106)

```diff
-       fractToRef(FF) {
-         throw new ReferenceError("Can not fract a color")
+       multiplyByFloats(VV, XV) {
+         return new cV(this.x * VV, this.y * XV)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L108-L109` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L259-L260) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L108-L109)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a color")
+       divide(VV) {
+         return new cV(this.x / VV.x, this.y / VV.y)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L111-L112` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L262-L266) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L111-L112)

```diff
-       equals(FF) {
-         return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b
+       divideToRef(VV, XV) {
+         return XV.x = this.x / VV.x, XV.y = this.y / VV.y, XV
+       }
+       divideInPlace(VV) {
+         return this.x = this.x / VV.x, this.y = this.y / VV.y, this
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L114-L115` → after: `L268-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L268-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L268-L272) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L114-L115)

```diff
-       equalsFloats(FF, jF, pF) {
-         return this.wKF(FF, jF, pF)
+       minimizeInPlace(VV) {
+         return this.minimizeInPlaceFromFloats(VV.x, VV.y)
+       }
+       maximizeInPlace(VV) {
+         return this.maximizeInPlaceFromFloats(VV.x, VV.y)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L117-L118` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L274-L275) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L117-L118)

```diff
-       wKF(FF, jF, pF) {
-         return this.r === FF && this.g === jF && this.b === pF
+       minimizeInPlaceFromFloats(VV, XV) {
+         return this.x = Math.min(VV, this.x), this.y = Math.min(XV, this.y), this
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L120-L122` → after: `L277-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L277-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L277-L284) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L120-L122)

```diff
-       equalsWithEpsilon(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.b;
-         return (0, vF.WithinEpsilon)(this.r, FF.r, jF) && (0, vF.WithinEpsilon)(this.g, FF.g, jF) && (0, vF.WithinEpsilon)(this.b, FF.b, jF)
+       maximizeInPlaceFromFloats(VV, XV) {
+         return this.x = Math.max(VV, this.x), this.y = Math.max(XV, this.y), this
+       }
+       subtractFromFloats(VV, XV) {
+         return new cV(this.x - VV, this.y - XV)
+       }
+       subtractFromFloatsToRef(VV, XV, PV) {
+         return PV.x = this.x - VV, PV.y = this.y - XV, PV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L125` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L287) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L125)

```diff
-         throw new ReferenceError("Can not negate a color")
+         return new cV(-this.x, -this.y)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L128` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L290) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L128)

```diff
-         throw new ReferenceError("Can not negate a color")
+         return this.x *= -1, this.y *= -1, this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L131-L134` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L293) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L131-L134)

```diff
-         throw new ReferenceError("Can not negate a color")
-       }
-       scale(FF) {
-         return new qF(this.r * FF, this.g * FF, this.b * FF)
+         return VV.x = -this.x, VV.y = -this.y, VV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L137` → after: `L296-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L296-L299) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L137)

```diff
-         return this.r *= FF, this.g *= FF, this.b *= FF, this
+         return this.x *= VV, this.y *= VV, this
+       }
+       scale(VV) {
+         return new cV(this.x * VV, this.y * VV)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L140` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L302) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L140)

```diff
-         return jF.r = this.r * FF, jF.g = this.g * FF, jF.b = this.b * FF, jF
+         return XV.x = this.x * VV, XV.y = this.y * VV, XV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L143-L149` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L305) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L143-L149)

```diff
-         return jF.r += this.r * FF, jF.g += this.g * FF, jF.b += this.b * FF, jF
-       }
-       clampToRef() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           pF = arguments.length > 2 ? arguments[2] : void 0;
-         return pF.r = (0, vF.Clamp)(this.r, FF, jF), pF.g = (0, vF.Clamp)(this.g, FF, jF), pF.b = (0, vF.Clamp)(this.b, FF, jF), pF
+         return XV.x += this.x * VV, XV.y += this.y * VV, XV
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L151-L152` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L307-L308) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L151-L152)

```diff
-       add(FF) {
-         return new qF(this.r + FF.r, this.g + FF.g, this.b + FF.b)
+       equals(VV) {
+         return VV && this.x === VV.x && this.y === VV.y
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L154-L155` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L310-L312) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L154-L155)

```diff
-       addInPlace(FF) {
-         return this.r += FF.r, this.g += FF.g, this.b += FF.b, this
+       equalsWithEpsilon(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
+         return VV && (0, SV.WithinEpsilon)(this.x, VV.x, XV) && (0, SV.WithinEpsilon)(this.y, VV.y, XV)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L157-L158` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L314-L315) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L157-L158)

```diff
-       addInPlaceFromFloats(FF, jF, pF) {
-         return this.r += FF, this.g += jF, this.b += pF, this
+       mgV(VV, XV) {
+         return this.x === VV && this.y === XV
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L160-L161` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L317-L318) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L160-L161)

```diff
-       addToRef(FF, jF) {
-         return jF.r = this.r + FF.r, jF.g = this.g + FF.g, jF.b = this.b + FF.b, jF
+       floor() {
+         return new cV(Math.floor(this.x), Math.floor(this.y))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L163-L164` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L320-L321) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L163-L164)

```diff
-       subtract(FF) {
-         return new qF(this.r - FF.r, this.g - FF.g, this.b - FF.b)
+       floorToRef(VV) {
+         return VV.x = Math.floor(this.x), VV.y = Math.floor(this.y), VV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L166-L167` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L323-L324) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L166-L167)

```diff
-       subtractToRef(FF, jF) {
-         return jF.r = this.r - FF.r, jF.g = this.g - FF.g, jF.b = this.b - FF.b, jF
+       fract() {
+         return new cV(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L169-L170` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L326-L327) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L169-L170)

```diff
-       ZKF(FF) {
-         return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this
+       fractToRef(VV) {
+         return VV.x = this.x - Math.floor(this.x), VV.y = this.y - Math.floor(this.y), VV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L172-L173` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L329-L330) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L172-L173)

```diff
-       subtractFromFloats(FF, jF, pF) {
-         return new qF(this.r - FF, this.g - jF, this.b - pF)
+       rotate(VV) {
+         return this.rotateToRef(VV, new cV)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L175-L176` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L332-L335) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L175-L176)

```diff
-       subtractFromFloatsToRef(FF, jF, pF, HF) {
-         return HF.r = this.r - FF, HF.g = this.g - jF, HF.b = this.b - pF, HF
+       rotateToRef(VV, XV) {
+         const PV = Math.cos(VV),
+           tV = Math.sin(VV);
+         return XV.x = PV * this.x - tV * this.y, XV.y = tV * this.x + PV * this.y, XV
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L178-L179` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L337-L338) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L178-L179)

```diff
-       clone() {
-         return new qF(this.r, this.g, this.b)
+       length() {
+         return Math.sqrt(this.x * this.x + this.y * this.y)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L181-L182` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L340-L341) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L181-L182)

```diff
-       wT(FF) {
-         return this.r = FF.r, this.g = FF.g, this.b = FF.b, this
+       lengthSquared() {
+         return this.x * this.x + this.y * this.y
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L184-L185` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L343-L344) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L184-L185)

```diff
-       FpF(FF, jF, pF) {
-         return this.r = FF, this.g = jF, this.b = pF, this
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L187-L215` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L346-L347) · [Before (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L187-L215)

```diff
-       set(FF, jF, pF) {
-         return this.FpF(FF, jF, pF)
-       }
-       OjF(FF) {
-         return this.r = this.g = this.b = FF, this
-       }
-       toHexString() {
-         const FF = Math.round(255 * this.r),
-           jF = Math.round(255 * this.g),
-           pF = Math.round(255 * this.b);
-         return "#" + (0, vF.ToHex)(FF) + (0, vF.ToHex)(jF) + (0, vF.ToHex)(pF)
-       }
-       fromHexString(FF) {
-         return "#" !== FF.substring(0, 1) || 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255), this
-       }
-       toHSV() {
- ... (13 more removed lines; see GitHub link above)
+       normalizeFromLength(VV) {
+         return 0 === VV || 1 === VV ? this : this.scaleInPlace(1 / VV)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L217-L218` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L349) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L217-L218)

```diff
-       toLinearSpace() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       normalizeToNew() {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L220` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L351) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L220)

```diff
-         return this.toLinearSpaceToRef(jF, FF), jF
+         return this.normalizeToRef(VV), VV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L222-L223` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L353-L355) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L222-L223)

```diff
-       toLinearSpaceToRef(FF) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = KF(this.r), FF.g = KF(this.g), FF.b = KF(this.b)) : (FF.r = tF(this.r), FF.g = tF(this.g), FF.b = tF(this.b)), this
+       normalizeToRef(VV) {
+         const XV = this.length();
+         return 0 === XV || 1 === XV ? (VV.x = this.x, VV.y = this.y, VV) : this.scaleToRef(1 / XV, VV)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L225-L228` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L357-L358) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L225-L228)

```diff
-       toGammaSpace() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const jF = new qF;
-         return this.toGammaSpaceToRef(jF, FF), jF
+       clone() {
+         return new cV(this.x, this.y)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L230-L231` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L360-L361) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L230-L231)

```diff
-       toGammaSpaceToRef(FF) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = CF(this.r), FF.g = CF(this.g), FF.b = CF(this.b)) : (FF.r = zF(this.r), FF.g = zF(this.g), FF.b = zF(this.b)), this
+       dot(VV) {
+         return this.x * VV.x + this.y * VV.y
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L233-L246` → after: `L363-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L363-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L363-L377) · [Before (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L233-L246)

```diff
-       static HSVtoRGBToRef(FF, jF, pF, HF) {
-         const oF = pF * jF,
-           vF = FF / 60,
-           WF = oF * (1 - Math.abs(vF % 2 - 1));
-         let tF = 0,
-           KF = 0,
-           zF = 0;
-         vF >= 0 && vF <= 1 ? (tF = oF, KF = WF) : vF >= 1 && vF <= 2 ? (tF = WF, KF = oF) : vF >= 2 && vF <= 3 ? (KF = oF, zF = WF) : vF >= 3 && vF <= 4 ? (KF = WF, zF = oF) : vF >= 4 && vF <= 5 ? (tF = WF, zF = oF) : vF >= 5 && vF <= 6 && (tF = oF, zF = WF);
-         const CF = pF - oF;
-         return HF.r = tF + CF, HF.g = KF + CF, HF.b = zF + CF, HF
-       }
-       static FromHSV(FF, jF, pF) {
-         const HF = new qF(0, 0, 0);
-         return qF.HSVtoRGBToRef(FF, jF, pF, HF), HF
+       static Zero() {
+         return new cV(0, 0)
+       }
+       static One() {
+         return new cV(1, 1)
+       }
+       static Random() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new cV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
+       }
+       static RandomToRef() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return (arguments.length > 2 ? arguments[2] : void 0).IPV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L248-L249` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L379-L380) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L248-L249)

```diff
-       static FromHexString(FF) {
-         return new qF(0, 0, 0).fromHexString(FF)
+       static get ZeroReadOnly() {
+         return cV._ZeroReadOnly
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L253` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L384) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L253)

```diff
-         return new qF(FF[jF], FF[jF + 1], FF[jF + 2])
+         return new cV(VV[XV], VV[XV + 1])
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L255-L258` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L386-L387) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L255-L258)

```diff
-       static FromArrayToRef(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           pF = arguments.length > 2 ? arguments[2] : void 0;
-         pF.r = FF[jF], pF.g = FF[jF + 1], pF.b = FF[jF + 2]
+       static FromArrayToRef(VV, XV, PV) {
+         return PV.x = VV[XV], PV.y = VV[XV + 1], PV
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L260-L261` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L389-L390) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L260-L261)

```diff
-       static FromInts(FF, jF, pF) {
-         return new qF(FF / 255, jF / 255, pF / 255)
+       static FromFloatsToRef(VV, XV, PV) {
+         return PV.IPV(VV, XV), PV
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L263-L265` → after: `L392-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L392-L397) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L263-L265)

```diff
-       static Lerp(FF, jF, pF) {
-         const HF = new qF(0, 0, 0);
-         return qF.LerpToRef(FF, jF, pF, HF), HF
+       static CatmullRom(VV, XV, PV, tV, pV) {
+         const fV = pV * pV,
+           IV = pV * fV,
+           SV = .5 * (2 * XV.x + (-VV.x + PV.x) * pV + (2 * VV.x - 5 * XV.x + 4 * PV.x - tV.x) * fV + (-VV.x + 3 * XV.x - 3 * PV.x + tV.x) * IV),
+           gV = .5 * (2 * XV.y + (-VV.y + PV.y) * pV + (2 * VV.y - 5 * XV.y + 4 * PV.y - tV.y) * fV + (-VV.y + 3 * XV.y - 3 * PV.y + tV.y) * IV);
+         return new cV(SV, gV)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L267-L268` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L399-L405) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L267-L268)

```diff
-       static LerpToRef(FF, jF, pF, HF) {
-         HF.r = FF.r + (jF.r - FF.r) * pF, HF.g = FF.g + (jF.g - FF.g) * pF, HF.b = FF.b + (jF.b - FF.b) * pF
+       static ClampToRef(VV, XV, PV, tV) {
+         return tV.x = (0, SV.Clamp)(VV.x, XV.x, PV.x), tV.y = (0, SV.Clamp)(VV.y, XV.y, PV.y), tV
+       }
+       static Clamp(VV, XV, PV) {
+         const tV = (0, SV.Clamp)(VV.x, XV.x, PV.x),
+           pV = (0, SV.Clamp)(VV.y, XV.y, PV.y);
+         return new cV(tV, pV)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L277-L280` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L414-L416) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L277-L280)

```diff
-           gF = FF.r * tF + pF.r * KF + jF.r * zF + HF.r * CF,
-           iF = FF.g * tF + pF.g * KF + jF.g * zF + HF.g * CF,
-           lF = FF.b * tF + pF.b * KF + jF.b * zF + HF.b * CF;
-         return new qF(gF, iF, lF)
+           bV = VV.x * SV + PV.x * gV + XV.x * jV + tV.x * ZV,
+           kV = VV.y * SV + PV.y * gV + XV.y * jV + tV.y * ZV;
+         return new cV(bV, kV)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L283-L284` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L419) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L283-L284)

```diff
-         const vF = qF.Black();
-         return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF), vF
+         return this.Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, new cV)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L288` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L423) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L288)

```diff
-         vF.r = 6 * (WF - oF) * FF.r + (3 * WF - 4 * oF + 1) * jF.r + 6 * (-WF + oF) * pF.r + (3 * WF - 2 * oF) * HF.r, vF.g = 6 * (WF - oF) * FF.g + (3 * WF - 4 * oF + 1) * jF.g + 6 * (-WF + oF) * pF.g + (3 * WF - 2 * oF) * HF.g, vF.b = 6 * (WF - oF) * FF.b + (3 * WF - 4 * oF + 1 … [truncated]
+         return fV.x = 6 * (IV - pV) * VV.x + (3 * IV - 4 * pV + 1) * XV.x + 6 * (-IV + pV) * PV.x + (3 * IV - 2 * pV) * tV.x, fV.y = 6 * (IV - pV) * VV.y + (3 * IV - 4 * pV + 1) * XV.y + 6 * (-IV + pV) * PV.y + (3 * IV - 2 * pV) * tV.y, fV
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L290-L291` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L425-L426) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L290-L291)

```diff
-       static Red() {
-         return new qF(1, 0, 0)
+       static Lerp(VV, XV, PV) {
+         return cV.LerpToRef(VV, XV, PV, new cV)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L293-L294` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L428-L429) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L293-L294)

```diff
-       static Green() {
-         return new qF(0, 1, 0)
+       static LerpToRef(VV, XV, PV, tV) {
+         return tV.x = VV.x + (XV.x - VV.x) * PV, tV.y = VV.y + (XV.y - VV.y) * PV, tV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L296-L297` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L431-L432) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L296-L297)

```diff
-       static Blue() {
-         return new qF(0, 0, 1)
+       static Dot(VV, XV) {
+         return VV.x * XV.x + VV.y * XV.y
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L299-L300` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L434-L435) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L299-L300)

```diff
-       static Black() {
-         return new qF(0, 0, 0)
+       static Normalize(VV) {
+         return cV.NormalizeToRef(VV, new cV)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L302-L303` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L437-L438) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L302-L303)

```diff
-       static get BlackReadOnly() {
-         return qF._BlackReadOnly
+       static NormalizeToRef(VV, XV) {
+         return VV.normalizeToRef(XV), XV
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L305-L306` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L440-L443) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L305-L306)

```diff
-       static White() {
-         return new qF(1, 1, 1)
+       static Minimize(VV, XV) {
+         const PV = VV.x < XV.x ? VV.x : XV.x,
+           tV = VV.y < XV.y ? VV.y : XV.y;
+         return new cV(PV, tV)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L308-L309` → after: `L445-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L445-L448) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L308-L309)

```diff
-       static Purple() {
-         return new qF(.5, 0, .5)
+       static Maximize(VV, XV) {
+         const PV = VV.x > XV.x ? VV.x : XV.x,
+           tV = VV.y > XV.y ? VV.y : XV.y;
+         return new cV(PV, tV)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L311-L312` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L450-L451) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L311-L312)

```diff
-       static Magenta() {
-         return new qF(1, 0, 1)
+       static Transform(VV, XV) {
+         return cV.TransformToRef(VV, XV, new cV)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L314-L315` → after: `L453-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L453-L457) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L314-L315)

```diff
-       static Yellow() {
-         return new qF(1, 1, 0)
+       static TransformToRef(VV, XV, PV) {
+         const tV = XV.m,
+           pV = VV.x * tV[0] + VV.y * tV[4] + tV[12],
+           fV = VV.x * tV[1] + VV.y * tV[5] + tV[13];
+         return PV.x = pV, PV.y = fV, PV
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L317-L318` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L459-L464) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L317-L318)

```diff
-       static Gray() {
-         return new qF(.5, .5, .5)
+       static PointInTriangle(VV, XV, PV, tV) {
+         const pV = .5 * (-PV.y * tV.x + XV.y * (-PV.x + tV.x) + XV.x * (PV.y - tV.y) + PV.x * tV.y),
+           fV = pV < 0 ? -1 : 1,
+           IV = (XV.y * tV.x - XV.x * tV.y + (tV.y - XV.y) * VV.x + (XV.x - tV.x) * VV.y) * fV,
+           SV = (XV.x * PV.y - XV.y * PV.x + (XV.y - PV.y) * VV.x + (PV.x - XV.x) * VV.y) * fV;
+         return IV > 0 && SV > 0 && IV + SV < 2 * pV * fV
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L320-L321` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L466-L467) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L320-L321)

```diff
-       static Teal() {
-         return new qF(0, 1, 1)
+       static Distance(VV, XV) {
+         return Math.sqrt(cV.DistanceSquared(VV, XV))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L323-L324` → after: `L469-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L469-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L469-L486) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L323-L324)

```diff
-       static Random() {
-         return new qF(Math.random(), Math.random(), Math.random())
+       static DistanceSquared(VV, XV) {
+         const PV = VV.x - XV.x,
+           tV = VV.y - XV.y;
+         return PV * PV + tV * tV
+       }
+       static Center(VV, XV) {
+         return cV.CenterToRef(VV, XV, new cV)
+       }
+       static CenterToRef(VV, XV, PV) {
+         return PV.IPV((VV.x + XV.x) / 2, (VV.y + XV.y) / 2)
+       }
+       static DistanceOfPointFromSegment(VV, XV, PV) {
+         const tV = cV.DistanceSquared(XV, PV);
+         if (0 === tV) return cV.Distance(VV, XV);
+         const pV = PV.subtract(XV),
+           fV = Math.max(0, Math.min(1, cV.Dot(VV.subtract(XV), pV) / tV)),
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L327` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L489) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L327)

```diff
-     qF._V8PerformanceHack = new qF(.5, .5, .5), qF._BlackReadOnly = qF.Black();
+     cV._V8PerformanceHack = new cV(.5, .5), cV._ZeroReadOnly = cV.Zero();
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L332-L334` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L512-L523) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L332-L334)

```diff
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = FF, this.g = jF, this.b = pF, this.a = HF
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this._isDirty = !0, this._x = VV, this._y = XV, this._z = PV
+       }
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
+       }
+       getClassName() {
+         return "hL"
+       }
+       getHashCode() {
+         let VV = ZV(this._x);
+         return VV = 397 * VV ^ ZV(this._y), VV = 397 * VV ^ ZV(this._z), VV
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L336-L337` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L525-L526) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L336-L337)

```diff
-       RvF() {
-         return [this.r, this.g, this.b, this.a]
+       lfV() {
+         return [this._x, this._y, this._z]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L341` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L530) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L341)

```diff
-         return FF[jF] = this.r, FF[jF + 1] = this.g, FF[jF + 2] = this.b, FF[jF + 3] = this.a, this
+         return VV[XV] = this._x, VV[XV + 1] = this._y, VV[XV + 2] = this._z, this
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L345` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L534) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L345)

```diff
-         return this.r = FF[jF], this.g = FF[jF + 1], this.b = FF[jF + 2], this.a = FF[jF + 3], this
+         return bV.FromArrayToRef(VV, XV, this), this
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L347-L348` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L536-L543) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L347-L348)

```diff
-       equals(FF) {
-         return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b && this.a === FF.a
+       toQuaternion() {
+         return LV.RotationYawPitchRoll(this._y, this._x, this._z)
+       }
+       addInPlace(VV) {
+         return this._x += VV._x, this._y += VV._y, this._z += VV._z, this._isDirty = !0, this
+       }
+       addInPlaceFromFloats(VV, XV, PV) {
+         return this._x += VV, this._y += XV, this._z += PV, this._isDirty = !0, this
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L351` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L546) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L351)

```diff
-         return new gF(this.r + FF.r, this.g + FF.g, this.b + FF.b, this.a + FF.a)
+         return new bV(this._x + VV._x, this._y + VV._y, this._z + VV._z)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L354-L357` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L549) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L354-L357)

```diff
-         return jF.r = this.r + FF.r, jF.g = this.g + FF.g, jF.b = this.b + FF.b, jF.a = this.a + FF.a, jF
-       }
-       addInPlace(FF) {
-         return this.r += FF.r, this.g += FF.g, this.b += FF.b, this.a += FF.a, this
+         return XV._x = this._x + VV._x, XV._y = this._y + VV._y, XV._z = this._z + VV._z, XV._isDirty = !0, XV
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L359-L360` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L551-L552) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L359-L360)

```diff
-       addInPlaceFromFloats(FF, jF, pF, HF) {
-         return this.r += FF, this.g += jF, this.b += pF, this.a += HF, this
+       UgV(VV) {
+         return this._x -= VV._x, this._y -= VV._y, this._z -= VV._z, this._isDirty = !0, this
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L363` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L555) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L363)

```diff
-         return new gF(this.r - FF.r, this.g - FF.g, this.b - FF.b, this.a - FF.a)
+         return new bV(this._x - VV._x, this._y - VV._y, this._z - VV._z)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L366` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L558) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L366)

```diff
-         return jF.r = this.r - FF.r, jF.g = this.g - FF.g, jF.b = this.b - FF.b, jF.a = this.a - FF.a, jF
+         return this.subtractFromFloatsToRef(VV._x, VV._y, VV._z, XV)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L368-L369` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L560-L561) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L368-L369)

```diff
-       ZKF(FF) {
-         return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this.a -= FF.a, this
+       subtractFromFloats(VV, XV, PV) {
+         return new bV(this._x - VV, this._y - XV, this._z - PV)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L371-L372` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L563-L564) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L371-L372)

```diff
-       subtractFromFloats(FF, jF, pF, HF) {
-         return new gF(this.r - FF, this.g - jF, this.b - pF, this.a - HF)
+       subtractFromFloatsToRef(VV, XV, PV, tV) {
+         return tV._x = this._x - VV, tV._y = this._y - XV, tV._z = this._z - PV, tV._isDirty = !0, tV
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L374-L375` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L566-L567) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L374-L375)

```diff
-       subtractFromFloatsToRef(FF, jF, pF, HF, oF) {
-         return oF.r = this.r - FF, oF.g = this.g - jF, oF.b = this.b - pF, oF.a = this.a - HF, oF
+       GL() {
+         return new bV(-this._x, -this._y, -this._z)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L377-L378` → after: `L569-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L569-L573) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L377-L378)

```diff
-       scale(FF) {
-         return new gF(this.r * FF, this.g * FF, this.b * FF, this.a * FF)
+       negateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       }
+       negateToRef(VV) {
+         return VV._x = -1 * this._x, VV._y = -1 * this._y, VV._z = -1 * this._z, VV._isDirty = !0, VV
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L381` → after: `L576-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L576-L579) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L381)

```diff
-         return this.r *= FF, this.g *= FF, this.b *= FF, this.a *= FF, this
+         return this._x *= VV, this._y *= VV, this._z *= VV, this._isDirty = !0, this
+       }
+       scale(VV) {
+         return new bV(this._x * VV, this._y * VV, this._z * VV)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L384` → after: `L582-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L582-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L582-L611) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L384)

```diff
-         return jF.r = this.r * FF, jF.g = this.g * FF, jF.b = this.b * FF, jF.a = this.a * FF, jF
+         return XV._x = this._x * VV, XV._y = this._y * VV, XV._z = this._z * VV, XV._isDirty = !0, XV
+       }
+       getNormalToRef(VV) {
+         const XV = this.length();
+         let PV = Math.acos(this._y / XV);
+         const tV = Math.atan2(this._z, this._x);
+         PV > Math.PI / 2 ? PV -= Math.PI / 2 : PV += Math.PI / 2;
+         const pV = XV * Math.sin(PV) * Math.cos(tV),
+           fV = XV * Math.cos(PV),
+           IV = XV * Math.sin(PV) * Math.sin(tV);
+         return VV.set(pV, fV, IV), VV
+       }
+       applyRotationQuaternionToRef(VV, XV) {
+         const PV = this._x,
+           tV = this._y,
+           pV = this._z,
+ ... (14 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L387` → after: `L614-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L614-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L614-L631) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L387)

```diff
-         return jF.r += this.r * FF, jF.g += this.g * FF, jF.b += this.b * FF, jF.a += this.a * FF, jF
+         return XV._x += this._x * VV, XV._y += this._y * VV, XV._z += this._z * VV, XV._isDirty = !0, XV
+       }
+       projectOnPlane(VV, XV) {
+         return this.projectOnPlaneToRef(VV, XV, new bV)
+       }
+       projectOnPlaneToRef(VV, XV, PV) {
+         const tV = VV.normal,
+           pV = VV.d,
+           fV = wV.hL[0];
+         this.subtractToRef(XV, fV), fV.normalize();
+         const IV = bV.Dot(fV, tV);
+         if (Math.abs(IV) < 1e-10) PV.KXV(1 / 0);
+         else {
+           const VV = -(bV.Dot(XV, tV) + pV) / IV,
+             SV = fV.scaleInPlace(VV);
+           XV.addToRef(SV, PV)
+ ... (2 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L389-L393` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L633-L634) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L389-L393)

```diff
-       clampToRef() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           pF = arguments.length > 2 ? arguments[2] : void 0;
-         return pF.r = (0, vF.Clamp)(this.r, FF, jF), pF.g = (0, vF.Clamp)(this.g, FF, jF), pF.b = (0, vF.Clamp)(this.b, FF, jF), pF.a = (0, vF.Clamp)(this.a, FF, jF), pF
+       equals(VV) {
+         return VV && this._x === VV._x && this._y === VV._y && this._z === VV._z
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L395-L396` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L636-L638) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L395-L396)

```diff
-       multiply(FF) {
-         return new gF(this.r * FF.r, this.g * FF.g, this.b * FF.b, this.a * FF.a)
+       equalsWithEpsilon(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
+         return VV && (0, SV.WithinEpsilon)(this._x, VV._x, XV) && (0, SV.WithinEpsilon)(this._y, VV._y, XV) && (0, SV.WithinEpsilon)(this._z, VV._z, XV)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L398-L399` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L640-L641) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L398-L399)

```diff
-       multiplyToRef(FF, jF) {
-         return jF.r = this.r * FF.r, jF.g = this.g * FF.g, jF.b = this.b * FF.b, jF.a = this.a * FF.a, jF
+       mgV(VV, XV, PV) {
+         return this._x === VV && this._y === XV && this._z === PV
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L402` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L644) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L402)

```diff
-         return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this.a *= FF.a, this
+         return this._x *= VV._x, this._y *= VV._y, this._z *= VV._z, this._isDirty = !0, this
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L404-L405` → after: `L646-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L646-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L646-L653) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L404-L405)

```diff
-       multiplyByFloats(FF, jF, pF, HF) {
-         return new gF(this.r * FF, this.g * jF, this.b * pF, this.a * HF)
+       multiply(VV) {
+         return this.multiplyByFloats(VV._x, VV._y, VV._z)
+       }
+       multiplyToRef(VV, XV) {
+         return XV._x = this._x * VV._x, XV._y = this._y * VV._y, XV._z = this._z * VV._z, XV._isDirty = !0, XV
+       }
+       multiplyByFloats(VV, XV, PV) {
+         return new bV(this._x * VV, this._y * XV, this._z * PV)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L408` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L656) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L408)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return new bV(this._x / VV._x, this._y / VV._y, this._z / VV._z)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L411` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L659) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L411)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return XV._x = this._x / VV._x, XV._y = this._y / VV._y, XV._z = this._z / VV._z, XV._isDirty = !0, XV
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L414` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L662) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L414)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return this._x = this._x / VV._x, this._y = this._y / VV._y, this._z = this._z / VV._z, this._isDirty = !0, this
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L417` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L665) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L417)

```diff
-         return this.r = Math.min(this.r, FF.r), this.g = Math.min(this.g, FF.g), this.b = Math.min(this.b, FF.b), this.a = Math.min(this.a, FF.a), this
+         return this.minimizeInPlaceFromFloats(VV._x, VV._y, VV._z)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L420` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L668) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L420)

```diff
-         return this.r = Math.max(this.r, FF.r), this.g = Math.max(this.g, FF.g), this.b = Math.max(this.b, FF.b), this.a = Math.max(this.a, FF.a), this
+         return this.maximizeInPlaceFromFloats(VV._x, VV._y, VV._z)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L422-L423` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L670-L671) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L422-L423)

```diff
-       minimizeInPlaceFromFloats(FF, jF, pF, HF) {
-         return this.r = Math.min(FF, this.r), this.g = Math.min(jF, this.g), this.b = Math.min(pF, this.b), this.a = Math.min(HF, this.a), this
+       minimizeInPlaceFromFloats(VV, XV, PV) {
+         return VV < this._x && (this.x = VV), XV < this._y && (this.y = XV), PV < this._z && (this.z = PV), this
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L425-L426` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L673-L686) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L425-L426)

```diff
-       maximizeInPlaceFromFloats(FF, jF, pF, HF) {
-         return this.r = Math.max(FF, this.r), this.g = Math.max(jF, this.g), this.b = Math.max(pF, this.b), this.a = Math.max(HF, this.a), this
+       maximizeInPlaceFromFloats(VV, XV, PV) {
+         return VV > this._x && (this.x = VV), XV > this._y && (this.y = XV), PV > this._z && (this.z = PV), this
+       }
+       isNonUniformWithinEpsilon(VV) {
+         const XV = Math.abs(this._x),
+           PV = Math.abs(this._y);
+         if (!(0, SV.WithinEpsilon)(XV, PV, VV)) return !0;
+         const tV = Math.abs(this._z);
+         return !(0, SV.WithinEpsilon)(XV, tV, VV) || !(0, SV.WithinEpsilon)(PV, tV, VV)
+       }
+       get isNonUniform() {
+         const VV = Math.abs(this._x);
+         if (VV !== Math.abs(this._y)) return !0;
+         return VV !== Math.abs(this._z)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L429` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L689) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L429)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return VV._x = Math.floor(this._x), VV._y = Math.floor(this._y), VV._z = Math.floor(this._z), VV._isDirty = !0, VV
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L432` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L692) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L432)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return new bV(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L435` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L695) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L435)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return VV._x = this._x - Math.floor(this._x), VV._y = this._y - Math.floor(this._y), VV._z = this._z - Math.floor(this._z), VV._isDirty = !0, VV
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L438` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L698) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L438)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return new bV(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L440-L441` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L700-L701) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L440-L441)

```diff
-       wi() {
-         throw new ReferenceError("Can not negate a color")
+       length() {
+         return Math.sqrt(this.lengthSquared())
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L443-L444` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L703-L704) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L443-L444)

```diff
-       negateInPlace() {
-         throw new ReferenceError("Can not negate a color")
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L446-L447` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L706-L707) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L446-L447)

```diff
-       negateToRef(FF) {
-         throw new ReferenceError("Can not negate a color")
+       get hasAZeroComponent() {
+         return this._x * this._y * this._z === 0
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L449-L451` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L709-L710) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L449-L451)

```diff
-       equalsWithEpsilon(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.b;
-         return (0, vF.WithinEpsilon)(this.r, FF.r, jF) && (0, vF.WithinEpsilon)(this.g, FF.g, jF) && (0, vF.WithinEpsilon)(this.b, FF.b, jF) && (0, vF.WithinEpsilon)(this.a, FF.a, jF)
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L453-L454` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L712-L715) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L453-L454)

```diff
-       wKF(FF, jF, pF, HF) {
-         return this.r === FF && this.g === jF && this.b === pF && this.a === HF
+       reorderInPlace(VV) {
+         if ("xyz" === (VV = VV.toLowerCase())) return this;
+         const XV = wV.hL[0].oB(this);
+         return this.x = XV[VV[0]], this.y = XV[VV[1]], this.z = XV[VV[2]], this
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L456-L457` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L717-L718) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L456-L457)

```diff
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
+       rotateByQuaternionToRef(VV, XV) {
+         return VV.toRotationMatrix(wV.Matrix[0]), bV.TransformCoordinatesToRef(this, wV.Matrix[0], XV), XV
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L459-L460` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L720-L721) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L459-L460)

```diff
-       getClassName() {
-         return "Color4"
+       rotateByQuaternionAroundPointToRef(VV, XV, PV) {
+         return this.subtractToRef(XV, wV.hL[0]), wV.hL[0].rotateByQuaternionToRef(VV, wV.hL[0]), XV.addToRef(wV.hL[0], PV), PV
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L462-L464` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L723-L734) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L462-L464)

```diff
-       getHashCode() {
-         let FF = 255 * this.r | 0;
-         return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF = 397 * FF ^ 255 * this.a, FF
+       cross(VV) {
+         return bV.CrossToRef(this, VV, new bV)
+       }
+       normalizeFromLength(VV) {
+         return 0 === VV || 1 === VV ? this : this.scaleInPlace(1 / VV)
+       }
+       normalizeToNew() {
+         return this.normalizeToRef(new bV)
+       }
+       normalizeToRef(VV) {
+         const XV = this.length();
+         return 0 === XV || 1 === XV ? (VV._x = this._x, VV._y = this._y, VV._z = this._z, VV._isDirty = !0, VV) : this.scaleToRef(1 / XV, VV)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L467` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L737) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L467)

```diff
-         return (new gF).wT(this)
+         return new bV(this._x, this._y, this._z)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L470` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L740) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L470)

```diff
-         return this.r = FF.r, this.g = FF.g, this.b = FF.b, this.a = FF.a, this
+         return this.IPV(VV._x, VV._y, VV._z)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L472-L473` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L742-L743) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L472-L473)

```diff
-       FpF(FF, jF, pF, HF) {
-         return this.r = FF, this.g = jF, this.b = pF, this.a = HF, this
+       IPV(VV, XV, PV) {
+         return this._x = VV, this._y = XV, this._z = PV, this._isDirty = !0, this
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L475-L476` → after: `L745-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L745-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L745-L808) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L475-L476)

```diff
-       set(FF, jF, pF, HF) {
-         return this.FpF(FF, jF, pF, HF)
+       set(VV, XV, PV) {
+         return this.IPV(VV, XV, PV)
+       }
+       KXV(VV) {
+         return this._x = this._y = this._z = VV, this._isDirty = !0, this
+       }
+       static GetClipFactor(VV, XV, PV, tV) {
+         const pV = bV.Dot(VV, PV);
+         return (pV - tV) / (pV - bV.Dot(XV, PV))
+       }
+       static GetAngleBetweenVectors(VV, XV, PV) {
+         const tV = VV.normalizeToRef(wV.hL[1]),
+           pV = XV.normalizeToRef(wV.hL[2]);
+         let fV = bV.Dot(tV, pV);
+         fV = (0, SV.Clamp)(fV, -1, 1);
+         const IV = Math.acos(fV),
+ ... (48 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L478-L479` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L810-L811) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L478-L479)

```diff
-       OjF(FF) {
-         return this.r = this.g = this.b = this.a = FF, this
+       static FromFloatArray(VV, XV) {
+         return bV.FromArray(VV, XV)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L481-L488` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L813-L814) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L481-L488)

```diff
-       toHexString() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const jF = Math.round(255 * this.r),
-           pF = Math.round(255 * this.g),
-           HF = Math.round(255 * this.b);
-         if (FF) return "#" + (0, vF.ToHex)(jF) + (0, vF.ToHex)(pF) + (0, vF.ToHex)(HF);
-         const oF = Math.round(255 * this.a);
-         return "#" + (0, vF.ToHex)(jF) + (0, vF.ToHex)(pF) + (0, vF.ToHex)(HF) + (0, vF.ToHex)(oF)
+       static FromArrayToRef(VV, XV, PV) {
+         return PV._x = VV[XV], PV._y = VV[XV + 1], PV._z = VV[XV + 2], PV._isDirty = !0, PV
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L490-L491` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L816-L817) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L490-L491)

```diff
-       fromHexString(FF) {
-         return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255, 9 === FF.length && (this.a = parseInt(FF.substrin … [truncated]
+       static FromFloatArrayToRef(VV, XV, PV) {
+         return bV.FromArrayToRef(VV, XV, PV)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L493-L496` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L819-L820) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L493-L496)

```diff
-       toLinearSpace() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const jF = new gF;
-         return this.toLinearSpaceToRef(jF, FF), jF
+       static FromFloatsToRef(VV, XV, PV, tV) {
+         return tV.IPV(VV, XV, PV), tV
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L498-L499` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L822-L823) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L498-L499)

```diff
-       toLinearSpaceToRef(FF) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = KF(this.r), FF.g = KF(this.g), FF.b = KF(this.b)) : (FF.r = tF(this.r), FF.g = tF(this.g), FF.b = tF(this.b)), FF.a = this.a, this
+       static Zero() {
+         return new bV(0, 0, 0)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L501-L504` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L825-L826) · [Before (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L501-L504)

```diff
-       toGammaSpace() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const jF = new gF;
-         return this.toGammaSpaceToRef(jF, FF), jF
+       static One() {
+         return new bV(1, 1, 1)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L506-L507` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L828-L829) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L506-L507)

```diff
-       toGammaSpaceToRef(FF) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = CF(this.r), FF.g = CF(this.g), FF.b = CF(this.b)) : (FF.r = zF(this.r), FF.g = zF(this.g), FF.b = zF(this.b)), FF.a = this.a, this
+       static Up() {
+         return new bV(0, 1, 0)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L509-L510` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L831-L832) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L509-L510)

```diff
-       static FromHexString(FF) {
-         return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length ? new gF(0, 0, 0, 0) : new gF(0, 0, 0, 1).fromHexString(FF)
+       static get UpReadOnly() {
+         return bV._UpReadOnly
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L512-L513` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L834-L835) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L512-L513)

```diff
-       static Lerp(FF, jF, pF) {
-         return gF.LerpToRef(FF, jF, pF, new gF)
+       static get DownReadOnly() {
+         return bV._DownReadOnly
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L515-L516` → after: `L837-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L837-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L837-L933) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L515-L516)

```diff
-       static LerpToRef(FF, jF, pF, HF) {
-         return HF.r = FF.r + (jF.r - FF.r) * pF, HF.g = FF.g + (jF.g - FF.g) * pF, HF.b = FF.b + (jF.b - FF.b) * pF, HF.a = FF.a + (jF.a - FF.a) * pF, HF
+       static get RightReadOnly() {
+         return bV._RightReadOnly
+       }
+       static get LeftReadOnly() {
+         return bV._LeftReadOnly
+       }
+       static get LeftHandedForwardReadOnly() {
+         return bV._LeftHandedForwardReadOnly
+       }
+       static get RightHandedForwardReadOnly() {
+         return bV._RightHandedForwardReadOnly
+       }
+       static get LeftHandedBackwardReadOnly() {
+         return bV._LeftHandedBackwardReadOnly
+       }
+       static get RightHandedBackwardReadOnly() {
+ ... (81 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L525-L529` → after: `L942-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L942-L945) · [Before (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L525-L529)

```diff
-           qF = FF.r * tF + pF.r * KF + jF.r * zF + HF.r * CF,
-           iF = FF.g * tF + pF.g * KF + jF.g * zF + HF.g * CF,
-           lF = FF.b * tF + pF.b * KF + jF.b * zF + HF.b * CF,
-           sF = FF.a * tF + pF.a * KF + jF.a * zF + HF.a * CF;
-         return new gF(qF, iF, lF, sF)
+           cV = VV._x * SV + PV._x * gV + XV._x * jV + tV._x * ZV,
+           kV = VV._y * SV + PV._y * gV + XV._y * jV + tV._y * ZV,
+           LV = VV._z * SV + PV._z * gV + XV._z * jV + tV._z * ZV;
+         return new bV(cV, kV, LV)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L537` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L953) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L537)

```diff
-         vF.r = 6 * (WF - oF) * FF.r + (3 * WF - 4 * oF + 1) * jF.r + 6 * (-WF + oF) * pF.r + (3 * WF - 2 * oF) * HF.r, vF.g = 6 * (WF - oF) * FF.g + (3 * WF - 4 * oF + 1) * jF.g + 6 * (-WF + oF) * pF.g + (3 * WF - 2 * oF) * HF.g, vF.b = 6 * (WF - oF) * FF.b + (3 * WF - 4 * oF + 1 … [truncated]
+         return fV._x = 6 * (IV - pV) * VV._x + (3 * IV - 4 * pV + 1) * XV._x + 6 * (-IV + pV) * PV._x + (3 * IV - 2 * pV) * tV._x, fV._y = 6 * (IV - pV) * VV._y + (3 * IV - 4 * pV + 1) * XV._y + 6 * (-IV + pV) * PV._y + (3 * IV - 2 * pV) * tV._y, fV._z = 6 * (IV - pV) * VV._z + ( … [truncated]
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L539-L541` → after: `L955-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L955-L957) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L539-L541)

```diff
-       static FromColor3(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new gF(FF.r, FF.g, FF.b, jF)
+       static Lerp(VV, XV, PV) {
+         const tV = new bV(0, 0, 0);
+         return bV.LerpToRef(VV, XV, PV, tV), tV
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L543-L545` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L959-L960) · [Before (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L543-L545)

```diff
-       static FromArray(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new gF(FF[jF], FF[jF + 1], FF[jF + 2], FF[jF + 3])
+       static LerpToRef(VV, XV, PV, tV) {
+         return tV._x = VV._x + (XV._x - VV._x) * PV, tV._y = VV._y + (XV._y - VV._y) * PV, tV._z = VV._z + (XV._z - VV._z) * PV, tV._isDirty = !0, tV
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L547-L550` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L962-L963) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L547-L550)

```diff
-       static FromArrayToRef(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           pF = arguments.length > 2 ? arguments[2] : void 0;
-         pF.r = FF[jF], pF.g = FF[jF + 1], pF.b = FF[jF + 2], pF.a = FF[jF + 3]
+       static Dot(VV, XV) {
+         return VV._x * XV._x + VV._y * XV._y + VV._z * XV._z
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L552-L553` → after: `L965-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L965-L966) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L552-L553)

```diff
-       static FromInts(FF, jF, pF, HF) {
-         return new gF(FF / 255, jF / 255, pF / 255, HF / 255)
+       dot(VV) {
+         return this._x * VV._x + this._y * VV._y + this._z * VV._z
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L555-L563` → after: `L968-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L968-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L968-L2265) · [Before (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L555-L563)

```diff
-       static CheckColors4(FF, jF) {
-         if (FF.length === 3 * jF) {
-           const jF = [];
-           for (let pF = 0; pF < FF.length; pF += 3) {
-             const HF = pF / 3 * 4;
-             jF[HF] = FF[pF], jF[HF + 1] = FF[pF + 1], jF[HF + 2] = FF[pF + 2], jF[HF + 3] = 1
-           }
-           return jF
-         }
+       static Cross(VV, XV) {
+         const PV = new bV;
+         return bV.CrossToRef(VV, XV, PV), PV
+       }
+       static CrossToRef(VV, XV, PV) {
+         const tV = VV._y * XV._z - VV._z * XV._y,
+           pV = VV._z * XV._x - VV._x * XV._z,
+           fV = VV._x * XV._y - VV._y * XV._x;
+         return PV.IPV(tV, pV, fV), PV
+       }
+       static Normalize(VV) {
+         const XV = bV.Zero();
+         return bV.NormalizeToRef(VV, XV), XV
+       }
+       static NormalizeToRef(VV, XV) {
+         return VV.normalizeToRef(XV), XV
+ ... (1282 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L567` → after: `L2736-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2736-L2738) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L567)

```diff
-     gF._V8PerformanceHack = new gF(.5, .5, .5, .5);
+     TV._IdentityReadOnly = TV.Identity();
+     class wV {}
+     wV.hL = (0, pV.d)(11, bV.Zero), wV.Matrix = (0, pV.d)(2, TV.Identity), wV.Quaternion = (0, pV.d)(3, LV.Zero);
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L569` → after: `L2740-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2740-L2741) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L569)

```diff
-     iF.Color3 = (0, HF.d)(3, qF.Black), iF.Color4 = (0, HF.d)(3, (() => new gF(0, 0, 0, 0)));
+     nV.Vector2 = (0, pV.d)(3, cV.Zero), nV.hL = (0, pV.d)(13, bV.Zero), nV.Vector4 = (0, pV.d)(3, kV.Zero), nV.Quaternion = (0, pV.d)(3, LV.Zero), nV.Matrix = (0, pV.d)(8, TV.Identity);
+     const eV = TV.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L587` → after: `L2766-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2766-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2766-L2780) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L587)

```diff
-       }), (0, WF.d)("BABYLON.Color3", qF), (0, WF.d)("BABYLON.Color4", gF))
+       }), Object.defineProperties(LV.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(TV.prototype, {
+         dimension: {
+           value: [4, 4]
+         },
+         rank: {
+           value: 2
+         }
+       }), (0, jV.g)("BABYLON.Vector2", cV), (0, jV.g)("BABYLON.Vector3", bV), (0, jV.g)("BABYLON.Vector4", kV), (0, jV.g)("BABYLON.Matrix", TV))
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L590` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2783) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L590)

```diff
-   39416: (FF, jF, pF) => {
+   39997: (VV, XV, PV) => {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L592-L594` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2785) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L592-L594)

```diff
-       b: () => vF,
-       e: () => HF,
-       g: () => oF
+       b: () => IV
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L596-L754` → after: `L2787-L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2787-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2787-L2800) · [Before (L596-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L596-L754)

```diff
-     const HF = 1 / 2.2,
-       oF = 2.2;
-     Math.sqrt(5);
-     let vF = .001
-   },
-   39433: (FF, jF, pF) => {
-     function HF(FF) {
-       return parseInt(FF.toString().replace(/\W/g, ""))
-     }
- 
-     function oF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(FF - jF) <= pF
-     }
- 
-     function vF(FF, jF, pF) {
- ... (143 more removed lines; see GitHub link above)
+     const tV = "undefined" !== typeof WeakRef;
+     class pV {
+       constructor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = arguments.length > 2 ? arguments[2] : void 0,
+           tV = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(VV, XV, PV, tV)
+       }
+       initialize(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = arguments.length > 2 ? arguments[2] : void 0,
+           tV = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = VV, this.skipNextObservers = XV, this.target = PV, this.currentTarget = tV, this
+       }
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L756-L758` → after: `L2802-L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2802-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2802-L2810) · [Before (L756-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L756-L758)

```diff
- 
-     function oF(FF, jF) {
-       return HF(FF, jF)
+     class fV {
+       constructor(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = VV, this.mask = XV, this.scope = PV, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(VV)
+       }
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L760-L774` → after: `L2812-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2812-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2812-L2836) · [Before (L760-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L760-L774)

```diff
-     pF.d(jF, {
-       d: () => HF,
-       f: () => oF,
-       j: () => WF
-     });
-     const vF = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function WF(FF, jF) {
-       const pF = vF.map((pF => function(FF, jF, pF) {
-         const HF = FF[jF];
-         if ("function" !== typeof HF) return null;
-         const oF = function() {
-           const HF = FF.length,
-             vF = oF.previous.apply(FF, arguments);
-           return pF(jF, HF), vF
+     class IV {
+       static FromPromise(VV, XV) {
+         const PV = new IV;
+         return VV.then((VV => {
+           PV.notifyObservers(VV)
+         })).catch((VV => {
+           if (!XV) throw VV;
+           XV.notifyObservers(VV)
+         })), PV
+       }
+       get observers() {
+         return this._observers
+       }
+       constructor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = XV, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new pV(0), VV && (this._onObserverAdded = VV)
+ ... (9 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L776-L780` → after: `L2838-L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2838-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2838-L2855) · [Before (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L776-L780)

```diff
-         return HF.next = oF, oF.previous = HF, FF[jF] = oF, () => {
-           const pF = oF.previous;
-           if (!pF) return;
-           const HF = oF.next;
-           HF ? (pF.next = HF, HF.previous = pF) : (pF.next = void 0, FF[jF] = pF), oF.next = void 0, oF.previous = void 0
+         return pV._remove = function() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const XV = IV.deref();
+           XV && (VV ? XV.remove(pV) : XV._remove(pV))
+         }, pV
+       }
+       addOnce(VV) {
+         return this.add(VV, void 0, void 0, void 0, !0)
+       }
+       remove(VV) {
+         if (!VV) return !1;
+         VV._remove = null;
+         return -1 !== this._observers.indexOf(VV) && (this._deferUnregister(VV), !0)
+       }
+       removeCallback(VV, XV) {
+         for (let PV = 0; PV < this._observers.length; PV++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L782-L784` → after: `L2857-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2857-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/278.js#L2857-L2915) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/278.js#L782-L784)

```diff
-       }(FF, pF, jF)));
-       return () => {
-         for (const FF of pF) FF?.()
+         return !1
+       }
+       _deferUnregister(VV) {
+         VV._willBeUnregistered || (this._numObserversMarkedAsDeleted++, VV.unregisterOnNextCall = !1, VV._willBeUnregistered = !0, setTimeout((() => {
+           this._remove(VV)
+         }), 0))
+       }
+       _remove(VV) {
+         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!VV) return !1;
+         const PV = this._observers.indexOf(VV);
+         return -1 !== PV && (XV && this._numObserversMarkedAsDeleted--, this._observers.splice(PV, 1), !0)
+       }
+       makeObserverTopPriority(VV) {
+         this._remove(VV, !1), this._observers.unshift(VV)
+       }
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   39427: (FF, jF, pF) => {
+   40089: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L6)

```diff
-       e: () => oF
+       d: () => cV,
+       e: () => bV,
+       h: () => TV,
+       l: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L11-L30) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L8)

```diff
-     var HF = pF(39429);
+     var tV = PV(39982),
+       pV = PV(39975),
+       fV = PV(40003),
+       IV = PV(40011);
+ 
+     function SV(VV) {
+       return Math.pow(VV, pV.l)
+     }
+ 
+     function gV(VV) {
+       return VV <= .04045 ? .0773993808 * VV : Math.pow(.947867299 * (VV + .055), 2.4)
+     }
+ 
+     function jV(VV) {
+       return Math.pow(VV, pV.h)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L10-L17` → after: `L32-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L32-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L32-L588) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L10-L17)

```diff
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     oF.Instances = [], oF.OnEnginesDisposedObservable = new HF.d, oF._LastCreatedScene = null, oF.UseFallbackTexture = !0, oF.FallbackTexture = ""
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = VV, this.g = XV, this.b = PV
+       }
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+       }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let VV = 255 * this.r | 0;
+         return VV = 397 * VV ^ 255 * this.g, VV = 397 * VV ^ 255 * this.b, VV
+       }
+ ... (541 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L19` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L590) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L19)

```diff
-   41087: (FF, jF, pF) => {
+   39975: (VV, XV, PV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L21` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L592-L594) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L21)

```diff
-       b: () => vF
+       e: () => fV,
+       h: () => tV,
+       l: () => pV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L23-L60` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L596-L599) · [Before (L23-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L23-L60)

```diff
-     var HF = pF(41093);
-     const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
-       ...FF
-     } : null : FF.clone(jF) : null;
-     class vF {
-       static DeepCopy(FF, jF, pF, vF) {
-         let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const tF = function(FF) {
-           const jF = [];
-           do {
-             const pF = Object.getOwnPropertyNames(FF);
-             for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
-           } while (FF = Object.getPrototypeOf(FF));
-           return jF
-         }(FF);
-         for (const zF of tF) {
- ... (22 more removed lines; see GitHub link above)
+     const tV = 1 / 2.2,
+       pV = 2.2;
+     Math.sqrt(5);
+     let fV = .001
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L62-L70` → after: `L601-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L601-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L601-L747) · [Before (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L62-L70)

```diff
-   40227: (FF, jF, pF) => {
-     function HF() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const jF = 16 * Math.random() | 0;
-         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
-       }))
-     }
-     pF.d(jF, {
-       b: () => HF
+   40003: (VV, XV, PV) => {
+     function tV(VV) {
+       return parseInt(VV.toString().replace(/\W/g, ""))
+     }
+ 
+     function pV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(VV - XV) <= PV
+     }
+ 
+     function fV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return VV < XV - tV || VV > PV + tV
+     }
+ 
+     function IV(VV, XV) {
+ ... (131 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L73` → after: `L750-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L750-L759) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L73)

```diff
-   41093: (FF, jF, pF) => {
+   39982: (VV, XV, PV) => {
+     function tV(VV, XV) {
+       const PV = [];
+       for (let tV = 0; tV < VV; ++tV) PV.push(XV());
+       return PV
+     }
+ 
+     function pV(VV, XV) {
+       return tV(VV, XV)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L75` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L761-L763) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L75)

```diff
-       e: () => HF
+       b: () => tV,
+       d: () => pV,
+       h: () => IV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L77-L142` → after: `L765-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L765-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L765-L786) · [Before (L77-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L77-L142)

```diff
-     class HF {
-       static _CheckLimit(FF, jF) {
-         let pF = HF._LogLimitOutputs[FF];
-         return pF ? pF.current++ : (pF = {
-           limit: jF,
-           current: 1
-         }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
-       }
-       static _GenerateLimitMessage(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const pF = HF._LogLimitOutputs[FF];
-         if (!pF || !HF.MessageLimitReached) return;
-         const oF = this._Levels[jF];
-         pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
-       }
-       static _AddLogEntry(FF) {
- ... (50 more removed lines; see GitHub link above)
+     const fV = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function IV(VV, XV) {
+       const PV = fV.map((PV => function(VV, XV, PV) {
+         const tV = VV[XV];
+         if ("function" !== typeof tV) return null;
+         const pV = function() {
+           const tV = VV.length,
+             fV = pV.previous.apply(VV, arguments);
+           return PV(XV, tV), fV
+         };
+         return tV.next = pV, pV.previous = tV, VV[XV] = pV, () => {
+           const PV = pV.previous;
+           if (!PV) return;
+           const tV = pV.next;
+           tV ? (PV.next = tV, tV.previous = PV) : (PV.next = void 0, VV[XV] = PV), pV.next = void 0, pV.previous = void 0
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L144` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L788) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L144)

```diff
-   39429: (FF, jF, pF) => {
+   40011: (VV, XV, PV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L146-L293` → after: `L790-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/279.js#L790-L791) · [Before (L146-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/279.js#L146-L293)

```diff
-       d: () => WF
-     });
-     const HF = "undefined" !== typeof WeakRef;
-     class oF {
-       constructor(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 ? arguments[2] : void 0,
-           HF = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(FF, jF, pF, HF)
-       }
-       initialize(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 ? arguments[2] : void 0,
-           HF = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = FF, this.skipNextObservers = jF, this.target = pF, this.currentTarget = HF, this
-       }
- ... (132 more removed lines; see GitHub link above)
+       d: () => fV,
+       g: () => pV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L12` → after: `L4-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L148) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L12)

```diff
-   39467: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => tF,
-       f: () => WF,
-       j: () => oF
-     });
-     const HF = 1024,
-       oF = 16,
-       vF = 36e4;
+   39991: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => pV
+     });
+     var tV = PV(39997);
+     class pV {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     pV.Instances = [], pV.OnEnginesDisposedObservable = new tV.b, pV._LastCreatedScene = null, pV.UseFallbackTexture = !0, pV.FallbackTexture = ""
+   },
+   41663: (VV, XV, PV) => {
+ ... (129 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L15-L35` → after: `L151-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L151-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/280.js#L151-L185) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/280.js#L15-L35)

```diff
-         this.boneCount = FF, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scale = new Float64Array(3 * FF).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let FF = 0; FF < this.boneCount; FF++)
-           if (0 !== this.touched[FF])
-             for (let jF = 3 * FF; jF < 3 * FF + 3; jF++) {
-               const FF = this.rotation[jF],
-                 pF = this.position[jF],
-                 WF = this.scale[jF];
-               FF >= -36e4 && FF <= vF || (this.rotation[jF] = KF(FF, vF)), pF >= -1024 && pF <= HF || (this.position[jF] = KF(pF, HF)), WF >= -oF && WF <= oF || (this.scale[jF] = KF(WF, oF, 1))
-             }
-       }
-       reset() {
-         for (let FF = 0; FF < this.boneCount; FF++)
-           if (0 !== this.touched[FF]) {
-             this.touched[FF] = 0;
- ... (5 more removed lines; see GitHub link above)
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = arguments.length > 2 ? arguments[2] : void 0,
+           tV = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(VV, XV, PV, tV)
+       }
+       initialize(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = arguments.length > 2 ? arguments[2] : void 0,
+           tV = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = VV, this.skipNextObservers = XV, this.target = PV, this.currentTarget = tV, this
+       }
+     }
+     class fV {
+       constructor(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = VV, this.mask = XV, this.scope = PV, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L37-L54` → after: `L187-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L187-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/280.js#L187-L216) · [Before (L37-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/280.js#L37-L54)

```diff
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Arra … [truncated]
-       }
-       touch(FF, jF, pF) {
-         0 === this.touched[FF] && (this.touched[FF] = 1, this.touchedBones[this.touchedCount++] = FF), this.boneWeight[FF] += jF, pF && (this.overrides[FF] = 1)
-       }
-       applyTo(FF, jF, pF) {
-         let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let oF = 0; oF < this.touchedCount; oF++) {
-           const vF = this.touchedBones[oF],
-             WF = this.boneWeight[vF];
-           if (pF || 1 === this.overrides[vF]) {
-             const pF = jF * Math.min(1, WF);
-             for (let jF = 3 * vF; jF < 3 * vF + 3; jF++) FF.rotation[jF] += (this.rotation[jF] / WF - FF.rotation[jF]) * pF, FF.position[jF] += (this.position[jF] / WF - FF.position[jF]) * pF, FF.scale[jF] += (1 + this.scaleDelta[jF] / WF - FF.scale[jF]) * pF
-           } else {
-             const pF = HF && WF > 1 ? jF / WF : jF;
-             for (let jF = 3 * vF; jF < 3 * vF + 3; jF++) FF.rotation[jF] += this.rotation[jF] * pF, FF.position[jF] += this.position[jF] * pF, FF.scale[jF] *= 1 + this.scaleDelta[jF] * pF
- ... (2 more removed lines; see GitHub link above)
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = XV, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new pV(0), VV && (this._onObserverAdded = VV)
+       }
+       add(VV) {
+         let XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           PV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (!VV) return null;
+         const pV = new fV(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
+         pV.unregisterOnNextCall = PV, XV ? this._observers.unshift(pV) : this._observers.push(pV), this._onObserverAdded && this._onObserverAdded(pV), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(pV, this._lastNotifiedValue);
+         const IV = tV ? new WeakRef(this) : {
+           deref: () => this
+         };
+         return pV._remove = function() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const XV = IV.deref();
+           XV && (VV ? XV.remove(pV) : XV._remove(pV))
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L58-L61` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/280.js#L259-L261) · [Before (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/280.js#L58-L61)

```diff
-         for (let FF = 0; FF < this.touchedCount; FF++) {
-           const jF = this.touchedBones[FF];
-           this.touched[jF] = 0, this.overrides[jF] = 0, this.boneWeight[jF] = 0;
-           for (let FF = 3 * jF; FF < 3 * jF + 3; FF++) this.rotation[FF] = 0, this.position[FF] = 0, this.scaleDelta[FF] = 0
+         for (; this._observers.length;) {
+           const VV = this._observers.pop();
+           VV && (VV._remove = null)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L63-L65` → after: `L263-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L263-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/280.js#L263-L295) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/280.js#L63-L65)

```diff
-         this.touchedCount = 0
-       }
-     }
+         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
+       }
+       cleanLastNotifiedState() {
+         this._hasNotified = !1, this._lastNotifiedValue = void 0
+       }
+       clone() {
+         const VV = new IV;
+         return VV._observers = this._observers.slice(0), VV
+       }
+       hasSpecificMask() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         for (const XV of this._observers)
+           if (XV.mask & VV || XV.mask === VV) return !0;
+         return !1
+       }
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L68-L80` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/280.js#L298-L299) · [Before (L68-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/280.js#L68-L80)

```diff
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(FF) ? pF : Math.min(jF, Math.max(-jF, FF))
-     }
-   },
-   39464: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => KF,
-       e: () => tF
-     });
-     var HF = pF(39459),
-       oF = pF(362),
-       vF = pF(2197),
-       WF = pF(39467);
+       tV[VV] = XV
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L83-L390` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/280.js#L302-L303) · [Before (L83-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/280.js#L83-L390)

```diff
-       if ("rv" in FF) return XF.createAnimationScript(FF);
-       return new CF(FF).createAnimationScript()
-     }
- 
-     function KF(FF, jF, pF, oF) {
-       const vF = FF.rv <= 0 ? 1 : jF + pF * Math.max(0, oF) / FF.rv;
-       return FF.kv === HF.l.LoopOnLastFrame ? vF % 1 : FF.kv === HF.l.NoLoop && vF >= 1 ? null : Math.min(1, vF)
-     }
-     class zF {
-       createAnimationScript(FF) {
-         const {
-           rv: jF,
-           loop: pF,
-           Pv: HF
-         } = FF;
-         return {
- ... (292 more removed lines; see GitHub link above)
+       return tV[VV]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   39503: (FF, jF, pF) => {
+   40032: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L7)

```diff
-       Color3: () => HF.e,
-       b: () => HF.h
+       b: () => SV,
+       d: () => IV,
+       h: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L9-L10` → after: `L10-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L10-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/281.js#L10-L390) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/281.js#L9-L10)

```diff
-     var HF = pF(39509);
-     (0, HF.j)()
+     const tV = 1024,
+       pV = 16,
+       fV = 36e4;
+     class IV {
+       constructor(VV) {
+         this.boneCount = VV, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * VV), this.position = new Float64Array(3 * VV), this.scale = new Float64Array(3 * VV).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let VV = 0; VV < this.boneCount; VV++)
+           if (0 !== this.touched[VV])
+             for (let XV = 3 * VV; XV < 3 * VV + 3; XV++) {
+               const VV = this.rotation[XV],
+                 PV = this.position[XV],
+                 IV = this.scale[XV];
+               VV >= -36e4 && VV <= fV || (this.rotation[XV] = gV(VV, fV)), PV >= -1024 && PV <= tV || (this.position[XV] = gV(PV, tV)), IV >= -pV && IV <= pV || (this.scale[XV] = gV(IV, pV, 1))
+             }
+ ... (365 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L7)

```diff
-   65714: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       DEVTOOLS_SHADERS: () => vF,
-       registerDevtoolsShader: () => WF
+   40082: (VV, XV, PV) => {
+     PV.d(XV, {
+       Color3: () => tV.d,
+       c: () => tV.e
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L280` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L10) · [Before (L9-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L280)

```diff
-     var HF = pF(42669),
-       oF = pF(39526);
-     const vF = {
-       devtoolsNormal: function(FF) {
-         return {
-           vertex: `\n\t\t\t${(0,oF.e)(FF,"position","vec3")}\n\t\t\t${(0,oF.e)(FF,"normal","vec3")}\n\t\t\t${(0,oF.yb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,oF.yb)(FF,"world","mat4")}\n\t\t\t${(0,oF.Db)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,oF.Eb)(FF,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,oF.Db)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,oF.M)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,oF.y)(FF,"vec3","normalColor",`abs(${(0,oF.N)(FF,"vNormal")})`)}\n\t\t\t\t${(0,oF.F)(FF)} = ${(0,oF.i)(FF,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(FF) {
-         return {
-           vertex: `\n\t\t\t${(0,oF.e)(FF,"position","vec3")}\n\t\t\t${(0,oF.yb)(FF,"worldViewProjection","mat4")}\n\n\t\t\t${(0,oF.Eb)(FF,`\n\t\t\t\t${(0,oF.g)(FF)} = ${(0,oF.Ab)(FF,"worldViewProjection")} * ${(0,oF.i)(FF,"vec4",(0,oF.Fb)(FF,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,oF.M)(FF,`\n\t\t\t\t${(0,oF.F)(FF)} = ${(0,oF.i)(FF,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsDepth: function(FF) {
- ... (256 more removed lines; see GitHub link above)
+     var tV = PV(40089);
+     (0, tV.h)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L40) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   43673: (FF, jF, pF) => {
+   65876: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       DEVTOOLS_SHADERS: () => fV,
+       registerDevtoolsShader: () => IV
+     });
+     var tV = PV(43189),
+       pV = PV(40098);
+     const fV = {
+       devtoolsNormal: function(VV) {
+         return {
+           vertex: `\n\t\t\t${(0,pV.f)(VV,"position","vec3")}\n\t\t\t${(0,pV.f)(VV,"normal","vec3")}\n\t\t\t${(0,pV.Bb)(VV,"worldViewProjection","mat4")}\n\t\t\t${(0,pV.Bb)(VV,"world","mat4")}\n\t\t\t${(0,pV.Jb)(VV,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,pV.Lb)(VV,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,pV.Jb)(VV,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,pV.Q)(VV,`\n\t\t\t\t\n\t\t\t\t${(0,pV.C)(VV,"vec3","normalColor",`abs(${(0,pV.U)(VV,"vNormal")})`)}\n\t\t\t\t${(0,pV.K)(VV)} = ${(0,pV.n)(VV,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(VV) {
+         return {
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/283.js#L42-L78) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       noaDevTools: () => qF
+       $: () => BV,
+       Ab: () => jV,
+       B: () => cV,
+       Bb: () => nV,
+       C: () => ZV,
+       E: () => EV,
+       F: () => aV,
+       Fb: () => WV,
+       J: () => fV,
+       Jb: () => wV,
+       K: () => uV,
+       Lb: () => sV,
+       O: () => zV,
+       Ob: () => FV,
+       Q: () => YV,
+       Rb: () => KV,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L251` → after: `L80-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L80-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/283.js#L80-L262) · [Before (L8-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L251)

```diff
-     var HF = pF(39757),
-       oF = pF(39742),
-       vF = pF(2511),
-       WF = pF(2007),
-       tF = pF(43602);
- 
-     function KF(FF) {
-       const {
-         mq: jF
-       } = FF, pF = jF.engine, HF = {
-         width: pF.getRenderWidth(),
-         height: pF.getRenderHeight()
-       };
-       return {
-         canvas: pF.getRenderingCanvas(),
-         maxTextureSize: pF.getCaps().maxTextureSize,
- ... (228 more removed lines; see GitHub link above)
+     const tV = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function pV(VV) {
+       return VV === tV.WGSL
+     }
+ 
+     function fV(VV, XV, PV) {
+       return pV(VV) ? PV : XV
+     }
+     const IV = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+ ... (167 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L254` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/283.js#L265) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/283.js#L254)

```diff
-   43602: (FF, jF, pF) => {
+   43189: (VV, XV, PV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L256-L258` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/283.js#L267) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/283.js#L256-L258)

```diff
-       e: () => tF,
-       f: () => zF,
-       j: () => KF
+       d: () => tV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L391-L604` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/283.js#L270-L280) · [Before (L391-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/283.js#L391-L604)

```diff
-       constructor(FF, jF) {
-         this.Jq = FF, this.engine = jF, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(FF, jF) {
-         if (!jF) return;
-         const pF = jF.getProjectionMatrix().m,
-           WF = 0 === vF && 0 === pF[15],
-           tF = jF.globalPosition,
-           {
-             engine: zF
-           } = this,
-           CF = WF ? (0, oF.d)(pF, zF.getRenderWidth(), zF.getRenderHeight()) : 0;
-         tF.x === this.eyeX && tF.y === this.eyeY && tF.z === this.eyeZ && CF === this.focalPx && WF === this.culling || (this.epoch++, this.eyeX = tF.x, this.eyeY = tF.y, this.eyeZ = tF.z, this.focalPx = CF, this.culling = WF);
-         const {
-           epoch: qF,
-           range: gF
- ... (198 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersRepository : tV.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersStore : tV.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.IncludesShadersStore : tV.IncludesShadersStoreWGSL
+       }
+     }
+     tV.ShadersRepository = "src/Shaders/", tV.ShadersStore = {}, tV.IncludesShadersStore = {}, tV.ShadersRepositoryWGSL = "src/ShadersWGSL/", tV.ShadersStoreWGSL = {}, tV.IncludesShadersStoreWGSL = {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284, 285];
+ export const ids = [284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   43039: (FF, jF, pF) => {
+   44155: (VV, XV, PV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       b: () => CF,
-       f: () => gF
+       noaDevTools: () => cV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L9-L92` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L12) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L9-L92)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39410),
-       WF = pF(39509),
-       tF = pF(43046),
-       KF = pF(43015),
-       zF = pF(39443);
-     let CF = (() => {
-         var FF;
-         let jF, pF, KF = tF.d,
-           zF = [],
-           CF = [],
-           qF = [],
-           gF = [];
-         return FF = class extends KF {
-           constructor(FF, jF, pF, oF) {
- ... (68 more removed lines; see GitHub link above)
+     var tV = PV(40361),
+       pV = PV(40339),
+       fV = PV(2718),
+       IV = PV(2068),
+       SV = PV(44092);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L94-L139` → after: `L14-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L14-L38) · [Before (L94-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L94-L139)

```diff
-     function gF() {
-       qF || (qF = !0, KF.d.AddNodeConstructor("Light_Type_3", ((FF, jF) => () => new CF(FF, vF.q.Zero(), jF))), (0, zF.d)("BABYLON.HemisphericLight", CF))
-     }
-   },
-   40065: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => oF
-     });
-     var HF = pF(40074);
-     class oF {
-       static GetPlanes(FF) {
-         const jF = [];
-         for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
-         return oF.GetPlanesToRef(FF, jF), jF
-       }
-       static GetNearPlaneToRef(FF, jF) {
- ... (30 more removed lines; see GitHub link above)
+     function gV(VV) {
+       const {
+         Fc: XV
+       } = VV, PV = XV.engine, tV = {
+         width: PV.getRenderWidth(),
+         height: PV.getRenderHeight()
+       };
+       return {
+         canvas: PV.getRenderingCanvas(),
+         maxTextureSize: PV.getCaps().maxTextureSize,
+         Cc: () => !VV.Kc,
+         resize: (VV, XV) => {
+           PV.setSize(VV, XV)
+         },
+         restoreSize: () => {
+           PV.setSize(tV.width, tV.height), XV.resize()
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L142-L224` → after: `L41-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L41-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L41-L229) · [Before (L142-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L142-L224)

```diff
-   },
-   40074: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => oF
-     });
-     var HF = pF(39410);
-     class oF {
-       constructor(FF, jF, pF, oF) {
-         this.normal = new HF.q(FF, jF, pF), this.d = oF
-       }
-       RvF() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+     var jV = PV(36286);
+ 
+     function ZV(VV, XV) {
+       let {
+         width: jV,
+         height: ZV,
+         colouring: cV
+       } = XV;
+       const bV = "normals" === cV,
+         kV = "depth" === cV;
+       return new Promise((XV => {
+         try {
+           const LV = (0, fV.f)();
+           if (LV.Fc.ST) return "screenshot" !== VV || null !== cV ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void XV()) : void(0, SV.d)(gV(LV), jV, ZV).finally(XV);
+           const TV = LV.Fc.engine,
+             wV = LV.Fc.xJ(),
+ ... (173 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L226-L234` → after: `L231-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L231-L236) · [Before (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L226-L234)

```diff
-     oF._TmpMatrix = HF.e.Identity()
-   },
-   40411: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => HF
-     });
-     class HF {
-       constructor(FF, jF, pF, HF) {
-         this.x = FF, this.y = jF, this.width = pF, this.height = HF
+     const cV = new class {
+       constructor() {
+         this.tools = jV.ALL_DEV_TOOLS
+       }
+       downloadScene(VV, XV) {
+         return ZV(VV, XV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L236-L237` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L238-L242) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L236-L237)

```diff
-       toGlobal(FF, jF) {
-         return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
+       async setAmbientLightIntensity(VV) {
+         const {
+           Color3: XV
+         } = await Promise.all([PV.e(279), PV.e(282)]).then((() => PV(40082)));
+         (0, fV.f)().Fc.xJ().ambientColor = XV.FromArray([VV, VV, VV])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L239-L240` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L244-L247) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L239-L240)

```diff
-       toGlobalToRef(FF, jF, pF) {
-         return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
+       capturePhoto(VV, XV, PV) {
+         return function(VV, XV, PV, tV) {
+           return (0, SV.b)(gV(VV), XV, PV, tV)
+         }((0, fV.f)(), VV, XV, PV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L242-L243` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L249-L250) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L242-L243)

```diff
-       clone() {
-         return new HF(this.x, this.y, this.width, this.height)
+       snapshotNextFrame() {
+         return (0, SV.e)(gV((0, fV.f)()))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L247` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L254) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L247)

```diff
-   41087: (FF, jF, pF) => {
+   44092: (VV, XV, PV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L249` → after: `L256-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L256-L258) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L249)

```diff
-       b: () => vF
+       b: () => SV,
+       d: () => jV,
+       e: () => gV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L251-L282` → after: `L260-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L260-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L260-L279) · [Before (L251-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L251-L282)

```diff
-     var HF = pF(41093);
-     const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
-       ...FF
-     } : null : FF.clone(jF) : null;
-     class vF {
-       static DeepCopy(FF, jF, pF, vF) {
-         let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const tF = function(FF) {
-           const jF = [];
-           do {
-             const pF = Object.getOwnPropertyNames(FF);
-             for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
-           } while (FF = Object.getPrototypeOf(FF));
-           return jF
-         }(FF);
-         for (const zF of tF) {
- ... (16 more removed lines; see GitHub link above)
+     var tV = PV(2082);
+     const pV = 33177600,
+       fV = 3e4;
+     let IV = !1;
+ 
+     function SV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: SV = 1,
+         type: gV = "image/png",
+         quality: jV
+       } = tV;
+       return VV.Cc() ? IV ? Promise.reject(new Error("A screenshot is already being taken")) : (IV = !0, new Promise(((tV, ZV) => {
+         let cV, bV = 2,
+           kV = null;
+         const LV = () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L284` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L281) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L284)

```diff
-             HF.e.Warn(KF.message)
+             console.error("A screenshot couldn't size the canvas back", PV)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L287` → after: `L301-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L301-L330) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L287)

```diff
-       }
+         kV = VV.onFrameDrawn((() => {
+           if (bV--, bV > 0) return;
+           const {
+             canvas: XV
+           } = VV, PV = {
+             width: XV.width,
+             height: XV.height
+           };
+           try {
+             "toBlob" in XV ? XV.toBlob((VV => {
+               VV ? tV({
+                 blob: VV,
+                 ...PV
+               }) : ZV(new Error("The canvas gave no image"))
+             }), gV, jV) : XV.convertToBlob({
+               type: gV,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L289-L295` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L332-L342) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L289-L295)

```diff
-   },
-   40227: (FF, jF, pF) => {
-     function HF() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const jF = 16 * Math.random() | 0;
-         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
-       }))
+ 
+     function gV(VV) {
+       return VV.Cc() ? new Promise(((XV, PV) => {
+         let tV;
+         const pV = VV.onFrameDrawn((() => {
+           pV(), clearTimeout(tV), createImageBitmap(VV.canvas).then(XV, PV)
+         }));
+         tV = setTimeout((() => {
+           pV(), PV(new Error("No frame was drawn to take"))
+         }), fV)
+       })) : Promise.reject(new Error("No game is drawing"))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L297-L355` → after: `L344-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L344-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L344-L349) · [Before (L297-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L297-L355)

```diff
-     pF.d(jF, {
-       b: () => HF
-     })
-   },
-   41093: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => HF
-     });
-     class HF {
-       static _CheckLimit(FF, jF) {
-         let pF = HF._LogLimitOutputs[FF];
-         return pF ? pF.current++ : (pF = {
-           limit: jF,
-           current: 1
-         }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
-       }
- ... (43 more removed lines; see GitHub link above)
+     async function jV(VV, XV, PV) {
+       try {
+         const pV = await SV(VV, XV, PV);
+         (0, tV.d)(pV.blob, `bloxd-screenshot-${pV.width}x${pV.height}-${Date.now()}.png`)
+       } catch (pV) {
+         console.error("Error taking screenshot:", pV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L372-L381` → after: `L353-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L353-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L353-L357) · [Before (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L372-L381)

```diff
-   65694: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       CreateScreenshot: () => VF,
-       CreateScreenshotAsync: () => EF,
-       CreateScreenshotForFrameGraphAsync: () => AF,
-       CreateScreenshotUsingRenderTarget: () => nF,
-       CreateScreenshotUsingRenderTargetAsync: () => BF,
-       CreateScreenshotWithResizeAsync: () => dF,
-       RegisterScreenshotTools: () => SF,
-       ScreenshotTools: () => eF
+   40361: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => jV,
+       h: () => SV,
+       j: () => IV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L383-L476` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L359-L367) · [Before (L383-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L383-L476)

```diff
-     var HF = pF(43248),
-       oF = pF(55221),
-       vF = pF(55202),
-       WF = pF(42835),
-       tF = pF(55210),
-       KF = pF(39427),
-       zF = pF(39410);
-     class CF extends tF.c {
-       static _GetDefines(FF) {
-         if (!FF) return null;
-         return FF.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
-       }
-       _gatherImports(FF, jF) {
-         FF ? (this._webGPUReady = !0, jF.push(Promise.all([pF.e(708).then((() => pF(65949))), pF.e(709).then((() => pF(65952)))]))) : jF.push(Promise.all([pF.e(710).then((() => pF(65955))), pF.e(711).then((() => pF(65958)))]))
-       }
-       constructor(FF) {
- ... (78 more removed lines; see GitHub link above)
+     var tV = PV(40354),
+       pV = PV(40366);
+     let fV = 0;
+ 
+     function IV(VV, XV) {
+       const PV = VV;
+       PV._noaFaceGroups = null !== XV && void 0 !== XV ? XV : null, PV._noaFaceEpoch = -1, PV._noaFaceMask = -1, PV._noaFaceCount = -1, PV._noaFaceMaterial = null;
+       const tV = VV.YF;
+       tV && 1 === tV.length && (tV[0].indexStart = 0, tV[0].indexCount = VV.getTotalIndices())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L478-L494` → after: `L369-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L369-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L369-L377) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L478-L494)

```diff
-     class RF extends JF {
-       static IsObjectListPass(FF) {
-         return void 0 !== FF.setObjectList
-       }
-       get objectList() {
-         return this._objectList
-       }
-       setObjectList(FF) {
-         this._objectList = FF
-       }
-       constructor(FF, jF, pF, HF) {
-         super(FF, jF, pF), this._engine = HF
-       }
-       _isValid() {
-         const FF = super._isValid();
-         return FF || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
- ... (1 more removed lines; see GitHub link above)
+ 
+     function SV(VV, XV) {
+       if (XV) {
+         fV++;
+         for (const XV of VV) {
+           const VV = XV._noaFaceGroups;
+           VV && IV(XV, VV)
+         }
+       } else fV = Math.max(0, fV - 1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L496-L549` → after: `L379-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L379-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L379-L386) · [Before (L496-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L496-L549)

```diff
-     class DF extends JF {
-       static IsRenderPass(FF) {
-         return void 0 !== FF.setRenderTarget
-       }
-       get renderTarget() {
-         return this._renderTarget
-       }
-       get renderTargetDepth() {
-         return this._renderTargetDepth
-       }
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
-       }
-       constructor(FF, jF, pF, HF) {
-         super(FF, jF, pF), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = HF
-       }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function gV(VV, XV, PV) {
+       let pV = -1,
+         fV = 0;
+       for (let IV = 0; IV < tV.e; IV++) {
+         const PV = VV[IV],
+           SV = VV[IV + 1];
+         SV > PV && XV & 1 << tV.c[IV] && (pV < 0 && (pV = PV), fV = SV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L585-L628` → after: `L392-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L392-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L392-L432) · [Before (L585-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L585-L628)

```diff
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new hF.d, this.onBeforeTaskExecute = new hF.d, this.onAfterTaskExecute = new hF.d, this.name = FF, this._frameGraph = jF, this._reset()
-       }
-       _reset() {
-         for (const FF of this._passes) FF._dispose();
-         for (const FF of this._passesDisabled) FF._dispose();
-         this._passes.length = 0, this._passesDisabled.length = 0
-       }
-       _addPass(FF, jF) {
-         jF ? this._passesDisabled.push(FF) : this._passes.push(FF)
-       }
-       _checkTask() {
-         let FF, jF = null,
-           pF = null;
-         for (const tF of this._passes) {
-           const HF = tF._isValid();
-           if (HF) throw new Error(`Pass "${tF.name}" is not valid. ${HF}`);
- ... (28 more removed lines; see GitHub link above)
+         this.wc = VV, this.engine = XV, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(VV, XV) {
+         if (!XV) return;
+         const PV = XV.getProjectionMatrix().m,
+           IV = 0 === fV && 0 === PV[15],
+           SV = XV.globalPosition,
+           {
+             engine: jV
+           } = this,
+           ZV = IV ? (0, pV.e)(PV, jV.getRenderWidth(), jV.getRenderHeight()) : 0;
+         SV.x === this.eyeX && SV.y === this.eyeY && SV.z === this.eyeZ && ZV === this.focalPx && IV === this.culling || (this.epoch++, this.eyeX = SV.x, this.eyeY = SV.y, this.eyeZ = SV.z, this.focalPx = ZV, this.culling = IV);
+         const {
+           epoch: cV,
+           range: bV
+         } = this, kV = this.wc / 2, LV = kV * Math.sqrt(3), TV = VV.data, wV = VV.length;
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L630-L650` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L434) · [Before (L630-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L630-L650)

```diff
-           if (pF !== WF && null !== WF) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
-           if (FF !== HF && null !== HF) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
-         }
-       }
-       _execute() {
-         const FF = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const jF of FF) jF._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
- ... (5 more removed lines; see GitHub link above)
+           XV && 0 === VV._noaFaceCount || (TV[nV++] = VV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L652-L658` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L436) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L652-L658)

```diff
-       }
-       _checkSameRenderTarget(FF, jF) {
-         if (null === FF || null === jF) return FF === jF;
-         if (FF.length !== jF.length) return !1;
-         for (let pF = 0; pF < FF.length; pF++)
-           if (FF[pF] !== jF[pF]) return !1;
-         return !0
+         VV.length = nV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L661-L722` → after: `L439-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L439-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L439-L450) · [Before (L661-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L661-L722)

```diff
-     class OF extends bF {
-       get alphaMode() {
-         return this.postProcess.alphaMode
-       }
-       set alphaMode(FF) {
-         this.postProcess.alphaMode = FF
-       }
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
-       }
-       constructor(FF, jF, pF) {
-         super(FF, jF), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = pF, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
-       }
-       isReady() {
-         return this.postProcess.isReady()
-       }
- ... (46 more removed lines; see GitHub link above)
+   },
+   40339: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => gV,
+       g: () => SV
+     });
+     const tV = new WeakSet;
+     let pV = 0;
+     const fV = new Set;
+ 
+     function IV(VV, XV) {
+       VV._data = XV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L724-L731` → after: `L452-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L452-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L452-L455) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L724-L731)

```diff
-     var XF = pF(55226);
-     class QF extends OF {
-       constructor(FF, jF, pF) {
-         super(FF, jF, pF || new XF.h(FF, jF.engine))
-       }
-       getClassName() {
-         return "FrameGraphPassTask"
-       }
+ 
+     function SV(VV) {
+       var XV, PV;
+       (null !== (XV = null === (PV = VV.getBuffer()) || void 0 === PV ? void 0 : PV.yc) && void 0 !== XV ? XV : 0) > 0 && (tV.add(VV), 0 === pV ? IV(VV, null) : fV.add(VV))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L733-L797` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L457-L468) · [Before (L733-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L733-L797)

```diff
-     var mF = pF(42907),
-       IF = pF(42975),
-       MF = pF(42938),
-       TF = pF(43039),
-       LF = pF(39509);
-     class xF {
-       getRenderCamera(FF) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let jF;
-           return jF = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, FF && jF && jF.isRigCamera ? jF.rigParent : jF
-         }
-       }
-       setRenderCamera(FF) {
-         this._renderCamera = FF
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function gV(VV) {
+       pV++;
+       for (const PV of function(VV) {
+           const XV = new Set;
+           for (const pV of VV) {
+             const VV = pV.geometry;
+             for (const pV of Object.values(null !== (PV = null === VV || void 0 === VV ? void 0 : VV.getVertexBuffers()) && void 0 !== PV ? PV : {})) {
+               var PV;
+               const VV = pV.getWrapperBuffer();
+               tV.has(VV) && XV.add(VV)
+             }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L799-L812` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L470-L476) · [Before (L799-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L799-L812)

```diff
-         })), this._originalPointerObserver && FF.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, pF || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((FF => {
-           this.shouldRender && FF == this.getRenderCamera() && this.render()
-         }))), this._sceneDisposeObserver = this.originalScene.aE.add((() => {
-           this.dispose()
-         })), this._updateCamera()
-       }
-       _notifyObservers(FF, jF, pF) {
-         FF.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new IF.f(FF.type, FF.event, jF), FF.type), this._lastPointerEvents[pF.pointerId] = !0)
-       }
-       render() {
-         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
-           const FF = this.utilityLayerScene.activeCamera.TE(),
-             jF = this.utilityLayerScene.activeCamera;
-           jF._scene = this.utilityLayerScene, jF.leftCamera && (jF.leftCamera._scene = this.utilityLayerScene), jF.rightCamera && (jF.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), jF._scene = FF, jF.leftCamera && (jF.leftCamera._scene = FF), jF. … [truncated]
+           return XV
+         }(VV)) PV.getData() || jV(PV), fV.add(PV);
+       let XV = !0;
+       return () => {
+         if (XV && (XV = !1, pV--, 0 === pV)) {
+           for (const VV of fV) IV(VV, null);
+           fV.clear()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L847-L886` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L481-L486) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L847-L886)

```diff
-     function VF(FF, jF, pF, HF) {
-       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         WF = arguments.length > 6 ? arguments[6] : void 0,
-         tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: zF,
-         width: CF
-       } = UF(FF, jF, pF);
-       if (!zF || !CF) return void gF.e.Error("Invalid 'size' parameter !");
-       const qF = jF.TE();
-       let lF = qF.activeCamera !== jF;
-       if (qF.frameGraph) {
-         const FF = fF.FindMainObjectRenderer(qF.frameGraph);
-         FF && (lF = FF.camera !== jF)
- ... (24 more removed lines; see GitHub link above)
+     function jV(VV) {
+       const XV = VV.getBuffer();
+       if (!XV || !(XV.yc > 0)) return;
+       const PV = VV._engine,
+         tV = new Uint8Array(XV.yc);
+       PV.bindArrayBuffer(XV), PV._gl.getBufferSubData(PV._gl.ARRAY_BUFFER, 0, tV), PV._resetVertexBufferBinding(), IV(VV, tV)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L888-L898` → after: `L488-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L488-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L488-L513) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L888-L898)

```diff
-     async function EF(FF, jF, pF) {
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         oF = arguments.length > 4 ? arguments[4] : void 0,
-         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((KF, zF) => {
-         VF(FF, jF, pF, (FF => {
-           "undefined" !== typeof FF ? KF(FF) : zF(new Error("Data is undefined"))
-         }), HF, tF, oF, vF, WF)
-       }))
+   },
+   40354: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV,
+       e: () => fV,
+       f: () => gV,
+       j: () => tV,
+       k: () => SV,
+       o: () => pV,
+       r: () => jV
+     });
+     const tV = 6,
+       pV = [0, 2, 4, 1, 3, 5, 0, 2],
+       fV = 6,
+       IV = [1, 0, 3, 2, 5, 4];
+     for (let ZV = fV; ZV < pV.length; ZV++)
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L900-L911` → after: `L515-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L515-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L515-L531) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L900-L911)

```diff
-     async function dF(FF, jF, pF, HF) {
-       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         vF = arguments.length > 5 ? arguments[5] : void 0,
-         WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((tF => {
-         VF(FF, jF, {
-           width: pF,
-           height: HF
-         }, (() => {
-           tF()
-         }), oF, !0, vF, WF)
-       }))
+   },
+   40366: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => SV,
+       g: () => gV,
+       k: () => ZV,
+       m: () => jV,
+       o: () => LV
+     });
+     var tV = PV(40354);
+     const pV = 1 / 16,
+       fV = 1 / 64,
+       IV = 2048;
+     tV.j;
+ 
+     function SV(VV, XV, PV) {
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L914-L986` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L534-L535) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L914-L986)

```diff
-     function nF(FF, jF, vF, WF) {
-       let tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         KF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         zF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         CF = arguments.length > 7 ? arguments[7] : void 0,
-         iF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         yF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         JF = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         RF = arguments.length > 11 ? arguments[11] : void 0,
-         DF = arguments.length > 12 ? arguments[12] : void 0,
-         hF = arguments.length > 13 ? arguments[13] : void 0,
-         bF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         OF = arguments.length > 15 ? arguments[15] : void 0;
-       const YF = jF.TE();
-       if (YF.frameGraph) return void AF(YF.frameGraph, jF, vF, tF, KF, zF, CF, RF, hF, !WF).then((FF => {
-         WF && WF(FF)
- ... (57 more removed lines; see GitHub link above)
+     function gV(VV, XV) {
+       return pV + fV * VV * VV / XV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L988-L1003` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L537-L540) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L988-L1003)

```diff
-     async function BF(FF, jF, pF) {
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         WF = arguments.length > 6 ? arguments[6] : void 0,
-         tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         zF = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         CF = arguments.length > 10 ? arguments[10] : void 0,
-         qF = arguments.length > 11 ? arguments[11] : void 0,
-         gF = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((iF, lF) => {
-         nF(FF, jF, pF, (FF => {
-           "undefined" !== typeof FF ? iF(FF) : lF(new Error("Data is undefined"))
-         }), HF, oF, vF, WF, tF, KF, zF, CF, qF, gF)
-       }))
+ 
+     function jV(VV, XV, PV, pV, fV) {
+       const IV = tV.k;
+       return ZV(VV[IV], VV[IV + 1], VV[IV + 2], VV[IV + 3], VV[IV + 4], VV[IV + 5], XV, PV, pV, fV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1005-L1092` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L542-L544) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L1005-L1092)

```diff
-     async function AF(FF, jF, pF) {
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         WF = arguments.length > 6 ? arguments[6] : void 0,
-         tF = arguments.length > 7 ? arguments[7] : void 0,
-         KF = arguments.length > 8 ? arguments[8] : void 0,
-         zF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         CF = arguments.length > 10 ? arguments[10] : void 0;
-       const qF = FF.engine,
-         gF = FF.textureManager,
-         {
-           height: iF,
-           width: sF,
-           finalWidth: ZF,
-           finalHeight: JF
- ... (72 more removed lines; see GitHub link above)
+ 
+     function ZV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
+       return (IV <= VV - jV ? 0 : 1) | (IV >= XV + jV ? 0 : 2) | (SV <= PV - jV ? 0 : 4) | (SV >= tV + jV ? 0 : 8) | (gV <= pV - jV ? 0 : 16) | (gV >= fV + jV ? 0 : 32)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1095-L1109` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L564-L566) · [Before (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L1095-L1109)

```diff
-     function UF(FF, jF, pF) {
-       let HF = 0,
-         oF = 0,
-         vF = 0,
-         WF = 0;
-       if ("object" === typeof pF) {
-         const tF = pF.precision ? Math.abs(pF.precision) : 1;
-         pF.width && pF.height ? (HF = pF.height * tF, oF = pF.width * tF) : pF.width && !pF.height ? (oF = pF.width * tF, HF = Math.round(oF / FF.getAspectRatio(jF))) : pF.height && !pF.width ? (HF = pF.height * tF, oF = Math.round(HF * FF.getAspectRatio(jF))) : (oF = Math.round( … [truncated]
-       } else isNaN(pF) || (HF = pF, oF = pF, vF = pF, WF = pF);
-       return oF && (oF = Math.floor(oF)), HF && (HF = Math.floor(HF)), vF && (vF = Math.floor(vF)), WF && (WF = Math.floor(WF)), {
-         height: 0 | HF,
-         width: 0 | oF,
-         finalWidth: 0 | vF,
-         finalHeight: 0 | WF
-       }
+     function kV(VV, XV) {
+       const PV = tV.f[XV];
+       return VV[PV + 1] - VV[PV]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1121-L1124` → after: `L569-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L569-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/284.js#L569-L603) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/284.js#L1121-L1124)

```diff
-     function SF() {
-       if (GF) return;
-       GF = !0;
-       iF.l.CreateScreenshot = VF, iF.l.CreateScreenshotAsync = EF, iF.l.CreateScreenshotUsingRenderTarget = nF, iF.l.CreateScreenshotUsingRenderTargetAsync = BF
+     function LV(VV, XV, PV) {
+       let pV = 0;
+       for (let IV = 0; IV < tV.j; IV++) kV(VV, IV) > 0 && (pV |= 1 << IV);
+       if (0 === (XV &= pV)) return 0;
+       if (XV === pV) return PV[0] = 0, PV[1] = VV[tV.e], 1;
+       let fV = null,
+         SV = 1 / 0;
+       for (const jV of function(VV) {
+           let XV = bV[VV];
+           if (XV) return XV;
+           const PV = new Map,
+             tV = (VV, XV) => {
+               const tV = 4 * VV + XV.length / 2;
+               PV.has(tV) || PV.set(tV, {
+                 XV: VV,
+                 windows: XV
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285];
+ export const ids = [285, 286];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L4)

```diff
-   40065: (FF, jF, pF) => {
+   43573: (VV, XV, PV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L6)

```diff
-       e: () => oF
+       e: () => ZV,
+       f: () => bV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8` → after: `L9-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L9-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L9-L102) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L8)

```diff
-     var HF = pF(40074);
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(39969),
+       IV = PV(40089),
+       SV = PV(43582),
+       gV = PV(43549),
+       jV = PV(40011);
+     let ZV = (() => {
+         var VV;
+         let XV, PV, gV = SV.e,
+           jV = [],
+           ZV = [],
+           cV = [],
+           bV = [];
+         return VV = class extends gV {
+           constructor(VV, XV, PV, pV) {
+ ... (78 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L49` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L143) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L49)

```diff
-   40074: (FF, jF, pF) => {
+   40651: (VV, XV, PV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L53` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L147) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L53)

```diff
-     var HF = pF(39410);
+     var tV = PV(39969);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L56` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L150) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L56)

```diff
-         this.normal = new HF.q(FF, jF, pF), this.d = oF
+         this.normal = new tV.o(VV, XV, PV), this.d = pV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L58` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L152) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L58)

```diff
-       RvF() {
+       lfV() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L105` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L199) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L105)

```diff
-         return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
+         return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L108` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L202) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L108)

```diff
-         return HF.q.Dot(this.normal, FF) <= jF
+         return tV.o.Dot(this.normal, VV) <= XV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L111` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L205) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L111)

```diff
-         return HF.q.Dot(FF, this.normal) + this.d
+         return tV.o.Dot(VV, this.normal) + this.d
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L125` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L219) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L125)

```diff
-         return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
+         return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L129` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L223) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L129)

```diff
-         return HF.q.Dot(pF, jF) + oF
+         return tV.o.Dot(PV, XV) + pV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L132` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L226) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L132)

```diff
-     oF._TmpMatrix = HF.e.Identity()
+     pV._TmpMatrix = tV.b.Identity()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L134` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L228) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L134)

```diff
-   41087: (FF, jF, pF) => {
+   40991: (VV, XV, PV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L138` → after: `L232-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L232-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L232-L251) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L138)

```diff
-     var HF = pF(41093);
+     class tV {
+       constructor(VV, XV, PV, tV) {
+         this.x = VV, this.y = XV, this.width = PV, this.height = tV
+       }
+       toGlobal(VV, XV) {
+         return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
+       }
+       toGlobalToRef(VV, XV, PV) {
+         return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
+       }
+       clone() {
+         return new tV(this.x, this.y, this.width, this.height)
+       }
+     }
+   },
+   41663: (VV, XV, PV) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L171` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L284) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L171)

```diff
-             HF.e.Warn(KF.message)
+             tV.d.Warn(gV.message)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L177` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L290) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L177)

```diff
-   40227: (FF, jF, pF) => {
+   40790: (VV, XV, PV) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L181` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L294) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L181)

```diff
-         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
+         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L188` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L301) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L188)

```diff
-   41093: (FF, jF, pF) => {
+   41666: (VV, XV, PV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L190` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L303) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L190)

```diff
-       e: () => HF
+       d: () => tV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L211` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L324) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L211)

```diff
-         const jF = FF => FF < 10 ? "0" + FF : "" + FF,
+         const XV = VV => VV < 10 ? "0" + VV : "" + VV,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L226` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/285.js#L339) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/285.js#L226)

```diff
-         const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
+         const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
```
