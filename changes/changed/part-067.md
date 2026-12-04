# Changed — Bundle Modifications Report (Part 067 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `67 / 150` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (448 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 126. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8445-L8473` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L828-L829) · [Before (L8445-L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8445-L8473)

```diff
-       static _CreateMorphTargetAnimationFromMorphTargetAnimations(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
-         let Ns;
-         if (ss instanceof Nx.e) {
-           const Bs = ss.morphTargetManager;
-           if (Bs)
-             for (let Ks = 0; Ks < Bs.numTargets; ++Ks) {
-               const ws = Bs.getTarget(Ks);
-               for (const Ls of ws.animations) {
-                 if (qs && !qs(Ls)) continue;
-                 const ws = new rx.c(`${Ls.name}`, "influence", Ls.framePerSecond, Ls.dataType, Ls.gJ, Ls.enableBlending),
-                   Vs = [],
-                   Fs = Ls.getKeys();
-                 for (let ss = 0; ss < Fs.length; ++ss) {
-                   const ds = Fs[ss];
-                   for (let ss = 0; ss < Bs.numTargets; ++ss) ss == Ks ? Vs.push(ds) : Vs.push({
-                     frame: ds.frame,
- ... (13 more removed lines; see GitHub link above)
+       static Up() {
+         return new kF(0, 1, 0)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8475-L8543` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L831-L832) · [Before (L8475-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8475-L8543)

```diff
-       static _CreateNodeAndMorphAnimationFromAnimationGroups(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
-         let qs;
-         if (ss.animationGroups) {
-           const Ns = ss.animationGroups;
-           for (const Ks of Ns) {
-             const Ns = new Map,
-               ws = new Map,
-               Ls = new Set,
-               Vs = Ks.to - Ks.from;
-             qs = {
-               name: Ks.name,
-               channels: [],
-               samplers: []
-             };
-             for (let ds = 0; ds < Ks.targetedAnimations.length; ++ds) {
-               const Es = Ks.targetedAnimations[ds],
- ... (53 more removed lines; see GitHub link above)
+       static get UpReadOnly() {
+         return kF._UpReadOnly
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8545-L8588` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L834-L835) · [Before (L8545-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8545-L8588)

```diff
-       static _AddAnimation(ss, ds, xs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls) {
-         const Vs = wx._CreateNodeAnimation(xs, Bs, Ys, Ns, Ks);
-         let Fs, is, Os, ps, us, gs;
-         if (Vs) {
-           if (Ls) {
-             let ss, ds = 0;
-             const xs = [];
-             for (; Vs.inputs.length > 0;) ss = Vs.inputs.shift(), ds % Ls == 0 && xs.push(ss), ds++;
-             Vs.inputs = xs
-           }
-           const ss = Xs.get(xs),
-             Bs = new Float32Array(Vs.inputs);
-           Fs = rs.createBufferView(Bs), is = rs.createAccessor(Fs, "SCALAR", 5126, Vs.inputs.length, void 0, {
-             min: [Vs.inputsMin],
-             max: [Vs.inputsMax]
-           }), qs.push(is), Os = qs.length - 1;
- ... (28 more removed lines; see GitHub link above)
+       static get DownReadOnly() {
+         return kF._DownReadOnly
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8590-L8638` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L837-L838) · [Before (L8590-L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8590-L8638)

```diff
-       static _CreateBakedAnimation(ss, ds, xs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks) {
-         let ws;
-         const Ls = fs.Quaternion.Identity();
-         let Vs, Fs, is, Os, ps, us = null,
-           gs = null;
-         Ns.min = Bs.Tools.FloatRound(Gs / Xs);
-         const es = ds.getKeys();
-         for (let fs = 0, Rs = es.length; fs < Rs; ++fs) {
-           if (Fs = es[fs], fs + 1 < Rs)
-             if (is = es[fs + 1], Fs.value.equals && Fs.value.equals(is.value) || Fs.value === is.value) {
-               if (0 !== fs) continue;
-               ps = Fs.frame
-             } else ps = is.frame;
-           else {
-             if (Os = es[fs - 1], Fs.value.equals && Fs.value.equals(Os.value) || Fs.value === Os.value) continue;
-             ps = Ys
- ... (33 more removed lines; see GitHub link above)
+       static get RightReadOnly() {
+         return kF._RightReadOnly
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8640-L8642` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L840-L841) · [Before (L8640-L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8640-L8642)

```diff
-       static _SetInterpolatedValue(ss, ds, xs, Bs, Gs, Ys, Xs, rs, Es) {
-         let qs;
-         Xs.push(xs), "weights" !== Gs ? (Bs.dataType === rx.c.ANIMATIONTYPE_FLOAT && (ds = this._ConvertFactorToVector3OrQuaternion(ds, ss, Bs, Gs, Es)), "rotation" === Gs ? (Es ? Ys = ds : (qs = ds, fs.Quaternion.RotationYawPitchRollToRef(qs.y, qs.x, qs.z, Ys)), rs.push(Ys.cGs() … [truncated]
+       static get LeftReadOnly() {
+         return kF._LeftReadOnly
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8644-L8645` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L843-L844) · [Before (L8644-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8644-L8645)

```diff
-       static _CreateLinearOrStepAnimation(ss, ds, xs, fs, Bs, Gs) {
-         for (const Ys of ds.getKeys()) fs.push(Ys.frame / ds.framePerSecond), wx._AddKeyframeValue(Ys, ds, Bs, xs, ss, Gs)
+       static get LeftHandedForwardReadOnly() {
+         return kF._LeftHandedForwardReadOnly
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8647-L8650` → after: `L846-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L846-L847) · [Before (L8647-L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8647-L8650)

```diff
-       static _CreateCubicSplineAnimation(ss, ds, xs, fs, Bs, Gs) {
-         ds.getKeys().forEach((function(Ys) {
-           fs.push(Ys.frame / ds.framePerSecond), wx._AddSplineTangent(qx.INTANGENT, Bs, xs, "CUBICSPLINE", Ys, Gs), wx._AddKeyframeValue(Ys, ds, Bs, xs, ss, Gs), wx._AddSplineTangent(qx.OUTTANGENT, Bs, xs, "CUBICSPLINE", Ys, Gs)
-         }))
+       static get RightHandedForwardReadOnly() {
+         return kF._RightHandedForwardReadOnly
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8652-L8665` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L849-L850) · [Before (L8652-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8652-L8665)

```diff
-       static _GetBasePositionRotationOrScale(ss, ds, xs) {
-         let Bs;
-         if ("rotation" === ds)
-           if (xs) {
-             Bs = (ss.rotationQuaternion ?? fs.Quaternion.Identity()).cGs()
-           } else {
-             Bs = (ss.rotation ?? fs.kK.Zero()).cGs()
-           }
-         else if ("translation" === ds) {
-           Bs = (ss.position ?? fs.kK.Zero()).cGs()
-         } else {
-           Bs = (ss.yE ?? fs.kK.One()).cGs()
-         }
-         return Bs
+       static get LeftHandedBackwardReadOnly() {
+         return kF._LeftHandedBackwardReadOnly
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8667-L8686` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L852-L853) · [Before (L8667-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8667-L8686)

```diff
-       static _AddKeyframeValue(ss, ds, xs, Gs, Ys, Xs) {
-         let rs;
-         const Es = ds.dataType;
-         if (Es === rx.c.ANIMATIONTYPE_VECTOR3) {
-           let ds = ss.value.cGs();
-           if ("rotation" === Gs) {
-             const ss = fs.kK.FromArray(ds);
-             ds = fs.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).cGs()
-           }
-           xs.push(ds)
-         } else if (Es === rx.c.ANIMATIONTYPE_FLOAT) {
-           if ("weights" === Gs) xs.push([ss.value]);
-           else if (rs = this._ConvertFactorToVector3OrQuaternion(ss.value, Ys, ds, Gs, Xs), rs) {
-             if ("rotation" === Gs) {
-               const ss = Xs ? rs : fs.Quaternion.RotationYawPitchRoll(rs.y, rs.x, rs.z).normalize();
-               xs.push(ss.cGs())
- ... (4 more removed lines; see GitHub link above)
+       static get RightHandedBackwardReadOnly() {
+         return kF._RightHandedBackwardReadOnly
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8688-L8711` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L855-L856) · [Before (L8688-L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8688-L8711)

```diff
-       static _DeduceInterpolation(ss, ds, xs) {
-         let fs, Bs, Gs = !1;
-         if ("rotation" === ds && !xs) return {
-           interpolationType: "LINEAR",
-           shouldBakeAnimation: !0
-         };
-         for (let Ys = 0, Xs = ss.length; Ys < Xs; ++Ys)
-           if (Bs = ss[Ys], Bs.inTangent || Bs.outTangent)
-             if (fs) {
-               if ("CUBICSPLINE" !== fs) {
-                 fs = "LINEAR", Gs = !0;
-                 break
-               }
-             } else fs = "CUBICSPLINE";
-         else if (fs) {
-           if ("CUBICSPLINE" === fs || Bs.interpolation && 1 === Bs.interpolation && "STEP" !== fs) {
- ... (8 more removed lines; see GitHub link above)
+       static get ZeroReadOnly() {
+         return kF._ZeroReadOnly
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8713-L8727` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L858-L859) · [Before (L8713-L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8713-L8727)

```diff
-       static _AddSplineTangent(ss, ds, xs, Bs, Gs, Ys) {
-         let Xs;
-         const rs = ss === qx.INTANGENT ? Gs.inTangent : Gs.outTangent;
-         if ("CUBICSPLINE" === Bs) {
-           if ("rotation" === xs)
-             if (rs)
-               if (Ys) Xs = rs.cGs();
-               else {
-                 const ss = rs;
-                 Xs = fs.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).cGs()
-               }
-           else Xs = [0, 0, 0, 0];
-           else Xs = "weights" === xs ? rs ? [rs] : [0] : rs ? rs.cGs() : [0, 0, 0];
-           ds.push(Xs)
-         }
+       static get OneReadOnly() {
+         return kF._OneReadOnly
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8729-L8737` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L861-L862) · [Before (L8729-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8729-L8737)

```diff
-       static _CalculateMinMaxKeyFrames(ss) {
-         let ds = 1 / 0,
-           xs = -1 / 0;
-         return ss.forEach((function(ss) {
-           ds = Math.min(ds, ss.frame), xs = Math.max(xs, ss.frame)
-         })), {
-           min: ds,
-           max: xs
-         }
+       static Down() {
+         return new kF(0, -1, 0)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8739-L8836` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L864-L865) · [Before (L8739-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8739-L8836)

```diff
-     }
- 
-     function Lx(ss, ds, xs, Gs, Ys, Xs) {
-       const rs = {
-           attributes: {},
-           influence: ss.influence,
-           name: ss.name
-         },
-         Es = ds.geometry;
-       if (!Es) return Bs.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), rs;
-       const Ns = Xs ? -1 : 1,
-         Ks = fs.kK.Zero();
-       let ws, Ls;
-       if (ss.hasPositions) {
-         const Gs = ss.getPositions(),
-           Xs = Es.getVerticesData(qs.f.PositionKind);
- ... (82 more removed lines; see GitHub link above)
+       static Forward() {
+         return new kF(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8838-L8839` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L867-L868) · [Before (L8838-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8838-L8839)

```diff
-       moveTo(ss, ds) {
-         this._currentPath = new ix.j(ss, ds), this._tempPaths.push(this._currentPath)
+       static Backward() {
+         return new kF(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8841-L8842` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L870-L871) · [Before (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8841-L8842)

```diff
-       lineTo(ss, ds) {
-         this._currentPath.addLineTo(ss, ds)
+       static Right() {
+         return new kF(1, 0, 0)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8844-L8845` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L873-L874) · [Before (L8844-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8844-L8845)

```diff
-       quadraticCurveTo(ss, ds, xs, fs) {
-         this._currentPath.addQuadraticCurveTo(ss, ds, xs, fs, this._resolution)
+       static Left() {
+         return new kF(-1, 0, 0)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8847-L8848` → after: `L876-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L876-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L876-L879) · [Before (L8847-L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8847-L8848)

```diff
-       bezierCurveTo(ss, ds, xs, fs, Bs, Gs) {
-         this._currentPath.addBezierCurveTo(ss, ds, xs, fs, Bs, Gs, this._resolution)
+       static Random() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new kF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8850-L8856` → after: `L881-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L881-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L881-L884) · [Before (L8850-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8850-L8856)

```diff
-       extractHoles() {
-         for (const ss of this._tempPaths) ss.area() > 0 ? this._holes.push(ss) : this._paths.push(ss);
-         if (!this._paths.length && this._holes.length) {
-           const ss = this._holes;
-           this._holes = this._paths, this._paths = ss
-         }
-         this._tempPaths.length = 0
+       static RandomToRef() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return (arguments.length > 2 ? arguments[2] : void 0).gIF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8858-L8859` → after: `L886-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L886-L888) · [Before (L8858-L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8858-L8859)

```diff
-       get paths() {
-         return this._paths
+       static TransformCoordinates(FF, cF) {
+         const IF = kF.Zero();
+         return kF.TransformCoordinatesToRef(FF, cF, IF), IF
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8861-L8862` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L890-L891) · [Before (L8861-L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8861-L8862)

```diff
-       get holes() {
-         return this._holes
+       static TransformCoordinatesToRef(FF, cF, IF) {
+         return kF.TransformCoordinatesFromFloatsToRef(FF._x, FF._y, FF._z, cF, IF), IF
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8864-L8905` → after: `L893-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L893-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L893-L899) · [Before (L8864-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8864-L8905)

```diff
-     }
- 
-     function px(ss, ds, xs, fs, Bs, Gs) {
-       const Ys = Gs.glyphs[ss] || Gs.glyphs["?"];
-       if (!Ys) return null;
-       const Xs = new Ox(Bs);
-       if (Ys.o) {
-         const ss = Ys.o.split(" ");
-         for (let Bs = 0, Gs = ss.length; Bs < Gs;) {
-           switch (ss[Bs++]) {
-             case "m": {
-               const Gs = parseInt(ss[Bs++]) * ds + xs,
-                 Ys = parseInt(ss[Bs++]) * ds + fs;
-               Xs.moveTo(Gs, Ys);
-               break
-             }
- ... (26 more removed lines; see GitHub link above)
+       static TransformCoordinatesFromFloatsToRef(FF, cF, IF, KF, sF) {
+         const AF = KF.m,
+           uF = FF * AF[0] + cF * AF[4] + IF * AF[8] + AF[12],
+           iF = FF * AF[1] + cF * AF[5] + IF * AF[9] + AF[13],
+           bF = FF * AF[2] + cF * AF[6] + IF * AF[10] + AF[14],
+           oF = 1 / (FF * AF[3] + cF * AF[7] + IF * AF[11] + AF[15]);
+         return sF._x = uF * oF, sF._y = iF * oF, sF._z = bF * oF, sF._isDirty = !0, sF
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8907-L8909` → after: `L901-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L901-L903) · [Before (L8907-L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8907-L8909)

```diff
-       return Xs.extractHoles(), {
-         offsetX: Ys.ha * ds,
-         shapePath: Xs
+       static TransformNormal(FF, cF) {
+         const IF = kF.Zero();
+         return kF.TransformNormalToRef(FF, cF, IF), IF
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8911-L8926` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L905-L906) · [Before (L8911-L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8911-L8926)

```diff
-     }
- 
-     function ux(ss, ds, xs, fs) {
-       const Bs = Array.from(ss),
-         Gs = ds / fs.resolution,
-         Ys = (fs.boundingBox.yMax - fs.boundingBox.yMin + fs.underlineThickness) * Gs,
-         Xs = [];
-       let rs = 0,
-         Es = 0;
-       for (let qs = 0; qs < Bs.length; qs++) {
-         const ss = Bs[qs];
-         if ("\n" === ss) rs = 0, Es -= Ys;
-         else {
-           const ds = px(ss, Gs, rs, Es, xs, fs);
-           ds && (rs += ds.offsetX, Xs.push(ds.shapePath))
-         }
+       static TransformNormalToRef(FF, cF, IF) {
+         return this.TransformNormalFromFloatsToRef(FF._x, FF._y, FF._z, cF, IF), IF
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8928-L8966` → after: `L908-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L908-L910) · [Before (L8928-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8928-L8966)

```diff
-       return Xs
-     }
-     class gx {
-       static ConvertPoints(ss, ds) {
-         if (ss.length && Array.isArray(ss) && "number" === typeof ss[0]) return [ss];
-         if (ss.length && Array.isArray(ss[0]) && "number" === typeof ss[0][0]) return ss;
-         if (ss.length && !Array.isArray(ss[0]) && ss[0] instanceof as.o) {
-           const ds = [];
-           for (let xs = 0; xs < ss.length; xs++) {
-             const fs = ss[xs];
-             ds.push(fs.x, fs.y, fs.z)
-           }
-           return [ds]
-         }
-         if (ss.length > 0 && Array.isArray(ss[0]) && ss[0].length > 0 && ss[0][0] instanceof as.o) {
-           const ds = [],
- ... (23 more removed lines; see GitHub link above)
+       static TransformNormalFromFloatsToRef(FF, cF, IF, KF, sF) {
+         const AF = KF.m;
+         return sF._x = FF * AF[0] + cF * AF[4] + IF * AF[8], sF._y = FF * AF[1] + cF * AF[5] + IF * AF[9], sF._z = FF * AF[2] + cF * AF[6] + IF * AF[10], sF._isDirty = !0, sF
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8968-L8970` → after: `L912-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L912-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L912-L918) · [Before (L8968-L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8968-L8970)

```diff
-       static OmitZeroLengthPredicate(ss, ds, xs) {
-         const fs = [];
-         return ds.subtract(ss).lengthSquared() > 0 && fs.push([ss, ds]), xs.subtract(ds).lengthSquared() > 0 && fs.push([ds, xs]), ss.subtract(xs).lengthSquared() > 0 && fs.push([xs, ss]), 0 === fs.length ? null : fs
+       static CatmullRom(FF, cF, IF, KF, sF) {
+         const AF = sF * sF,
+           uF = sF * AF,
+           iF = .5 * (2 * cF._x + (-FF._x + IF._x) * sF + (2 * FF._x - 5 * cF._x + 4 * IF._x - KF._x) * AF + (-FF._x + 3 * cF._x - 3 * IF._x + KF._x) * uF),
+           bF = .5 * (2 * cF._y + (-FF._y + IF._y) * sF + (2 * FF._y - 5 * cF._y + 4 * IF._y - KF._y) * AF + (-FF._y + 3 * cF._y - 3 * IF._y + KF._y) * uF),
+           oF = .5 * (2 * cF._z + (-FF._z + IF._z) * sF + (2 * FF._z - 5 * cF._z + 4 * IF._z - KF._z) * AF + (-FF._z + 3 * cF._z - 3 * IF._z + KF._z) * uF);
+         return new kF(iF, bF, oF)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8972-L8974` → after: `L920-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L920-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L920-L949) · [Before (L8972-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8972-L8974)

```diff
-       static OmitDuplicatesPredicate(ss, ds, xs, fs) {
-         const Bs = [];
-         return gx._SearchInPoints(ss, ds, fs) || Bs.push([ss, ds]), gx._SearchInPoints(ds, xs, fs) || Bs.push([ds, xs]), gx._SearchInPoints(xs, ss, fs) || Bs.push([xs, ss]), 0 === Bs.length ? null : Bs
+       static Clamp(FF, cF, IF) {
+         const KF = new kF;
+         return kF.ClampToRef(FF, cF, IF, KF), KF
+       }
+       static ClampToRef(FF, cF, IF, KF) {
+         let sF = FF._x;
+         sF = sF > IF._x ? IF._x : sF, sF = sF < cF._x ? cF._x : sF;
+         let AF = FF._y;
+         AF = AF > IF._y ? IF._y : AF, AF = AF < cF._y ? cF._y : AF;
+         let uF = FF._z;
+         return uF = uF > IF._z ? IF._z : uF, uF = uF < cF._z ? cF._z : uF, KF.gIF(sF, AF, uF), KF
+       }
+       static CheckExtends(FF, cF, IF) {
+         cF.minimizeInPlace(FF), IF.maximizeInPlace(FF)
+       }
+       static Hermite(FF, cF, IF, KF, sF) {
+ ... (14 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8976-L8980` → after: `L951-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L951-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L951-L953) · [Before (L8976-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8976-L8980)

```diff
-       static _SearchInPoints(ss, ds, xs) {
-         for (const fs of xs)
-           for (let xs = 0; xs < fs.length; xs++)
-             if (fs[xs]?.equals(ss) && (fs[xs + 1]?.equals(ds) || fs[xs - 1]?.equals(ds))) return !0;
-         return !1
+       static Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF) {
+         const uF = sF * sF;
+         return AF._x = 6 * (uF - sF) * FF._x + (3 * uF - 4 * sF + 1) * cF._x + 6 * (-uF + sF) * IF._x + (3 * uF - 2 * sF) * KF._x, AF._y = 6 * (uF - sF) * FF._y + (3 * uF - 4 * sF + 1) * cF._y + 6 * (-uF + sF) * IF._y + (3 * uF - 2 * sF) * KF._y, AF._z = 6 * (uF - sF) * FF._z + ( … [truncated]
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8982-L9003` → after: `L955-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L955-L957) · [Before (L8982-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L8982-L9003)

```diff
-       static MeshesToLines(ss, ds) {
-         const xs = [];
-         for (let fs = 0; fs < ss.length; fs++) {
-           const Bs = ss[fs],
-             Gs = Bs.getVerticesData(ls.l.PositionKind),
-             Ys = Bs.HGs();
-           if (Gs && Ys)
-             for (let ss = 0, Xs = 0; ss < Ys.length; ss++) {
-               const rs = 3 * Ys[Xs++],
-                 Es = 3 * Ys[Xs++],
-                 qs = 3 * Ys[Xs++],
-                 Ns = new as.o(Gs[rs], Gs[rs + 1], Gs[rs + 2]),
-                 Ks = new as.o(Gs[Es], Gs[Es + 1], Gs[Es + 2]),
-                 ws = new as.o(Gs[qs], Gs[qs + 1], Gs[qs + 2]);
-               if (ds) {
-                 const Xs = ds(Ns, Ks, ws, xs, ss, rs, Bs, fs, Gs, Ys);
- ... (6 more removed lines; see GitHub link above)
+       static Lerp(FF, cF, IF) {
+         const KF = new kF(0, 0, 0);
+         return kF.LerpToRef(FF, cF, IF, KF), KF
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9005-L9019` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L959-L960) · [Before (L9005-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9005-L9019)

```diff
-       static ToVector3Array(ss) {
-         if (Array.isArray(ss[0])) {
-           const ds = [],
-             xs = ss;
-           for (const ss of xs) {
-             const xs = [];
-             for (let ds = 0; ds < ss.length; ds += 3) xs.push(new as.o(ss[ds], ss[ds + 1], ss[ds + 2]));
-             ds.push(xs)
-           }
-           return ds
-         }
-         const ds = ss,
-           xs = [];
-         for (let fs = 0; fs < ds.length; fs += 3) xs.push(new as.o(ds[fs], ds[fs + 1], ds[fs + 2]));
-         return xs
+       static LerpToRef(FF, cF, IF, KF) {
+         return KF._x = FF._x + (cF._x - FF._x) * IF, KF._y = FF._y + (cF._y - FF._y) * IF, KF._z = FF._z + (cF._z - FF._z) * IF, KF._isDirty = !0, KF
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9021-L9022` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L962-L963) · [Before (L9021-L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9021-L9022)

```diff
-       static ToNumberArray(ss) {
-         return ss.flatMap((ss => [ss.x, ss.y, ss.z]))
+       static Dot(FF, cF) {
+         return FF._x * cF._x + FF._y * cF._y + FF._z * cF._z
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9024-L9031` → after: `L965-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L965-L966) · [Before (L9024-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9024-L9031)

```diff
-       static GetPointsCountInfo(ss) {
-         const ds = new Array(ss.length);
-         let xs = 0;
-         for (let fs = ss.length; fs--;) ds[fs] = ss[fs].length / 3, xs += ds[fs];
-         return {
-           total: xs,
-           counts: ds
-         }
+       dot(FF) {
+         return this._x * FF._x + this._y * FF._y + this._z * FF._z
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9033-L9043` → after: `L968-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L968-L970) · [Before (L9033-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9033-L9043)

```diff
-       static GetLineLength(ss) {
-         if (0 === ss.length) return 0;
-         let ds;
-         ds = "number" === typeof ss[0] ? gx.ToVector3Array(ss) : ss;
-         const xs = as.k.kK[0];
-         let fs = 0;
-         for (let Bs = 0; Bs < ds.length - 1; Bs++) {
-           const ss = ds[Bs];
-           fs += ds[Bs + 1].subtractToRef(ss, xs).length()
-         }
-         return fs
+       static Cross(FF, cF) {
+         const IF = new kF;
+         return kF.CrossToRef(FF, cF, IF), IF
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9045-L9055` → after: `L972-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L972-L976) · [Before (L9045-L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9045-L9055)

```diff
-       static GetLineLengthArray(ss, ds) {
-         const xs = ds ? new Float32Array(ds, 0, ss.length / 3) : new Float32Array(ss.length / 3);
-         let fs = 0;
-         for (let Bs = 0, Gs = ss.length / 3 - 1; Bs < Gs; Bs++) {
-           let ds = ss[3 * Bs + 0],
-             Gs = ss[3 * Bs + 1],
-             Ys = ss[3 * Bs + 2];
-           ds -= ss[3 * Bs + 3], Gs -= ss[3 * Bs + 4], Ys -= ss[3 * Bs + 5];
-           fs += Math.sqrt(ds * ds + Gs * Gs + Ys * Ys), xs[Bs + 1] = fs
-         }
-         return xs
+       static CrossToRef(FF, cF, IF) {
+         const KF = FF._y * cF._z - FF._z * cF._y,
+           sF = FF._z * cF._x - FF._x * cF._z,
+           AF = FF._x * cF._y - FF._y * cF._x;
+         return IF.gIF(KF, sF, AF), IF
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9057-L9067` → after: `L978-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L978-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L978-L980) · [Before (L9057-L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9057-L9067)

```diff
-       static SegmentizeSegmentByCount(ss, ds, xs) {
-         const fs = [],
-           Bs = ds.subtract(ss),
-           Gs = as.k.kK[0];
-         Gs.vxs(xs);
-         const Ys = as.k.kK[1];
-         Bs.divideToRef(Gs, Ys);
-         let Xs = ss.clone();
-         fs.push(Xs);
-         for (let rs = 0; rs < xs; rs++) Xs = Xs.clone(), fs.push(Xs.addInPlace(Ys));
-         return fs
+       static Normalize(FF) {
+         const cF = kF.Zero();
+         return kF.NormalizeToRef(FF, cF), cF
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9069-L9077` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L982-L983) · [Before (L9069-L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9069-L9077)

```diff
-       static SegmentizeLineBySegmentLength(ss, ds) {
-         const xs = ss[0] instanceof as.o ? gx.GetLineSegments(ss) : "number" === typeof ss[0] ? gx.GetLineSegments(gx.ToVector3Array(ss)) : ss,
-           fs = [];
-         for (const Bs of xs)
-           if (Bs.length > ds) {
-             const ss = gx.SegmentizeSegmentByCount(Bs.point1, Bs.point2, Math.ceil(Bs.length / ds));
-             for (const ds of ss) fs.push(ds)
-           } else fs.push(Bs.point1), fs.push(Bs.point2);
-         return fs
+       static NormalizeToRef(FF, cF) {
+         return FF.normalizeToRef(cF), cF
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9079-L9096` → after: `L985-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L985-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L985-L1014) · [Before (L9079-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9079-L9096)

```diff
-       static SegmentizeLineBySegmentCount(ss, ds) {
-         const xs = "number" === typeof ss[0] ? gx.ToVector3Array(ss) : ss,
-           fs = gx.GetLineLength(xs) / ds;
-         return gx.SegmentizeLineBySegmentLength(xs, fs)
-       }
-       static GetLineSegments(ss) {
-         const ds = [];
-         for (let xs = 0; xs < ss.length - 1; xs++) {
-           const fs = ss[xs],
-             Bs = ss[xs + 1],
-             Gs = Bs.subtract(fs).length();
-           ds.push({
-             point1: fs,
-             point2: Bs,
-             length: Gs
-           })
- ... (2 more removed lines; see GitHub link above)
+       static Project(FF, cF, IF, KF) {
+         const sF = new kF;
+         return kF.ProjectToRef(FF, cF, IF, KF, sF), sF
+       }
+       static ProjectToRef(FF, cF, IF, KF, sF) {
+         const AF = KF.width,
+           iF = KF.height,
+           bF = KF.x,
+           oF = KF.y,
+           rF = BF.Matrix[1],
+           GF = uF.e.LastCreatedEngine?.isNDCHalfZRange,
+           QF = GF ? 1 : .5,
+           YF = GF ? 0 : .5;
+         zF.FromValuesToRef(AF / 2, 0, 0, 0, 0, -iF / 2, 0, 0, 0, 0, QF, 0, bF + AF / 2, iF / 2 + oF, YF, 1, rF);
+         const JF = BF.Matrix[0];
+         return cF.multiplyToRef(IF, JF), JF.multiplyToRef(rF, JF), kF.TransformCoordinatesToRef(FF, JF, sF), sF
+ ... (14 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9098-L9103` → after: `L1016-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1016-L1017) · [Before (L9098-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9098-L9103)

```diff
-       static GetMinMaxSegmentLength(ss) {
-         const ds = gx.GetLineSegments(ss).sort((ss => ss.length));
-         return {
-           min: ds[0].length,
-           max: ds[ds.length - 1].length
-         }
+       static UnprojectToRef(FF, cF, IF, KF, sF, AF, uF) {
+         return kF.UnprojectFloatsToRef(FF._x, FF._y, FF._z, cF, IF, KF, sF, AF, uF), uF
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9105-L9127` → after: `L1019-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1019-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1019-L1023) · [Before (L9105-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9105-L9127)

```diff
-       static GetPositionOnLineByVisibility(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Bs = ds * xs;
-         let Gs = 0,
-           Ys = 0;
-         const Xs = ss.length;
-         for (let Es = 0; Es < Xs; Es++) {
-           if (Bs <= Gs + ss[Es].length) {
-             Ys = Es;
-             break
-           }
-           Gs += ss[Es].length
-         }
-         const rs = (Bs - Gs) / ss[Ys].length;
-         return ss[Ys].point2.subtractToRef(ss[Ys].point1, as.k.kK[0]), as.k.kK[0].scaleToRef(rs, as.k.kK[1]), fs || as.k.kK[1].addInPlace(ss[Ys].point1), as.k.kK[1].clone()
-       }
- ... (7 more removed lines; see GitHub link above)
+       static UnprojectFloatsToRef(FF, cF, IF, KF, sF, AF, iF, bF, oF) {
+         const rF = BF.Matrix[0];
+         AF.multiplyToRef(iF, rF), rF.multiplyToRef(bF, rF), rF.invert();
+         const GF = BF.vY[0];
+         return GF.x = FF / KF * 2 - 1, GF.y = -(cF / sF * 2 - 1), uF.e.LastCreatedEngine?.isNDCHalfZRange ? GF.z = IF : GF.z = 2 * IF - 1, kF.TransformCoordinatesToRef(GF, rF, oF), oF
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9129-L9130` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1025-L1027) · [Before (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9129-L9130)

```diff
-       static GetBezierLinePoints(ss, ds, xs, fs) {
-         return ix.f.CreateQuadraticBezier(ss, ds, xs, fs).getPoints().flatMap((ss => [ss.x, ss.y, ss.z]))
+       static Minimize(FF, cF) {
+         const IF = new kF;
+         return IF.vy(FF), IF.minimizeInPlace(cF), IF
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9132-L9138` → after: `L1029-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1029-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1029-L1105) · [Before (L9132-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9132-L9138)

```diff
-       static GetArrowCap(ss, ds, xs, fs, Bs) {
-         let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         return {
-           points: [ss.clone(), ss.add(ds.multiplyByFloats(xs, xs, xs))],
-           widths: [fs, Bs, Gs, Ys]
-         }
+       static Maximize(FF, cF) {
+         const IF = new kF;
+         return IF.vy(FF), IF.maximizeInPlace(cF), IF
+       }
+       static Distance(FF, cF) {
+         return Math.sqrt(kF.DistanceSquared(FF, cF))
+       }
+       static DistanceSquared(FF, cF) {
+         const IF = FF._x - cF._x,
+           KF = FF._y - cF._y,
+           sF = FF._z - cF._z;
+         return IF * IF + KF * KF + sF * sF
+       }
+       static ProjectOnTriangleToRef(FF, cF, IF, sF, AF) {
+         const uF = BF.vY[0],
+           bF = BF.vY[1],
+ ... (61 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9140-L9160` → after: `L1107-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1107-L1109) · [Before (L9140-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9140-L9160)

```diff
-       static GetPointsFromText(ss, ds, xs, fs) {
-         let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-           Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         const Ys = [],
-           Xs = ux(ss, ds, xs, fs);
-         for (const rs of Xs) {
-           for (const ss of rs.paths) {
-             const ds = [],
-               xs = ss.getPoints();
-             for (const ss of xs) ds.push(ss.x, ss.y, Bs);
-             Ys.push(ds)
-           }
-           if (Gs)
-             for (const ss of rs.holes) {
-               const ds = [],
-                 xs = ss.getPoints();
- ... (5 more removed lines; see GitHub link above)
+       static RotationFromAxisToRef(FF, cF, IF, KF) {
+         const sF = BF.Quaternion[0];
+         return YF.RotationQuaternionFromAxisToRef(FF, cF, IF, sF), sF.toEulerAnglesToRef(KF), KF
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9162-L9165` → after: `L1111-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1111-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1111-L1115) · [Before (L9162-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9162-L9165)

```diff
-       static Color3toRGBAUint8(ss) {
-         const ds = new Uint8Array(4 * ss.length);
-         for (let xs = 0, fs = 0; xs < ss.length; xs++) ds[fs++] = 255 * ss[xs].r, ds[fs++] = 255 * ss[xs].g, ds[fs++] = 255 * ss[xs].b, ds[fs++] = 255;
-         return ds
+     }
+     kF._V8PerformanceHack = new kF(.5, .5, .5), kF._UpReadOnly = kF.Up(), kF._DownReadOnly = kF.Down(), kF._LeftHandedForwardReadOnly = kF.Forward(!1), kF._RightHandedForwardReadOnly = kF.Forward(!0), kF._LeftHandedBackwardReadOnly = kF.Backward(!1), kF._RightHandedBackwardReadOn … [truncated]
+     class QF {
+       get x() {
+         return this._x
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9167-L9183` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1117-L1118) · [Before (L9167-L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9167-L9183)

```diff
-       static CreateColorsTexture(ss, ds, xs, fs) {
-         const Bs = fs.IK().getCaps().maxTextureSize ?? 1,
-           Gs = ds.length > Bs ? Bs : ds.length,
-           Ys = Math.ceil(ds.length / Bs);
-         Ys > 1 && (ds = [...ds, ...Array(Gs * Ys - ds.length).fill(ds[0])]);
-         const Xs = gx.Color3toRGBAUint8(ds),
-           rs = new es.c(Xs, Gs, Ys, qd.c.TEXTUREFORMAT_RGBA, fs, !1, !0, xs);
-         return rs.name = ss, rs
-       }
-       static PrepareEmptyColorsTexture(ss) {
-         if (!Fx.EmptyColorsTexture) {
-           const ds = new Uint8Array(4);
-           Fx.EmptyColorsTexture = new es.c(ds, 1, 1, qd.c.TEXTUREFORMAT_RGBA, ss, !1, !1, es.c.NEAREST_NEAREST), Fx.EmptyColorsTexture.name = "grlEmptyColorsTexture", Fx.EmptyColorsTexture.f_.addOnce((() => {
-             Fx.EmptyColorsTexture = null
-           }))
-         }
- ... (1 more removed lines; see GitHub link above)
+       set x(FF) {
+         this._x = FF, this._isDirty = !0
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9185-L9186` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1120-L1121) · [Before (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9185-L9186)

```diff
-       static DisposeEmptyColorsTexture() {
-         Fx.EmptyColorsTexture?.dispose(), Fx.EmptyColorsTexture = null
+       get y() {
+         return this._y
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9188-L9189` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1123-L1124) · [Before (L9188-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9188-L9189)

```diff
-       static BooleanToNumber(ss) {
-         return ss ? 1 : 0
+       set y(FF) {
+         this._y = FF, this._isDirty = !0
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9191-L9194` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1126-L1127) · [Before (L9191-L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9191-L9194)

```diff
-     }
-     class ex extends os.e {
-       constructor() {
-         super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS  … [truncated]
+       get z() {
+         return this._z
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9196-L9199` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1129-L1130) · [Before (L9196-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9196-L9199)

```diff
-     }
-     class Rx extends ms.b {
-       isCompatible(ss) {
-         return !0
+       set z(FF) {
+         this._z = FF, this._isDirty = !0
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9201-L9254` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1132-L1133) · [Before (L9201-L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9201-L9254)

```diff
-       constructor(ss, ds, xs) {
-         xs = xs || {
-           color: Fx.DEFAULT_COLOR
-         };
-         const fs = new ex;
-         fs.GREASED_LINE_HAS_COLOR = !!xs.color && !xs.useColors, fs.GREASED_LINE_SIZE_ATTENUATION = xs.sizeAttenuation ?? !1, fs.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === xs.colorDistributionType, fs.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (ds ?? ss.x_()).useRightHa … [truncated]
-           gx.DisposeEmptyColorsTexture()
-         }))
-       }
-       getAttributes(ss) {
-         ss.push("grl_offsets"), ss.push("grl_widths"), ss.push("grl_colorPointers"), ss.push("grl_counters"), this._cameraFacing ? (ss.push("grl_previousAndSide"), ss.push("grl_nextAndCounters")) : ss.push("grl_slopes")
-       }
-       getSamplers(ss) {
-         ss.push("grl_colors")
-       }
-       getActiveTextures(ss) {
- ... (38 more removed lines; see GitHub link above)
+       get w() {
+         return this._w
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9256-L9257` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1135-L1136) · [Before (L9256-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9256-L9257)

```diff
-       get isEnabled() {
-         return !0
+       set w(FF) {
+         this._w = FF, this._isDirty = !0
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9259-L9270` → after: `L1138-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1138-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1138-L1143) · [Before (L9259-L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9259-L9270)

```diff
-       bindForSubMesh(ss) {
-         if (this._cameraFacing) {
-           ss.Qxs("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ss.Qxs("viewProjection", this._scene.getTransformMatrix());
-           const ds = as.k.Vector4[0];
-           ds.x = this._aspect, ds.y = this._resolution.x, ds.z = this._resolution.y, ds.w = this.width, ss.updateVector4("grl_aspect_resolution_lineWidth", ds)
-         }
-         const ds = as.k.Vector4[0];
-         ds.x = gx.BooleanToNumber(this.useDash), ds.y = this._dashArray, ds.z = this.dashOffset, ds.w = this.dashRatio, ss.updateVector4("grl_dashOptions", ds);
-         const xs = as.k.Vector4[1];
-         xs.x = this.colorMode, xs.y = this.visibility, xs.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, xs.w = gx.BooleanToNumber(this.useColors), ss.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", xs), this._color && ss.updateColor3("grl_single … [truncated]
-         const fs = this.colorsTexture ?? Fx.EmptyColorsTexture;
-         ss.setTexture("grl_colors", fs), ss.updateFloat2("grl_textureSize", fs?.getSize().width ?? 1, fs?.getSize().height ?? 1)
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this._isDirty = !0, this._x = FF, this._y = cF, this._z = IF, this._w = KF
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9272-L9273` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1145-L1146) · [Before (L9272-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9272-L9273)

```diff
-       prepareDefines(ss, ds, xs) {
-         ss.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ss.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ss.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ss.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = ds.useRightHandedSyst … [truncated]
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9276` → after: `L1149-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1149-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1149-L1156) · [Before (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9276)

```diff
-         return Rx.GREASED_LINE_MATERIAL_NAME
+         return "Vector4"
+       }
+       getHashCode() {
+         let FF = rF(this._x);
+         return FF = 397 * FF ^ rF(this._y), FF = 397 * FF ^ rF(this._z), FF = 397 * FF ^ rF(this._w), FF
+       }
+       fuF() {
+         return [this._x, this._y, this._z, this._w]
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9278` → after: `L1158-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1158-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1158-L1161) · [Before (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9278)

```diff
-       getCustomCode(ss) {
+       toArray(FF, cF) {
+         return void 0 === cF && (cF = 0), FF[cF] = this._x, FF[cF + 1] = this._y, FF[cF + 2] = this._z, FF[cF + 3] = this._w, this
+       }
+       JG(FF) {
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9280-L9306` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1163) · [Before (L9280-L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9280-L9306)

```diff
-         return this._isGLSL(ds) ? function(ss, ds) {
-           if ("vertex" === ss) {
-             const ss = {
-               CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                v … [truncated]
-               CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #if … [truncated]
-               CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_reso … [truncated]
-             };
-             return ds && (ss["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ss
-           }
-           return "fragment" === ss ? {
-             CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float  … [truncated]
-             CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl … [truncated]
-           } : null
-         }(ss, this._cameraFacing) : function(ss, ds) {
-           if ("vertex" === ss) {
-             const ss = {
- ... (11 more removed lines; see GitHub link above)
+         return QF.FromArrayToRef(FF, cF, this), this
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9308-L9309` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1165-L1166) · [Before (L9308-L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9308-L9309)

```diff
-       dispose() {
-         this.colorsTexture?.dispose(), super.dispose()
+       addInPlace(FF) {
+         return this.x += FF._x, this.y += FF._y, this.z += FF._z, this.w += FF._w, this
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9311-L9312` → after: `L1168-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1168-L1169) · [Before (L9311-L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9311-L9312)

```diff
-       get colors() {
-         return this._colors
+       addInPlaceFromFloats(FF, cF, IF, KF) {
+         return this.x += FF, this.y += cF, this.z += IF, this.w += KF, this
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9314-L9315` → after: `L1171-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1171-L1172) · [Before (L9314-L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9314-L9315)

```diff
-       set colors(ss) {
-         this.setColors(ss)
+       add(FF) {
+         return new QF(this._x + FF.x, this._y + FF.y, this._z + FF.z, this._w + FF.w)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9317-L9327` → after: `L1174-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1174-L1175) · [Before (L9317-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9317-L9327)

```diff
-       setColors(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const fs = this._colors?.length ?? 0;
-         if (this._colors = ss, null !== ss && 0 !== ss.length) {
-           if (!ds || xs)
-             if (this.colorsTexture && fs === ss.length && !xs) {
-               const ds = gx.Color3toRGBAUint8(ss);
-               this.colorsTexture.update(ds)
-             } else this.colorsTexture?.dispose(), this.colorsTexture = gx.CreateColorsTexture(`${this._material.name}-colors-texture`, ss, this.colorsSampling, this._scene)
-         } else this.colorsTexture?.dispose()
+       addToRef(FF, cF) {
+         return cF.x = this._x + FF.x, cF.y = this._y + FF.y, cF.z = this._z + FF.z, cF.w = this._w + FF.w, cF
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9329-L9330` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1177-L1178) · [Before (L9329-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9329-L9330)

```diff
-       updateLazy() {
-         this._colors && this.setColors(this._colors, !1, !0)
+       VoF(FF) {
+         return this.x -= FF.x, this.y -= FF.y, this.z -= FF.z, this.w -= FF.w, this
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9332-L9333` → after: `L1180-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1180-L1181) · [Before (L9332-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9332-L9333)

```diff
-       get dashCount() {
-         return this._dashCount
+       subtract(FF) {
+         return new QF(this._x - FF.x, this._y - FF.y, this._z - FF.z, this._w - FF.w)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9335-L9336` → after: `L1183-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1183-L1184) · [Before (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9335-L9336)

```diff
-       set dashCount(ss) {
-         this._dashCount = ss, this._dashArray = 1 / ss
+       subtractToRef(FF, cF) {
+         return cF.x = this._x - FF.x, cF.y = this._y - FF.y, cF.z = this._z - FF.z, cF.w = this._w - FF.w, cF
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9338-L9339` → after: `L1186-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1186-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1186-L1187) · [Before (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9338-L9339)

```diff
-       get sizeAttenuation() {
-         return this._sizeAttenuation
+       subtractFromFloats(FF, cF, IF, KF) {
+         return new QF(this._x - FF, this._y - cF, this._z - IF, this._w - KF)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9341-L9342` → after: `L1189-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1189-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1189-L1190) · [Before (L9341-L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9341-L9342)

```diff
-       set sizeAttenuation(ss) {
-         this._sizeAttenuation = ss, this.markAllDefinesAsDirty()
+       subtractFromFloatsToRef(FF, cF, IF, KF, sF) {
+         return sF.x = this._x - FF, sF.y = this._y - cF, sF.z = this._z - IF, sF.w = this._w - KF, sF
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9344-L9345` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1192-L1193) · [Before (L9344-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9344-L9345)

```diff
-       get color() {
-         return this._color
+       nY() {
+         return new QF(-this._x, -this._y, -this._z, -this._w)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9347-L9348` → after: `L1195-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1195-L1196) · [Before (L9347-L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9347-L9348)

```diff
-       set color(ss) {
-         this.setColor(ss)
+       negateInPlace() {
+         return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9350-L9391` → after: `L1198-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1198-L1199) · [Before (L9350-L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9350-L9391)

```diff
-       setColor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         null === this._color && null !== ss || null !== this._color && null === ss ? (this._color = ss, ds || this.markAllDefinesAsDirty()) : this._color = ss
-       }
-       get colorsDistributionType() {
-         return this._colorsDistributionType
-       }
-       set colorsDistributionType(ss) {
-         this._colorsDistributionType = ss, this.markAllDefinesAsDirty()
-       }
-       get resolution() {
-         return this._resolution
-       }
-       set resolution(ss) {
-         this._aspect = ss.x / ss.y, this._resolution = ss
-       }
- ... (26 more removed lines; see GitHub link above)
+       negateToRef(FF) {
+         return FF.x = -this._x, FF.y = -this._y, FF.z = -this._z, FF.w = -this._w, FF
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9393-L9394` → after: `L1201-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1201-L1202) · [Before (L9393-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9393-L9394)

```diff
-       _isGLSL(ss) {
-         return 0 === ss || this._forceGLSL
+       scaleInPlace(FF) {
+         return this.x *= FF, this.y *= FF, this.z *= FF, this.w *= FF, this
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9396-L9433` → after: `L1204-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1204-L1205) · [Before (L9396-L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9396-L9433)

```diff
-     }
-     Rx.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", Rx.ForceGLSL = !1;
-     var Sx = xs(44140),
-       bx = xs(44152),
-       Wx = xs(42002),
-       cx = xs(44219),
-       Hx = xs(43566);
-     class vx extends cx.q {
-       constructor(ss, ds, fs) {
-         const Bs = ds.IK(),
-           Gs = Bs.isWebGPU && !(fs.forceGLSL || vx.ForceGLSL),
-           Ys = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
-         ds.useRightHandedSystem && Ys.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
-         const Xs = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
-         fs.cameraFacing ? (Ys.push("GREASED_LINE_CAMERA_FACING"), Xs.push("grl_previousAndSide", "grl_nextAndCounters")) : (Xs.push("grl_slopes"), Xs.push("grl_counters"));
-         const rs = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
- ... (22 more removed lines; see GitHub link above)
+       scale(FF) {
+         return new QF(this._x * FF, this._y * FF, this._z * FF, this._w * FF)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9435-L9436` → after: `L1207-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1207-L1208) · [Before (L9435-L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9435-L9436)

```diff
-       dispose() {
-         this._colorsTexture && this._colorsTexture !== Fx.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
+       scaleToRef(FF, cF) {
+         return cF.x = this._x * FF, cF.y = this._y * FF, cF.z = this._z * FF, cF.w = this._w * FF, cF
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9438-L9439` → after: `L1210-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1210-L1211) · [Before (L9438-L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9438-L9439)

```diff
-       _setColorModeAndColorDistributionType() {
-         this.setVector2("grl_colorModeAndColorDistributionType", new as.m(this._colorMode, this._colorsDistributionType))
+       scaleAndAddToRef(FF, cF) {
+         return cF.x += this._x * FF, cF.y += this._y * FF, cF.z += this._z * FF, cF.w += this._w * FF, cF
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9441-L9442` → after: `L1213-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1213-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1213-L1214) · [Before (L9441-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9441-L9442)

```diff
-       updateLazy() {
-         this._colors && this.setColors(this._colors, !1, !0)
+       equals(FF) {
+         return FF && this._x === FF.x && this._y === FF.y && this._z === FF.z && this._w === FF.w
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9444-L9445` → after: `L1216-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1216-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1216-L1218) · [Before (L9444-L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9444-L9445)

```diff
-       get colors() {
-         return this._colors
+       equalsWithEpsilon(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
+         return FF && (0, iF.WithinEpsilon)(this._x, FF.x, cF) && (0, iF.WithinEpsilon)(this._y, FF.y, cF) && (0, iF.WithinEpsilon)(this._z, FF.z, cF) && (0, iF.WithinEpsilon)(this._w, FF.w, cF)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9447-L9448` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1220-L1221) · [Before (L9447-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9447-L9448)

```diff
-       set colors(ss) {
-         this.setColors(ss)
+       goF(FF, cF, IF, KF) {
+         return this._x === FF && this._y === cF && this._z === IF && this._w === KF
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9450-L9464` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1223-L1224) · [Before (L9450-L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9450-L9464)

```diff
-       setColors(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const fs = this._colors?.length ?? 0;
-         if (this._colors = ss, null !== ss && 0 !== ss.length) {
-           if (!ds || xs)
-             if (this._colorsTexture && fs === ss.length && !xs) {
-               const ds = gx.Color3toRGBAUint8(ss);
-               this._colorsTexture.update(ds)
-             } else this._colorsTexture && this._colorsTexture !== Fx.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = gx.CreateColorsTexture(`${this.name}-colors-texture`, ss, this.colorsSampling, this.x_())
-         } else {
-           this._colorsTexture && this._colorsTexture !== Fx.EmptyColorsTexture && this._colorsTexture.dispose();
-           const ss = this.x_();
-           ss && (this.colorsTexture = gx.PrepareEmptyColorsTexture(ss))
-         }
+       multiplyInPlace(FF) {
+         return this.x *= FF.x, this.y *= FF.y, this.z *= FF.z, this.w *= FF.w, this
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9466-L9467` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1226-L1227) · [Before (L9466-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9466-L9467)

```diff
-       get colorsTexture() {
-         return this._colorsTexture ?? null
+       multiply(FF) {
+         return new QF(this._x * FF.x, this._y * FF.y, this._z * FF.z, this._w * FF.w)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9469-L9470` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1229-L1230) · [Before (L9469-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9469-L9470)

```diff
-       set colorsTexture(ss) {
-         this._colorsTexture = ss, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
+       multiplyToRef(FF, cF) {
+         return cF.x = this._x * FF.x, cF.y = this._y * FF.y, cF.z = this._z * FF.z, cF.w = this._w * FF.w, cF
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9472-L9473` → after: `L1232-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1232-L1233) · [Before (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9472-L9473)

```diff
-       get width() {
-         return this._width
+       multiplyByFloats(FF, cF, IF, KF) {
+         return new QF(this._x * FF, this._y * cF, this._z * IF, this._w * KF)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9475-L9476` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1235-L1236) · [Before (L9475-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9475-L9476)

```diff
-       set width(ss) {
-         this._width = ss, this.setFloat("grlWidth", ss)
+       divide(FF) {
+         return new QF(this._x / FF.x, this._y / FF.y, this._z / FF.z, this._w / FF.w)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9478-L9479` → after: `L1238-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1238-L1239) · [Before (L9478-L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9478-L9479)

```diff
-       get useColors() {
-         return this._useColors
+       divideToRef(FF, cF) {
+         return cF.x = this._x / FF.x, cF.y = this._y / FF.y, cF.z = this._z / FF.z, cF.w = this._w / FF.w, cF
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9481-L9482` → after: `L1241-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1241-L1242) · [Before (L9481-L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9481-L9482)

```diff
-       set useColors(ss) {
-         this._useColors = ss, this.setFloat("grlUseColors", gx.BooleanToNumber(ss))
+       divideInPlace(FF) {
+         return this.divideToRef(FF, this)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9484-L9485` → after: `L1244-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1244-L1245) · [Before (L9484-L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9484-L9485)

```diff
-       get colorsSampling() {
-         return this._colorsSampling
+       minimizeInPlace(FF) {
+         return FF.x < this._x && (this.x = FF.x), FF.y < this._y && (this.y = FF.y), FF.z < this._z && (this.z = FF.z), FF.w < this._w && (this.w = FF.w), this
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9487-L9488` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1247-L1248) · [Before (L9487-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9487-L9488)

```diff
-       set colorsSampling(ss) {
-         this._colorsSampling = ss
+       maximizeInPlace(FF) {
+         return FF.x > this._x && (this.x = FF.x), FF.y > this._y && (this.y = FF.y), FF.z > this._z && (this.z = FF.z), FF.w > this._w && (this.w = FF.w), this
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9490-L9491` → after: `L1250-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1250-L1251) · [Before (L9490-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9490-L9491)

```diff
-       get visibility() {
-         return this._visibility
+       minimizeInPlaceFromFloats(FF, cF, IF, KF) {
+         return this.x = Math.min(FF, this._x), this.y = Math.min(cF, this._y), this.z = Math.min(IF, this._z), this.w = Math.min(KF, this._w), this
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9493-L9494` → after: `L1253-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1253-L1254) · [Before (L9493-L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9493-L9494)

```diff
-       set visibility(ss) {
-         this._visibility = ss, this.setFloat("grlVisibility", ss)
+       maximizeInPlaceFromFloats(FF, cF, IF, KF) {
+         return this.x = Math.max(FF, this._x), this.y = Math.max(cF, this._y), this.z = Math.max(IF, this._z), this.w = Math.max(KF, this._w), this
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9496-L9497` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1256-L1257) · [Before (L9496-L9497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9496-L9497)

```diff
-       get useDash() {
-         return this._useDash
+       floorToRef(FF) {
+         return FF.x = Math.floor(this._x), FF.y = Math.floor(this._y), FF.z = Math.floor(this._z), FF.w = Math.floor(this._w), FF
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9499-L9500` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1259-L1260) · [Before (L9499-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9499-L9500)

```diff
-       set useDash(ss) {
-         this._useDash = ss, this.setFloat("grlUseDash", gx.BooleanToNumber(ss))
+       floor() {
+         return new QF(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9502-L9503` → after: `L1262-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1262-L1263) · [Before (L9502-L9503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9502-L9503)

```diff
-       get dashOffset() {
-         return this._dashOffset
+       fractToRef(FF) {
+         return FF.x = this._x - Math.floor(this._x), FF.y = this._y - Math.floor(this._y), FF.z = this._z - Math.floor(this._z), FF.w = this._w - Math.floor(this._w), FF
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9505-L9506` → after: `L1265-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1265-L1266) · [Before (L9505-L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9505-L9506)

```diff
-       set dashOffset(ss) {
-         this._dashOffset = ss, this.setFloat("grlDashOffset", ss)
+       fract() {
+         return new QF(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9508-L9509` → after: `L1268-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1268-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1268-L1269) · [Before (L9508-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9508-L9509)

```diff
-       get dashRatio() {
-         return this._dashRatio
+       length() {
+         return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9511-L9512` → after: `L1271-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1271-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1271-L1275) · [Before (L9511-L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9511-L9512)

```diff
-       set dashRatio(ss) {
-         this._dashRatio = ss, this.setFloat("grlDashRatio", ss)
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
+       }
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9514-L9515` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1277-L1278) · [Before (L9514-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9514-L9515)

```diff
-       get dashCount() {
-         return this._dashCount
+       normalizeFromLength(FF) {
+         return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9517-L9518` → after: `L1280-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1280-L1281) · [Before (L9517-L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9517-L9518)

```diff
-       set dashCount(ss) {
-         this._dashCount = ss, this._dashArray = 1 / ss, this.setFloat("grlDashArray", this._dashArray)
+       normalizeToNew() {
+         return this.normalizeToRef(new QF)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9520-L9521` → after: `L1283-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1283-L1285) · [Before (L9520-L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9520-L9521)

```diff
-       get sizeAttenuation() {
-         return this._sizeAttenuation
+       normalizeToRef(FF) {
+         const cF = this.length();
+         return 0 === cF || 1 === cF ? (FF.x = this._x, FF.y = this._y, FF.z = this._z, FF.w = this._w, FF) : this.scaleToRef(1 / cF, FF)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9523-L9524` → after: `L1287-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1287-L1288) · [Before (L9523-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9523-L9524)

```diff
-       set sizeAttenuation(ss) {
-         this._sizeAttenuation = ss, this.setFloat("grlSizeAttenuation", gx.BooleanToNumber(ss))
+       toVector3() {
+         return new kF(this._x, this._y, this._z)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9526-L9527` → after: `L1290-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1290-L1291) · [Before (L9526-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9526-L9527)

```diff
-       get color() {
-         return this._color
+       clone() {
+         return new QF(this._x, this._y, this._z, this._w)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9529-L9530` → after: `L1293-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1293-L1294) · [Before (L9529-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9529-L9530)

```diff
-       set color(ss) {
-         this.setColor(ss)
+       vy(FF) {
+         return this.x = FF.x, this.y = FF.y, this.z = FF.z, this.w = FF.w, this
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9532-L9533` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1296-L1297) · [Before (L9532-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9532-L9533)

```diff
-       setColor(ss) {
-         ss = ss ?? Fx.DEFAULT_COLOR, this._color = ss, this.setColor3("grlColor", ss)
+       gIF(FF, cF, IF, KF) {
+         return this.x = FF, this.y = cF, this.z = IF, this.w = KF, this
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9535-L9536` → after: `L1299-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1299-L1300) · [Before (L9535-L9536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9535-L9536)

```diff
-       get colorsDistributionType() {
-         return this._colorsDistributionType
+       set(FF, cF, IF, KF) {
+         return this.gIF(FF, cF, IF, KF)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9538-L9539` → after: `L1302-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1302-L1303) · [Before (L9538-L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9538-L9539)

```diff
-       set colorsDistributionType(ss) {
-         this._colorsDistributionType = ss, this._setColorModeAndColorDistributionType()
+       RIF(FF) {
+         return this.x = this.y = this.z = this.w = FF, this
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9541-L9542` → after: `L1305-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1305-L1306) · [Before (L9541-L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9541-L9542)

```diff
-       get colorMode() {
-         return this._colorMode
+       dot(FF) {
+         return this._x * FF.x + this._y * FF.y + this._z * FF.z + this._w * FF.w
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9544-L9545` → after: `L1308-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1308-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1308-L1309) · [Before (L9544-L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9544-L9545)

```diff
-       set colorMode(ss) {
-         this._colorMode = ss, this._setColorModeAndColorDistributionType()
+       static FromArray(FF, cF) {
+         return cF || (cF = 0), new QF(FF[cF], FF[cF + 1], FF[cF + 2], FF[cF + 3])
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9547-L9548` → after: `L1311-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1311-L1312) · [Before (L9547-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9547-L9548)

```diff
-       get resolution() {
-         return this._resolution
+       static FromArrayToRef(FF, cF, IF) {
+         return IF.x = FF[cF], IF.y = FF[cF + 1], IF.z = FF[cF + 2], IF.w = FF[cF + 3], IF
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9550-L9551` → after: `L1314-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1314-L1315) · [Before (L9550-L9551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9550-L9551)

```diff
-       set resolution(ss) {
-         this._resolution = ss, this.setVector2("grlResolution", ss), this.setFloat("grlAspect", ss.x / ss.y)
+       static FromFloatArrayToRef(FF, cF, IF) {
+         return QF.FromArrayToRef(FF, cF, IF), IF
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9553-L9571` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1317-L1318) · [Before (L9553-L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9553-L9571)

```diff
-       serialize() {
-         const ss = super.serialize(),
-           ds = {
-             colorDistributionType: this._colorsDistributionType,
-             colorsSampling: this._colorsSampling,
-             colorMode: this._colorMode,
-             color: this._color,
-             dashCount: this._dashCount,
-             dashOffset: this._dashOffset,
-             dashRatio: this._dashRatio,
-             resolution: this._resolution,
-             sizeAttenuation: this._sizeAttenuation,
-             useColors: this._useColors,
-             useDash: this._useDash,
-             visibility: this._visibility,
-             width: this._width,
- ... (3 more removed lines; see GitHub link above)
+       static FromFloatsToRef(FF, cF, IF, KF, sF) {
+         return sF.x = FF, sF.y = cF, sF.z = IF, sF.w = KF, sF
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9573-L9575` → after: `L1320-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1320-L1321) · [Before (L9573-L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9573-L9575)

```diff
-       parse(ss, ds, xs) {
-         const fs = ss.greasedLineMaterialOptions;
-         this._colorsTexture?.dispose(), fs.color && (this.color = fs.color), fs.colorDistributionType && (this.colorsDistributionType = fs.colorDistributionType), fs.colorsSampling && (this.colorsSampling = fs.colorsSampling), fs.colorMode && (this.colorMode = fs.colorMode), fs.u … [truncated]
+       static Zero() {
+         return new QF(0, 0, 0, 0)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9577-L9591` → after: `L1323-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1323-L1324) · [Before (L9577-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9577-L9591)

```diff
-     }
-     var Ux, Tx, yx;
-     vx.ForceGLSL = !1,
-       function(ss) {
-         ss[ss.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ss[ss.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
-       }(Ux || (Ux = {})),
-       function(ss) {
-         ss[ss.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ss[ss.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ss[ss.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
-       }(Tx || (Tx = {})),
-       function(ss) {
-         ss[ss.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ss[ss.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ss[ss.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ss[ss.AUTO_DIRECTIONS_FACE_TO = 3] = … [truncated]
-       }(yx || (yx = {}));
-     class Zx extends Sx.b {
-       constructor(ss, ds, xs) {
-         super(ss, ds, null, null, !1, !1), this.name = ss, this._options = xs, this._lazy = !1, this._updatable = !1, this._engine = ds.IK(), this._lazy = xs.lazy ?? !1, this._updatable = xs.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._po … [truncated]
+       static One() {
+         return new QF(1, 1, 1, 1)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9593-L9594` → after: `L1326-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1326-L1329) · [Before (L9593-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9593-L9594)

```diff
-       getClassName() {
-         return "GreasedLineMesh"
+       static Random() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new QF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9596-L9600` → after: `L1331-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1331-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1331-L1335) · [Before (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9596-L9600)

```diff
-       _updateWidthsWithValue(ss) {
-         let ds = 0;
-         for (const fs of this._points) ds += fs.length;
-         const xs = ds / 3 * 2 - this._widths.length;
-         for (let fs = 0; fs < xs; fs++) this._widths.push(ss)
+       static RandomToRef() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         return IF.x = (0, iF.RandomRange)(FF, cF), IF.y = (0, iF.RandomRange)(FF, cF), IF.z = (0, iF.RandomRange)(FF, cF), IF.w = (0, iF.RandomRange)(FF, cF), IF
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9602-L9603` → after: `L1337-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1337-L1338) · [Before (L9602-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9602-L9603)

```diff
-       updateLazy() {
-         this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.nK && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
+       static Clamp(FF, cF, IF) {
+         return QF.ClampToRef(FF, cF, IF, new QF)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9605-L9607` → after: `L1340-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1340-L1341) · [Before (L9605-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9605-L9607)

```diff
-       addPoints(ss, ds) {
-         for (const xs of ss) this._points.push(xs);
-         this._lazy || this.setPoints(this._points, ds)
+       static ClampToRef(FF, cF, IF, KF) {
+         return KF.x = (0, iF.Clamp)(FF.x, cF.x, IF.x), KF.y = (0, iF.Clamp)(FF.y, cF.y, IF.y), KF.z = (0, iF.Clamp)(FF.z, cF.z, IF.z), KF.w = (0, iF.Clamp)(FF.w, cF.w, IF.w), KF
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9609-L9611` → after: `L1343-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1343-L1344) · [Before (L9609-L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9609-L9611)

```diff
-       dispose(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super.dispose(ss, ds)
+       static CheckExtends(FF, cF, IF) {
+         cF.minimizeInPlace(FF), IF.maximizeInPlace(FF)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9613-L9614` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1346-L1347) · [Before (L9613-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9613-L9614)

```diff
-       isLazy() {
-         return this._lazy
+       static get ZeroReadOnly() {
+         return QF._ZeroReadOnly
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9616-L9617` → after: `L1349-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1349-L1350) · [Before (L9616-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9616-L9617)

```diff
-       get uvs() {
-         return this._uvs
+       static Normalize(FF) {
+         return QF.NormalizeToRef(FF, new QF)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9619-L9620` → after: `L1352-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1352-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1352-L1353) · [Before (L9619-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9619-L9620)

```diff
-       set uvs(ss) {
-         this._uvs = ss instanceof Float32Array ? ss : new Float32Array(ss), this._createVertexBuffers()
+       static NormalizeToRef(FF, cF) {
+         return FF.normalizeToRef(cF), cF
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9622-L9623` → after: `L1355-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1355-L1357) · [Before (L9622-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9622-L9623)

```diff
-       get offsets() {
-         return this._offsets
+       static Minimize(FF, cF) {
+         const IF = new QF;
+         return IF.vy(FF), IF.minimizeInPlace(cF), IF
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9625-L9626` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1359-L1361) · [Before (L9625-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9625-L9626)

```diff
-       set offsets(ss) {
-         this.material instanceof vx && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ss?.length > 0), this._offsets = ss, this._offsetsBuffer ? this._offsetsBuffer.update(ss) : this._createOffsetsBuffer(ss)
+       static Maximize(FF, cF) {
+         const IF = new QF;
+         return IF.vy(FF), IF.maximizeInPlace(cF), IF
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9628-L9629` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1363-L1364) · [Before (L9628-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9628-L9629)

```diff
-       get widths() {
-         return this._widths
+       static Distance(FF, cF) {
+         return Math.sqrt(QF.DistanceSquared(FF, cF))
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9631-L9632` → after: `L1366-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1366-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1366-L1371) · [Before (L9631-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9631-L9632)

```diff
-       set widths(ss) {
-         this._widths = ss, this._lazy || this._widthsBuffer && this._widthsBuffer.update(ss)
+       static DistanceSquared(FF, cF) {
+         const IF = FF.x - cF.x,
+           KF = FF.y - cF.y,
+           sF = FF.z - cF.z,
+           AF = FF.w - cF.w;
+         return IF * IF + KF * KF + sF * sF + AF * AF
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9634-L9635` → after: `L1373-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1373-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1373-L1374) · [Before (L9634-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9634-L9635)

```diff
-       get colorPointers() {
-         return this._colorPointers
+       static Center(FF, cF) {
+         return QF.CenterToRef(FF, cF, new QF)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9637-L9638` → after: `L1376-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1376-L1377) · [Before (L9637-L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9637-L9638)

```diff
-       set colorPointers(ss) {
-         this._colorPointers = ss, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(ss)
+       static CenterToRef(FF, cF, IF) {
+         return IF.x = (FF.x + cF.x) / 2, IF.y = (FF.y + cF.y) / 2, IF.z = (FF.z + cF.z) / 2, IF.w = (FF.w + cF.w) / 2, IF
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9640-L9643` → after: `L1379-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1379-L1380) · [Before (L9640-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9640-L9643)

```diff
-       get greasedLineMaterial() {
-         if (this.material && this.material instanceof vx) return this.material;
-         const ss = this.material?.pluginManager?.getPlugin(Rx.GREASED_LINE_MATERIAL_NAME);
-         return ss || void 0
+       static TransformCoordinates(FF, cF) {
+         return QF.TransformCoordinatesToRef(FF, cF, new QF)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9645-L9647` → after: `L1382-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1382-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1382-L1383) · [Before (L9645-L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9645-L9647)

```diff
-       get points() {
-         const ss = [];
-         return Wx.b.DeepCopy(this._points, ss), ss
+       static TransformCoordinatesToRef(FF, cF, IF) {
+         return QF.TransformCoordinatesFromFloatsToRef(FF._x, FF._y, FF._z, cF, IF), IF
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9649-L9650` → after: `L1385-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1385-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1385-L1391) · [Before (L9649-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9649-L9650)

```diff
-       setPoints(ss, ds) {
-         this._points = gx.ConvertPoints(ss, ds?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), ds?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, ds)
+       static TransformCoordinatesFromFloatsToRef(FF, cF, IF, KF, sF) {
+         const AF = KF.m,
+           uF = FF * AF[0] + cF * AF[4] + IF * AF[8] + AF[12],
+           iF = FF * AF[1] + cF * AF[5] + IF * AF[9] + AF[13],
+           bF = FF * AF[2] + cF * AF[6] + IF * AF[10] + AF[14],
+           oF = FF * AF[3] + cF * AF[7] + IF * AF[11] + AF[15];
+         return sF.x = uF, sF.y = iF, sF.z = bF, sF.w = oF, sF
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9652-L9653` → after: `L1393-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1393-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1393-L1394) · [Before (L9652-L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9652-L9653)

```diff
-       _initGreasedLine() {
-         this._vertexPositions = [], this._indices = [], this._uvs = []
+       static TransformNormal(FF, cF) {
+         return QF.TransformNormalToRef(FF, cF, new QF)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9655-L9664` → after: `L1396-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1396-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1396-L1401) · [Before (L9655-L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9655-L9664)

```diff
-       _createLineOptions() {
-         return {
-           points: this._points,
-           colorPointers: this._colorPointers,
-           lazy: this._lazy,
-           updatable: this._updatable,
-           uvs: this._uvs,
-           widths: this._widths,
-           ribbonOptions: this._options.ribbonOptions
-         }
+       static TransformNormalToRef(FF, cF, IF) {
+         const KF = cF.m,
+           sF = FF.x * KF[0] + FF.y * KF[4] + FF.z * KF[8],
+           AF = FF.x * KF[1] + FF.y * KF[5] + FF.z * KF[9],
+           uF = FF.x * KF[2] + FF.y * KF[6] + FF.z * KF[10];
+         return IF.x = sF, IF.y = AF, IF.z = uF, IF.w = FF.w, IF
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9666-L9667` → after: `L1403-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1403-L1405) · [Before (L9666-L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9666-L9667)

```diff
-       serialize(ss) {
-         super.serialize(ss), ss.type = this.getClassName(), ss.lineOptions = this._createLineOptions()
+       static TransformNormalFromFloatsToRef(FF, cF, IF, KF, sF, AF) {
+         const uF = sF.m;
+         return AF.x = FF * uF[0] + cF * uF[4] + IF * uF[8], AF.y = FF * uF[1] + cF * uF[5] + IF * uF[9], AF.z = FF * uF[2] + cF * uF[6] + IF * uF[10], AF.w = KF, AF
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9669-L9672` → after: `L1407-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1407-L1409) · [Before (L9669-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9669-L9672)

```diff
-       _createVertexBuffers() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ds = new bx.d;
-         return ds.positions = this._vertexPositions, ds.indices = this._indices, ds.uvs = this._uvs, ss && (ds.normals = [], bx.d.ComputeNormals(this._vertexPositions, this._indices, ds.normals)), ds.applyToMesh(this, this._options.updatable), ds
+       static FromVector3(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new QF(FF._x, FF._y, FF._z, cF)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9674-L9677` → after: `L1411-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1411-L1412) · [Before (L9674-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9674-L9677)

```diff
-       _createOffsetsBuffer(ss) {
-         const ds = this._scene.IK(),
-           xs = new ls.c(ds, ss, this._updatable, 3);
-         this.setVerticesBuffer(xs.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = xs
+       static Dot(FF, cF) {
+         return FF.x * cF.x + FF.y * cF.y + FF.z * cF.z + FF.w * cF.w
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9681-L9682` → after: `L1417-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1417-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1417-L1418) · [Before (L9681-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9681-L9682)

```diff
-       constructor(ss, ds) {
-         this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, … [truncated]
+       get x() {
+         return this._x
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9684-L9685` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1420-L1421) · [Before (L9684-L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9684-L9685)

```diff
-       getIndicesAccessor(ss, ds, xs, fs, Bs) {
-         return this._indicesAccessorMap.get(ss)?.get(ds)?.get(xs)?.get(fs)?.get(Bs)
+       set x(FF) {
+         this._x = FF, this._isDirty = !0
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9687-L9695` → after: `L1423-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1423-L1424) · [Before (L9687-L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9687-L9695)

```diff
-       setIndicesAccessor(ss, ds, xs, fs, Bs, Gs) {
-         let Ys = this._indicesAccessorMap.get(ss);
-         Ys || (Ys = new Map, this._indicesAccessorMap.set(ss, Ys));
-         let Xs = Ys.get(ds);
-         Xs || (Xs = new Map, Ys.set(ds, Xs));
-         let rs = Xs.get(xs);
-         rs || (rs = new Map, Xs.set(xs, rs));
-         let Es = rs.get(fs);
-         Es || (Es = new Map, rs.set(fs, Es)), Es.set(Bs, Gs)
+       get y() {
+         return this._y
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9697-L9698` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1426-L1427) · [Before (L9697-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9697-L9698)

```diff
-       pushExportedNode(ss) {
-         this._exportedNodes.has(ss) || this._exportedNodes.add(ss)
+       set y(FF) {
+         this._y = FF, this._isDirty = !0
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9700-L9701` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1429-L1430) · [Before (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9700-L9701)

```diff
-       getNodesSet() {
-         return this._exportedNodes
+       get z() {
+         return this._z
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9703-L9704` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1432-L1433) · [Before (L9703-L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9703-L9704)

```diff
-       getVertexBufferView(ss) {
-         return this._vertexBufferViewMap.get(ss)
+       set z(FF) {
+         this._z = FF, this._isDirty = !0
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9706-L9707` → after: `L1435-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1435-L1436) · [Before (L9706-L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9706-L9707)

```diff
-       setVertexBufferView(ss, ds) {
-         this._vertexBufferViewMap.set(ss, ds)
+       get w() {
+         return this._w
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9709-L9710` → after: `L1438-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1438-L1439) · [Before (L9709-L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9709-L9710)

```diff
-       setRemappedBufferView(ss, ds, xs) {
-         this._remappedBufferView.set(ss, new Map), this._remappedBufferView.get(ss).set(ds, xs)
+       set w(FF) {
+         this._w = FF, this._isDirty = !0
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9712-L9713` → after: `L1441-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1441-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1441-L1446) · [Before (L9712-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9712-L9713)

```diff
-       getRemappedBufferView(ss, ds) {
-         return this._remappedBufferView.get(ss)?.get(ds)
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this._isDirty = !0, this._x = FF, this._y = cF, this._z = IF, this._w = KF
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9715-L9716` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1448-L1449) · [Before (L9715-L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9715-L9716)

```diff
-       getVertexAccessor(ss, ds, xs) {
-         return this._vertexAccessorMap.get(ss)?.get(ds)?.get(xs)
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9718-L9722` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1451-L1452) · [Before (L9718-L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9718-L9722)

```diff
-       setVertexAccessor(ss, ds, xs, fs) {
-         let Bs = this._vertexAccessorMap.get(ss);
-         Bs || (Bs = new Map, this._vertexAccessorMap.set(ss, Bs));
-         let Gs = Bs.get(ds);
-         Gs || (Gs = new Map, Bs.set(ds, Gs)), Gs.set(xs, fs)
+       getClassName() {
+         return "Quaternion"
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9724-L9725` → after: `L1454-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1454-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1454-L1456) · [Before (L9724-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9724-L9725)

```diff
-       hasVertexColorAlpha(ss) {
-         return this._vertexMapColorAlpha.get(ss) || !1
+       getHashCode() {
+         let FF = rF(this._x);
+         return FF = 397 * FF ^ rF(this._y), FF = 397 * FF ^ rF(this._z), FF = 397 * FF ^ rF(this._w), FF
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9727-L9728` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1458-L1459) · [Before (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9727-L9728)

```diff
-       setHasVertexColorAlpha(ss, ds) {
-         return this._vertexMapColorAlpha.set(ss, ds)
+       fuF() {
+         return [this._x, this._y, this._z, this._w]
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9730-L9731` → after: `L1461-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1461-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1461-L1463) · [Before (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9730-L9731)

```diff
-       getMesh(ss) {
-         return this._meshMap.get(ss)
+       toArray(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return FF[cF] = this._x, FF[cF + 1] = this._y, FF[cF + 2] = this._z, FF[cF + 3] = this._w, this
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9733-L9734` → after: `L1465-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1465-L1467) · [Before (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9733-L9734)

```diff
-       setMesh(ss, ds) {
-         this._meshMap.set(ss, ds)
+       JG(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return YF.FromArrayToRef(FF, cF, this)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9736-L9738` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1469-L1470) · [Before (L9736-L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9736-L9738)

```diff
-       bindMorphDataToMesh(ss, ds) {
-         const xs = this._meshMorphTargetMap.get(ss) || [];
-         this._meshMorphTargetMap.set(ss, xs), -1 === xs.indexOf(ds) && xs.push(ds)
+       equals(FF) {
+         return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z && this._w === FF._w
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9740-L9741` → after: `L1472-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1472-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1472-L1474) · [Before (L9740-L9741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9740-L9741)

```diff
-       getMorphTargetsFromMesh(ss) {
-         return this._meshMorphTargetMap.get(ss)
+       equalsWithEpsilon(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
+         return FF && (0, iF.WithinEpsilon)(this._x, FF._x, cF) && (0, iF.WithinEpsilon)(this._y, FF._y, cF) && (0, iF.WithinEpsilon)(this._z, FF._z, cF) && (0, iF.WithinEpsilon)(this._w, FF._w, cF)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9743-L9769` → after: `L1476-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1476-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1476-L1478) · [Before (L9743-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9743-L9769)

```diff
-     }
-     class Ax {
-       _ApplyExtension(ss, ds, xs, fs) {
-         if (xs >= ds.length) return Promise.resolve(ss);
-         const Bs = fs(ds[xs], ss);
-         return Bs ? Bs.then((async ss => ss ? await this._ApplyExtension(ss, ds, xs + 1, fs) : null)) : this._ApplyExtension(ss, ds, xs + 1, fs)
-       }
-       _ApplyExtensions(ss, ds) {
-         const xs = [];
-         for (const fs of Ax._ExtensionNames) xs.push(this._extensions[fs]);
-         return this._ApplyExtension(ss, xs, 0, ds)
-       }
-       _extensionsPostExportNodeAsync(ss, ds, xs, fs, Bs) {
-         return this._ApplyExtensions(ds, ((ds, Gs) => ds.postExportNodeAsync && ds.postExportNodeAsync(ss, Gs, xs, fs, Bs, this._bufferManager)))
-       }
-       _extensionsPostExportMaterialAsync(ss, ds, xs) {
- ... (11 more removed lines; see GitHub link above)
+       isApprox(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
+         return FF && ((0, iF.WithinEpsilon)(this._x, FF._x, cF) && (0, iF.WithinEpsilon)(this._y, FF._y, cF) && (0, iF.WithinEpsilon)(this._z, FF._z, cF) && (0, iF.WithinEpsilon)(this._w, FF._w, cF) || (0, iF.WithinEpsilon)(this._x, -FF._x, cF) && (0, iF.WithinEpsilon)(this._y, - … [truncated]
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9771-L9775` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1480-L1481) · [Before (L9771-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9771-L9775)

```diff
-       _extensionsPostExportTextures(ss, ds, xs) {
-         for (const fs of Ax._ExtensionNames) {
-           const Bs = this._extensions[fs];
-           Bs.postExportTexture && Bs.postExportTexture(ss, ds, xs)
-         }
+       clone() {
+         return new YF(this._x, this._y, this._z, this._w)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9777-L9781` → after: `L1483-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1483-L1484) · [Before (L9777-L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9777-L9781)

```diff
-       _extensionsPostExportMeshPrimitive(ss) {
-         for (const ds of Ax._ExtensionNames) {
-           const xs = this._extensions[ds];
-           xs.postExportMeshPrimitive && xs.postExportMeshPrimitive(ss, this._bufferManager, this._accessors)
-         }
+       vy(FF) {
+         return this._x = FF._x, this._y = FF._y, this._z = FF._z, this._w = FF._w, this._isDirty = !0, this
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9783-L9787` → after: `L1486-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1486-L1487) · [Before (L9783-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9783-L9787)

```diff
-       async _extensionsPreGenerateBinaryAsync() {
-         for (const ss of Ax._ExtensionNames) {
-           const ds = this._extensions[ss];
-           ds.preGenerateBinaryAsync && await ds.preGenerateBinaryAsync(this._bufferManager)
-         }
+       gIF(FF, cF, IF, KF) {
+         return this._x = FF, this._y = cF, this._z = IF, this._w = KF, this._isDirty = !0, this
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9789-L9793` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1489-L1490) · [Before (L9789-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9789-L9793)

```diff
-       _forEachExtensions(ss) {
-         for (const ds of Ax._ExtensionNames) {
-           const xs = this._extensions[ds];
-           xs.enabled && ss(xs)
-         }
+       set(FF, cF, IF, KF) {
+         return this.gIF(FF, cF, IF, KF)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9795-L9799` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1492-L1493) · [Before (L9795-L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9795-L9799)

```diff
-       _extensionsOnExporting() {
-         this._forEachExtensions((ss => {
-           var ds, xs, fs;
-           ss.wasUsed && ((ds = this._glTF).extensionsUsed || (ds.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ss.name) && this._glTF.extensionsUsed.push(ss.name), ss.required && ((xs = this._glTF).extensionsRequired || (xs.extensionsRequired = []), -1 === this._ … [truncated]
-         }))
+       RIF(FF) {
+         return this.gIF(FF, FF, FF, FF)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9801-L9805` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1495-L1496) · [Before (L9801-L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9801-L9805)

```diff
-       _loadExtensions() {
-         for (const ss of Ax._ExtensionNames) {
-           const ds = Ax._ExtensionFactories[ss](this);
-           this._extensions[ss] = ds
-         }
+       add(FF) {
+         return new YF(this._x + FF._x, this._y + FF._y, this._z + FF._z, this._w + FF._w)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9807-L9833` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1498-L1499) · [Before (L9807-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9807-L9833)

```diff
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vs.c.LastCreatedScene,
-           ds = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._glTF = {
-             asset: {
-               generator: `Babylon.js v${Ls.b.Version}`,
-               version: "2.0"
-             }
-           }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, … [truncated]
-         this._babylonScene = ss, this._options = {
-           shouldExportNode: () => !0,
-           shouldExportAnimation: () => !0,
-           metadataSelector: ss => ss?.Z2?.extras,
-           animationSampleRate: 1 / 60,
-           exportWithoutWaitingForScene: !1,
-           exportUnusedUVs: !1,
- ... (11 more removed lines; see GitHub link above)
+       addInPlace(FF) {
+         return this._x += FF._x, this._y += FF._y, this._z += FF._z, this._w += FF._w, this._isDirty = !0, this
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9835-L9851` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1501-L1502) · [Before (L9835-L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9835-L9851)

```diff
-       get options() {
-         return this._options
-       }
-       static RegisterExtension(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
-         Ax.UnregisterExtension(ss) && Bs.Tools.Warn(`Extension with the name ${ss} already exists`), Ax._ExtensionFactories[ss] = ds;
-         const fs = xs ?? 0;
-         Ax._ExtensionOrders[ss] = fs;
-         let Gs = Ax._ExtensionNames.length;
-         for (let Bs = 0; Bs < Ax._ExtensionNames.length; Bs++) {
-           const ss = Ax._ExtensionNames[Bs];
-           if (fs < Ax._ExtensionOrders[ss]) {
-             Gs = Bs;
-             break
-           }
-         }
- ... (1 more removed lines; see GitHub link above)
+       addToRef(FF, cF) {
+         return cF._x = this._x + FF._x, cF._y = this._y + FF._y, cF._z = this._z + FF._z, cF._w = this._w + FF._w, cF._isDirty = !0, cF
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9853-L9857` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1504-L1505) · [Before (L9853-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9853-L9857)

```diff
-       static UnregisterExtension(ss) {
-         if (!Ax._ExtensionFactories[ss]) return !1;
-         delete Ax._ExtensionFactories[ss], delete Ax._ExtensionOrders[ss];
-         const ds = Ax._ExtensionNames.indexOf(ss);
-         return -1 !== ds && Ax._ExtensionNames.splice(ds, 1), !0
+       addInPlaceFromFloats(FF, cF, IF, KF) {
+         return this._x += FF, this._y += cF, this._z += IF, this._w += KF, this._isDirty = !0, this
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9859-L9877` → after: `L1507-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1507-L1508) · [Before (L9859-L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9859-L9877)

```diff
-       _generateJSON(ss, ds, xs) {
-         const fs = {
-           byteLength: ss
-         };
-         return fs.byteLength && (this._glTF.buffers = [fs]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, … [truncated]
-       }
-       async generateGLTFAsync(ss) {
-         const ds = await this._generateBinaryAsync();
-         this._extensionsOnExporting();
-         const xs = this._generateJSON(ds.byteLength, ss, !0),
-           fs = new Blob([ds], {
-             type: "application/octet-stream"
-           }),
-           Bs = ss + ".gltf",
-           Gs = ss + ".bin",
-           Ys = new Es;
- ... (3 more removed lines; see GitHub link above)
+       subtractToRef(FF, cF) {
+         return cF._x = this._x - FF._x, cF._y = this._y - FF._y, cF._z = this._z - FF._z, cF._w = this._w - FF._w, cF._isDirty = !0, cF
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9879-L9957` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1510-L1511) · [Before (L9879-L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9879-L9957)

```diff
-       async _generateBinaryAsync() {
-         return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
-       }
-       _getPadding(ss) {
-         const ds = ss % 4;
-         return 0 === ds ? ds : 4 - ds
-       }
-       async generateGLBAsync(ss) {
-         this._shouldUseGlb = !0;
-         const ds = await this._generateBinaryAsync();
-         this._extensionsOnExporting();
-         const xs = this._generateJSON(ds.byteLength),
-           fs = ss + ".glb";
-         let Bs, Gs = xs.length;
-         if ("undefined" !== typeof TextEncoder) {
-           Bs = (new TextEncoder).encode(xs), Gs = Bs.length
- ... (63 more removed lines; see GitHub link above)
+       subtractFromFloats(FF, cF, IF, KF) {
+         return this.subtractFromFloatsToRef(FF, cF, IF, KF, new YF)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9959-L9967` → after: `L1513-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1513-L1514) · [Before (L9959-L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9959-L9967)

```diff
-       _exportAndAssignCameras() {
-         const ss = Array.from(this._camerasMap.values());
-         for (const ds of ss) {
-           const ss = this._nodesCameraMap.get(ds);
-           if (void 0 !== ss) {
-             this._cameras.push(ds);
-             for (const ds of ss) ds.camera = this._cameras.length - 1
-           }
-         }
+       subtractFromFloatsToRef(FF, cF, IF, KF, sF) {
+         return sF._x = this._x - FF, sF._y = this._y - cF, sF._z = this._z - IF, sF._w = this._w - KF, sF._isDirty = !0, sF
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9969-L9976` → after: `L1516-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1516-L1517) · [Before (L9969-L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9969-L9976)

```diff
-       _listAvailableSkeletons() {
-         for (const ss of this._babylonScene.skeletons) {
-           if (ss.bones.length <= 0) continue;
-           const ds = {
-             joints: []
-           };
-           this._skinMap.set(ss, ds)
-         }
+       subtract(FF) {
+         return new YF(this._x - FF._x, this._y - FF._y, this._z - FF._z, this._w - FF._w)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9978-L10014` → after: `L1519-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1519-L1520) · [Before (L9978-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L9978-L10014)

```diff
-       _exportAndAssignSkeletons(ss) {
-         for (const xs of this._babylonScene.skeletons) {
-           if (xs.bones.length <= 0) continue;
-           const Gs = this._skinMap.get(xs);
-           if (void 0 == Gs) continue;
-           const Ys = {};
-           let Xs = -1;
-           for (let ss = 0; ss < xs.bones.length; ++ss) {
-             const ds = xs.bones[ss],
-               fs = ds.getIndex() ?? ss; - 1 !== fs && (Ys[fs] = ds, fs > Xs && (Xs = fs))
-           }
-           const rs = [];
-           for (let xs = 0; xs <= Xs; ++xs) {
-             const Xs = Ys[xs],
-               Es = Xs.getTransformNode(),
-               qs = Es ? this._nodeMap.get(Es) : void 0;
- ... (21 more removed lines; see GitHub link above)
+       VoF(FF) {
+         return this._x -= FF._x, this._y -= FF._y, this._z -= FF._z, this._w -= FF._w, this._isDirty = !0, this
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10016-L10100` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1522-L1523) · [Before (L10016-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10016-L10100)

```diff
-       async _exportSceneAsync() {
-         const ss = {
-           nodes: []
-         };
-         if (this._babylonScene.metadata) {
-           const ds = this._options.metadataSelector(this._babylonScene.metadata);
-           ds && (ss.extras = ds)
-         }
-         const ds = new Array,
-           xs = new Array,
-           fs = new Array,
-           Bs = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
-         let Gs;
-         if (Bs && !this._options.includeCoordinateSystemConversionNodes)
-           for (const Es of this._babylonScene.animationGroups)
-             for (const ss of Es.targetedAnimations) {
- ... (69 more removed lines; see GitHub link above)
+       scale(FF) {
+         return new YF(this._x * FF, this._y * FF, this._z * FF, this._w * FF)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10102-L10105` → after: `L1525-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1525-L1526) · [Before (L10102-L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10102-L10105)

```diff
-       _setNodeExtension(ss, ds, xs) {
-         const fs = this._nodes[ss];
-         if (!fs) throw new Error(`Cannot write ${ds}: glTF node ${ss} does not exist.`);
-         fs.extensions || (fs.extensions = {}), fs.extensions[ds] = xs
+       scaleToRef(FF, cF) {
+         return cF._x = this._x * FF, cF._y = this._y * FF, cF._z = this._z * FF, cF._w = this._w * FF, cF._isDirty = !0, cF
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10107-L10109` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1528-L1529) · [Before (L10107-L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10107-L10109)

```diff
-       _shouldExportNode(ss) {
-         let ds = this._shouldExportNodeMap.get(ss);
-         return void 0 === ds && (ds = this._options.shouldExportNode(ss), this._shouldExportNodeMap.set(ss, ds)), ds
+       scaleInPlace(FF) {
+         return this._x *= FF, this._y *= FF, this._z *= FF, this._w *= FF, this._isDirty = !0, this
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10111-L10115` → after: `L1531-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1531-L1532) · [Before (L10111-L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10111-L10115)

```diff
-       async _exportNodesAsync(ss, ds) {
-         const xs = new Array;
-         this._exportBuffers(ss, ds);
-         for (const fs of ss) await this._exportNodeAsync(fs, xs, ds);
-         return xs
+       scaleAndAddToRef(FF, cF) {
+         return cF._x += this._x * FF, cF._y += this._y * FF, cF._z += this._z * FF, cF._w += this._w * FF, cF._isDirty = !0, cF
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10117-L10253` → after: `L1534-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1534-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1534-L1536) · [Before (L10117-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10117-L10253)

```diff
-       _collectBuffers(ss, ds, xs, fs, Bs) {
-         if (this._shouldExportNode(ss) && ss instanceof Ks.c && ss.geometry) {
-           const Gs = ss.geometry.getVertexBuffers();
-           if (Gs)
-             for (const fs in Gs) {
-               if (!kd(fs)) continue;
-               const Ys = Gs[fs];
-               Bs.setHasVertexColorAlpha(Ys, ss.hasVertexAlpha);
-               const Xs = Ys._buffer,
-                 rs = ds.get(Xs) || [];
-               ds.set(Xs, rs), -1 === rs.indexOf(Ys) && rs.push(Ys);
-               const Es = xs.get(Ys) || [];
-               xs.set(Ys, Es), -1 === Es.indexOf(ss) && Es.push(ss)
-             }
-           const Ys = ss.morphTargetManager;
-           if (Ys)
- ... (121 more removed lines; see GitHub link above)
+       multiply(FF) {
+         const cF = new YF(0, 0, 0, 1);
+         return this.multiplyToRef(FF, cF), cF
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10255-L10361` → after: `L1538-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1538-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1538-L1543) · [Before (L10255-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10255-L10361)

```diff
-       async _exportNodeAsync(ss, ds, xs) {
-         let fs = this._nodeMap.get(ss);
-         if (void 0 !== fs) return void(ds.includes(fs) || ds.push(fs));
-         const Bs = await this._createNodeAsync(ss, xs);
-         if (Bs) {
-           fs = this._nodes.length, this._nodes.push(Bs), this._nodeMap.set(ss, fs), xs.pushExportedNode(ss), ds.push(fs);
-           const Gs = {
-               name: "runtime animations",
-               channels: [],
-               samplers: []
-             },
-             Ys = [];
-           this._babylonScene.animationGroups.length || (wx._CreateMorphTargetAnimationFromMorphTargetAnimations(ss, Gs, Ys, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, xs.convertToRightHanded, this._options.shoul … [truncated]
-             ss.channels.length && ss.samplers.length && this._animations.push(ss)
-           }))
-         }
- ... (91 more removed lines; see GitHub link above)
+       multiplyToRef(FF, cF) {
+         const IF = this._x * FF._w + this._y * FF._z - this._z * FF._y + this._w * FF._x,
+           KF = -this._x * FF._z + this._y * FF._w + this._z * FF._x + this._w * FF._y,
+           sF = this._x * FF._y - this._y * FF._x + this._z * FF._w + this._w * FF._z,
+           AF = -this._x * FF._x - this._y * FF._y - this._z * FF._z + this._w * FF._w;
+         return cF.gIF(IF, KF, sF, AF), cF
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10363-L10458` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1545-L1546) · [Before (L10363-L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10363-L10458)

```diff
-       _exportVertexBuffer(ss, ds, xs, fs, Bs, Gs) {
-         const Ys = ss.getKind();
-         if (!kd(Ys)) return;
-         if (Ys.startsWith("uv") && !this._options.exportUnusedUVs && (!ds || !this._materialNeedsUVsSet.has(ds))) return;
-         let Xs = Bs.getVertexAccessor(ss, xs, fs);
-         if (void 0 === Xs) {
-           const ds = Bs.convertedToRightHandedBuffers.get(ss._buffer) || ss._buffer.getData(),
-             Gs = Ys === qs.f.PositionKind ? function(ss, ds, xs, fs) {
-               const {
-                 byteOffset: Bs,
-                 byteStride: Gs,
-                 type: Ys,
-                 normalized: Xs
-               } = ds, rs = ds.getSize(), Es = new Array(rs).fill(1 / 0), qs = new Array(rs).fill(-1 / 0);
-               return (0, Td.l)(ss, Bs + xs * Gs, Gs, rs, Ys, fs * rs, Xs, (ss => {
-                 for (let ds = 0; ds < rs; ds++) Es[ds] = Math.min(Es[ds], ss[ds]), qs[ds] = Math.max(qs[ds], ss[ds])
- ... (80 more removed lines; see GitHub link above)
+       multiplyInPlace(FF) {
+         return this.multiplyToRef(FF, this)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10460-L10513` → after: `L1548-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1548-L1549) · [Before (L10460-L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10460-L10513)

```diff
-       async _exportMeshAsync(ss, ds) {
-         let xs = ds.getMesh(ss);
-         if (void 0 !== xs) return xs;
-         const fs = {
-           primitives: []
-         };
-         xs = this._meshes.length, this._meshes.push(fs), ds.setMesh(ss, xs);
-         const Bs = ss.isUnIndexed ? null : ss.HGs(),
-           Ys = ss.geometry?.getVertexBuffers(),
-           Xs = ds.getMorphTargetsFromMesh(ss),
-           rs = ss instanceof Vx.b,
-           Es = ss instanceof Zx,
-           qs = ss.KU;
-         if (Ys && qs && qs.length > 0)
-           for (const Ns of qs) {
-             const xs = {
- ... (38 more removed lines; see GitHub link above)
+       multiplyByFloats(FF, cF, IF, KF) {
+         return this._x *= FF, this._y *= cF, this._z *= IF, this._w *= KF, this._isDirty = !0, this
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10515-L10528` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1551-L1552) · [Before (L10515-L10528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10515-L10528)

```diff
-     }
-     Ax._ExtensionNames = new Array, Ax._ExtensionFactories = {}, Ax._ExtensionOrders = {};
-     class zx {
-       static async GLTFAsync(ss, ds, xs) {
-         xs && xs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
-         const fs = new Ax(ss, xs),
-           Bs = await fs.generateGLTFAsync(ds.replace(/\.[^/.]+$/, ""));
-         return fs.dispose(), Bs
-       }
-       static async GLBAsync(ss, ds, xs) {
-         xs && xs.exportWithoutWaitingForScene || await ss.whenReadyAsync();
-         const fs = new Ax(ss, xs),
-           Bs = await fs.generateGLBAsync(ds.replace(/\.[^/.]+$/, ""));
-         return fs.dispose(), Bs
+       divide(FF) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10530-L10578` → after: `L1554-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1554-L1555) · [Before (L10530-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10530-L10578)

```diff
-     }
-     const ax = "EXT_mesh_gpu_instancing";
- 
-     function lx(ss, ds) {
-       const xs = new Float32Array(3 * ds);
-       for (let fs = 0; fs < ds; fs++) xs[3 * fs + 0] = ss[4 * fs + 0], xs[3 * fs + 1] = ss[4 * fs + 1], xs[3 * fs + 2] = ss[4 * fs + 2];
-       return xs
-     }
-     class ox {
-       constructor(ss) {
-         this.name = ax, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (33 more removed lines; see GitHub link above)
+       divideToRef(FF, cF) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10580-L10583` → after: `L1557-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1557-L1558) · [Before (L10580-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10580-L10583)

```diff
-       _buildAccessor(ss, ds, xs, fs) {
-         const Bs = fs.createBufferView(ss),
-           Gs = fs.createAccessor(Bs, ds, 5126, xs);
-         return this._exporter._accessors.push(Gs), this._exporter._accessors.length - 1
+       divideInPlace(FF) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10585-L10636` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1560-L1561) · [Before (L10585-L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10585-L10636)

```diff
-     }
-     let mx = !1;
- 
-     function Ix() {
-       mx || (mx = !0, Ax.RegisterExtension(ax, (ss => new ox(ss))))
-     }
-     xs(44231);
-     Ix();
-     var Qx = xs(56744);
- 
-     function kx(ss, ds, xs, fs) {
-       const Bs = ss;
-       let Gs = null,
-         Ys = null,
-         Xs = null,
-         rs = null;
- ... (36 more removed lines; see GitHub link above)
+       minimizeInPlace() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10638-L10669` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1563-L1564) · [Before (L10638-L10669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10638-L10669)

```diff
-     }
- 
-     function Px() {
-       let ss;
-       onmessage = ds => {
-         const xs = ds.data;
-         switch (xs.id) {
-           case "init": {
-             xs.url && importScripts(xs.url);
-             const ds = xs.wasmBinary ? {
-               wasmBinary: xs.wasmBinary
-             } : {};
-             ss = DracoEncoderModule(ds), postMessage({
-               id: "initDone"
-             });
-             break
- ... (16 more removed lines; see GitHub link above)
+       minimizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10671-L10718` → after: `L1566-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1566-L1567) · [Before (L10671-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10671-L10718)

```diff
-     }
-     class nx {
-       constructor(ss) {
-         if (ss.workerPool) return void(this._workerPoolPromise = Promise.resolve(ss.workerPool));
-         const ds = ss.wasmBinary,
-           xs = ss.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
-           fs = xs && "function" === typeof Worker && "function" === typeof URL,
-           Bs = fs || !ss.jsModule,
-           Gs = ss.wasmUrl && ss.wasmBinaryUrl && "object" === typeof WebAssembly ? {
-             url: Bs ? Sj.f.GetBabylonScriptURL(ss.wasmUrl, !0) : "",
-             wasmBinaryPromise: ds ? Promise.resolve(ds) : Sj.f.LoadFileAsync(Sj.f.GetBabylonScriptURL(ss.wasmBinaryUrl, !0))
-           } : {
-             url: Bs ? Sj.f.GetBabylonScriptURL(ss.fallbackUrl) : "",
-             wasmBinaryPromise: Promise.resolve(void 0)
-           };
-         fs ? this._workerPoolPromise = Gs.wasmBinaryPromise.then((ss => {
- ... (32 more removed lines; see GitHub link above)
+       maximizeInPlace() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10720-L10721` → after: `L1569-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1569-L1570) · [Before (L10720-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10720-L10721)

```diff
-       async whenReadyAsync() {
-         this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
+       maximizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10723-L10726` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1572-L1573) · [Before (L10723-L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10723-L10726)

```diff
-       dispose() {
-         this._workerPoolPromise && this._workerPoolPromise.then((ss => {
-           ss.dispose()
-         })), delete this._workerPoolPromise, delete this._modulePromise
+       nY() {
+         return this.negateToRef(new YF)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10728-L10778` → after: `L1575-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1575-L1576) · [Before (L10728-L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10728-L10778)

```diff
-     }
- 
-     function Mx() {
-       const ss = ss => !!ss && "object" === typeof ss;
-       for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
-       return xs.reduce(((ds, xs) => {
-         const fs = Object.keys(xs);
-         for (const Bs of fs) {
-           const fs = ds[Bs],
-             Gs = xs[Bs];
-           Array.isArray(fs) && Array.isArray(Gs) ? ds[Bs] = fs.concat(Gs) : ss(fs) && ss(Gs) ? ds[Bs] = Mx(fs, Gs) : ds[Bs] = Gs
-         }
-         return ds
-       }), {})
-     }
- 
- ... (35 more removed lines; see GitHub link above)
+       negateInPlace() {
+         return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10780-L10781` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1578-L1579) · [Before (L10780-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10780-L10781)

```diff
-       _getWorkerContent() {
-         return `${kx}(${Px})()`
+       negateToRef(FF) {
+         return FF._x = -this._x, FF._y = -this._y, FF._z = -this._z, FF._w = -this._w, FF._isDirty = !0, FF
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10783-L10841` → after: `L1581-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1581-L1582) · [Before (L10783-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10783-L10841)

```diff
-       constructor() {
-         super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dx.DefaultConfiguration)
-       }
-       async _encodeAsync(ss, ds, xs) {
-         const fs = xs ? Mx(hx, xs) : hx;
-         if (this._workerPoolPromise) {
-           const xs = await this._workerPoolPromise;
-           return await new Promise(((Bs, Gs) => {
-             xs.push(((xs, Ys) => {
-               const Xs = ss => {
-                   xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs), Gs(ss), Ys()
-                 },
-                 rs = ss => {
-                   "encodeMeshSuccess" === ss.data.id ? (xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs), Bs(ss.data.encodedMeshData), Ys()) : "encodeMeshError" === ss.data.id && (xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs) … [truncated]
-                 };
-               xs.addEventListener("error", Xs), xs.addEventListener("message", rs);
- ... (43 more removed lines; see GitHub link above)
+       goF(FF, cF, IF, KF) {
+         return this._x === FF && this._y === cF && this._z === IF && this._w === KF
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10843-L10852` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1584-L1585) · [Before (L10843-L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10843-L10852)

```diff
-     }
-     Dx.DefaultConfiguration = {
-       wasmUrl: `${Sj.f._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
-       wasmBinaryUrl: `${Sj.f._DefaultCdnUrl}/draco_encoder.wasm`,
-       fallbackUrl: `${Sj.f._DefaultCdnUrl}/draco_encoder.js`
-     }, Dx._Default = null;
-     const sf = "KHR_draco_mesh_compression";
-     class jf {
-       get wasUsed() {
-         return this._wasUsed
+       floorToRef(FF) {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10854-L10904` → after: `L1587-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1587-L1588) · [Before (L10854-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10854-L10904)

```diff
-       constructor(ss) {
-         this.name = sf, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ss.options.meshCompressionMethod && Dx.DefaultAvailable
-       }
-       dispose() {}
-       postExportMeshPrimitive(ss, ds, xs) {
-         if (!this.enabled) return;
-         if (4 !== ss.mode && 5 !== ss.mode) return void cs.d.Warn("Cannot compress primitive with mode " + ss.mode + ".");
-         const fs = [],
-           Bs = [];
-         let Gs = null;
-         if (void 0 !== ss.indices) {
-           const Ys = xs[ss.indices],
-             Xs = ds.getBufferView(Ys);
-           Gs = ds.getData(Xs).slice(), fs.push(Xs), Bs.push(Ys)
-         }
-         const Ys = [];
- ... (35 more removed lines; see GitHub link above)
+       floor() {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10906-L10928` → after: `L1590-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1590-L1591) · [Before (L10906-L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10906-L10928)

```diff
-     }
-     let df = !1;
- 
-     function xf() {
-       df || (df = !0, Ax.RegisterExtension(sf, (ss => new jf(ss))))
-     }
-     xf();
-     var ff = xs(56472);
-     const Jf = "KHR_lights_punctual",
-       Bf = {
-         name: "",
-         color: [1, 1, 1],
-         intensity: 1,
-         range: Number.MAX_VALUE
-       },
-       Gf = {
- ... (7 more removed lines; see GitHub link above)
+       fractToRef(FF) {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10930-L10931` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1593-L1594) · [Before (L10930-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10930-L10931)

```diff
-       dispose() {
-         this._lights = null
+       fract() {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10933-L10934` → after: `L1596-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1596-L1597) · [Before (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10933-L10934)

```diff
-       get wasUsed() {
-         return !!this._lights
+       conjugateToRef(FF) {
+         return FF.gIF(-this._x, -this._y, -this._z, this._w), FF
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10936-L10937` → after: `L1599-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1599-L1600) · [Before (L10936-L10937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10936-L10937)

```diff
-       onExporting() {
-         this._exporter._glTF.extensions[Jf] = this._lights
+       conjugateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10939-L10983` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1602-L1603) · [Before (L10939-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10939-L10983)

```diff
-       async postExportNodeAsync(ss, ds, xs, fs, Bs) {
-         return await new Promise((Gs => {
-           if (!(xs instanceof Kx.e)) return void Gs(ds);
-           const Ys = xs.getTypeID() == Kx.e.LIGHTTYPEID_POINTLIGHT ? "point" : xs.getTypeID() == Kx.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : xs.getTypeID() == Kx.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
-           if (!Ys || !(xs instanceof ff.b)) return cs.d.Warn(`${ss}: Light ${xs.name} is not supported in ${Jf}`), void Gs(ds);
-           if (xs.falloffType !== Kx.e.FALLOFF_GLTF && cs.d.Warn(`${ss}: Light falloff for ${xs.name} does not match the ${Jf} specification!`), !xs.position.uEs(0, 0, 0)) {
-             const ss = as.k.kK[0].Xk(xs.position);
-             Bs && nd(ss), ds.translation = ss.cGs()
-           }
-           if ("point" !== Ys) {
-             const ss = xs.direction.normalizeToRef(as.k.kK[0]);
-             Bs && nd(ss);
-             const fs = as.f.FromUnitVectorsToRef(Yf, ss, as.k.Quaternion[0]);
-             as.f.IsIdentity(fs) || (ds.rotation = fs.cGs())
-           }
-           const Xs = {
- ... (29 more removed lines; see GitHub link above)
+       conjugate() {
+         return new YF(-this._x, -this._y, -this._z, this._w)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10985-L11018` → after: `L1605-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1605-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1605-L1608) · [Before (L10985-L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L10985-L11018)

```diff
-     }
-     let rf = !1;
- 
-     function Ef() {
-       rf || (rf = !0, Ax.RegisterExtension(Jf, (ss => new Xf(ss))))
-     }
-     Ef();
-     const qf = "KHR_interactivity";
-     class Nf {
-       constructor(ss) {
-         this._exporter = ss, this.name = qf, this.enabled = !!ss.options.khrInteractivity, this.required = ss.options.khrInteractivity?.required ?? !1
-       }
-       dispose() {
-         this._exporter = null
-       }
-       get wasUsed() {
- ... (18 more removed lines; see GitHub link above)
+       invert() {
+         const FF = this.conjugate(),
+           cF = this.lengthSquared();
+         return 0 == cF || 1 == cF || FF.scaleInPlace(1 / cF), FF
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11020-L11090` → after: `L1610-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1610-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1610-L1613) · [Before (L11020-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11020-L11090)

```diff
-     }
-     let Kf = !1;
- 
-     function wf() {
-       Kf || (Kf = !0, Ax.RegisterExtension(qf, (ss => new Nf(ss)), 200))
-     }
-     wf();
-     const Lf = "EXT_lights_area",
-       Vf = {
-         name: "",
-         color: [1, 1, 1],
-         intensity: 1,
-         size: 1
-       },
-       Ff = {
-         aspect: 1
- ... (55 more removed lines; see GitHub link above)
+       invertInPlace() {
+         this.conjugateInPlace();
+         const FF = this.lengthSquared();
+         return 0 == FF || 1 == FF || this.scaleInPlace(1 / FF), this
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11092-L11183` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1615-L1616) · [Before (L11092-L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11092-L11183)

```diff
-     }
-     let uf = !1;
- 
-     function gf() {
-       uf || (uf = !0, Ax.RegisterExtension(Lf, (ss => new pf(ss))))
-     }
-     gf();
-     const ef = "KHR_materials_anisotropy";
-     class Rf {
-       constructor(ss) {
-         this.name = ef, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ss
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (76 more removed lines; see GitHub link above)
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11185-L11200` → after: `L1618-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1618-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1618-L1633) · [Before (L11185-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11185-L11200)

```diff
-     }
-     let Sf = !1;
- 
-     function bf() {
-       Sf || (Sf = !0, Ax.RegisterExtension(ef, (ss => new Rf(ss))))
-     }
-     bf();
-     const Wf = "KHR_materials_clearcoat";
- 
-     function Hf(ss, ds) {
-       const xs = new vs.i(ds.name, ds.x_());
-       return xs._texture = ss, xs.coordinatesIndex = ds.coordinatesIndex, ds instanceof vs.i && (xs.uOffset = ds.uOffset, xs.vOffset = ds.vOffset, xs.uScale = ds.uScale, xs.vScale = ds.vScale, xs.wAng = ds.wAng), xs.wrapU = ds.wrapU, xs.wrapV = ds.wrapV, xs
-     }
-     class vf {
-       constructor(ss) {
-         this.name = Wf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
+       length() {
+         return Math.sqrt(this.lengthSquared())
+       }
+       normalize() {
+         return this.normalizeFromLength(this.length())
+       }
+       normalizeFromLength(FF) {
+         return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
+       }
+       normalizeToNew() {
+         const FF = new YF(0, 0, 0, 1);
+         return this.normalizeToRef(FF), FF
+       }
+       normalizeToRef(FF) {
+         const cF = this.length();
+         return 0 === cF || 1 === cF ? FF.gIF(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / cF, FF)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11202-L11208` → after: `L1635-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1635-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1635-L1653) · [Before (L11202-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11202-L11208)

```diff
-       dispose() {
-         for (const ss of Object.keys(this._mergedTexturesMap)) {
-           this._mergedTexturesMap[ss].dispose()
-         }
-         this._mergedTexturesMap = {};
-         for (const ss of Object.keys(this._cachedInternalTexturesMap)) {
-           this._cachedInternalTexturesMap[ss].dispose()
+       toEulerAngles() {
+         const FF = kF.Zero();
+         return this.toEulerAnglesToRef(FF), FF
+       }
+       toEulerAnglesToRef(FF) {
+         const cF = this._z,
+           IF = this._x,
+           KF = this._y,
+           sF = this._w,
+           AF = KF * cF - IF * sF,
+           uF = .4999999;
+         if (AF < -uF) FF._y = 2 * Math.atan2(KF, sF), FF._x = Math.PI / 2, FF._z = 0, FF._isDirty = !0;
+         else if (AF > uF) FF._y = 2 * Math.atan2(KF, sF), FF._x = -Math.PI / 2, FF._z = 0, FF._isDirty = !0;
+         else {
+           const uF = sF * sF,
+             iF = cF * cF,
+ ... (3 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11210-L11239` → after: `L1655-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1655-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1655-L1684) · [Before (L11210-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11210-L11239)

```diff
-         this._cachedInternalTexturesMap = {}
-       }
-       get wasUsed() {
-         return this._wasUsed
-       }
-       async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
-         const fs = [];
-         if (xs instanceof ej) {
-           if (xs.clearCoat.isEnabled) return xs.clearCoat.texture && fs.push(xs.clearCoat.texture), !xs.clearCoat.useRoughnessFromMainTexture && xs.clearCoat.textureRoughness && fs.push(xs.clearCoat.textureRoughness), xs.clearCoat.bumpTexture && fs.push(xs.clearCoat.bumpTexture), … [truncated]
-         } else if (xs instanceof sd && xs.coatWeight > 0) {
-           let ss = !1;
-           if (xs.coatWeightTexture ? xs.coatRoughnessTexture ? xs._useCoatRoughnessFromGreenChannel && xs.coatWeightTexture.getInternalTexture() === xs.coatRoughnessTexture.getInternalTexture() ? (fs.push(xs.coatWeightTexture), fs.push(xs.coatRoughnessTexture)) : ss = !0 : fs.pus … [truncated]
-             const ss = function(ss) {
-               const ds = ss.coatWeightTexture,
-                 xs = ds && ds.getInternalTexture() ? ds.getInternalTexture().uniqueId : "NoCoat",
-                 fs = ss.coatRoughnessTexture;
- ... (14 more removed lines; see GitHub link above)
+         return FF
+       }
+       toAlphaBetaGammaToRef(FF) {
+         const cF = this._z,
+           IF = this._x,
+           KF = this._y,
+           sF = this._w,
+           AF = Math.sqrt(IF * IF + KF * KF),
+           uF = Math.sqrt(cF * cF + sF * sF),
+           iF = 2 * Math.atan2(AF, uF),
+           bF = 2 * Math.atan2(cF, sF),
+           oF = 2 * Math.atan2(KF, IF),
+           rF = (bF + oF) / 2,
+           GF = (bF - oF) / 2;
+         return FF.set(GF, iF, rF), FF
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11277-L11298` → after: `L1687-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1687-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1687-L1691) · [Before (L11277-L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11277-L11298)

```diff
-     }
-     let Uf = !1;
- 
-     function Tf() {
-       Uf || (Uf = !0, Ax.RegisterExtension(Wf, (ss => new vf(ss))))
-     }
-     Tf();
-     const yf = "KHR_materials_coat";
- 
-     function Zf(ss) {
-       const ds = ss.coatRoughnessAnisotropyTexture,
-         xs = ss.geometryCoatTangentTexture;
-       return `${ds&&ds.getInternalTexture()?ds.getInternalTexture().uniqueId:"NoStrength"}_${xs&&xs.getInternalTexture()?xs.getInternalTexture().uniqueId:"NoTangent"}`
-     }
- 
-     function Cf(ss, ds) {
- ... (6 more removed lines; see GitHub link above)
+       toAxisAngleToRef(FF) {
+         let cF;
+         const IF = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
+           KF = this._w;
+         return IF > 0 ? (cF = 2 * Math.atan2(IF, KF), FF.set(this._x / IF, this._y / IF, this._z / IF)) : (cF = 0, FF.set(1, 0, 0)), cF
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11300-L11430` → after: `L1693-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1693-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1693-L1695) · [Before (L11300-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11300-L11430)

```diff
-       dispose() {
-         for (const ss of Object.keys(this._mergedTexturesMap)) {
-           this._mergedTexturesMap[ss].dispose()
-         }
-         this._mergedTexturesMap = {};
-         for (const ss of Object.keys(this._cachedInternalTexturesMap)) {
-           this._cachedInternalTexturesMap[ss].dispose()
-         }
-         this._cachedInternalTexturesMap = {}
-       }
-       get wasUsed() {
-         return this._wasUsed
-       }
-       async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
-         const fs = [];
-         if (xs instanceof ej) {
- ... (115 more removed lines; see GitHub link above)
+       static FromRotationMatrix(FF) {
+         const cF = new YF;
+         return YF.FromRotationMatrixToRef(FF, cF), cF
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L11432-L12927` → after: `L1697-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1697-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1697-L1710) · [Before (L11432-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L11432-L12927)

```diff
-     }
-     let zf = !1;
- 
-     function af() {
-       zf || (zf = !0, Ax.RegisterExtension(yf, (ss => new Af(ss))))
-     }
-     af();
-     let lf = (() => {
-       var ss, ds, xs, fs, Bs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, cs, Hs, vs, Us, Ts, ys, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, ns, Ms, ts, hs, Ds, sj, jj, dj, xj, fj, Jj, Bj, Gj, Yj, Xj, rj, Ej, qj, Nj, Kj, wj, Lj, Vj, Fj, ij, Oj, pj;
-       let uj, gj, Sj, bj, Wj, cj, Hj, vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj, lj, oj, mj, Ij, Qj, kj, Pj, nj, Mj, tj, hj, Dj, sd, jd, dd, xd, fd, Jd, Bd, Gd, Yd, Xd, rd, Ed, qd, Nd, Kd, wd, Ld, Vd, Fd, Od, pd, ud, gd, ed, Rd, Sd, bd, Wd, cd, Hd, vd, Ud, Td, yd, Zd, Cd, Ad, zd, ld, od … [truncated]
-         Id = [],
-         Qd = [],
-         kd = [],
-         Pd = [],
-         nd = [],
-         Md = [],
- ... (1480 more removed lines; see GitHub link above)
+       static FromRotationMatrixToRef(FF, cF) {
+         const IF = FF.m,
+           KF = IF[0],
+           sF = IF[4],
+           AF = IF[8],
+           uF = IF[1],
+           iF = IF[5],
+           bF = IF[9],
+           oF = IF[2],
+           rF = IF[6],
+           GF = IF[10],
+           kF = KF + iF + GF;
+         let QF;
+         return kF > 0 ? (QF = .5 / Math.sqrt(kF + 1), cF._w = .25 / QF, cF._x = (rF - bF) * QF, cF._y = (AF - oF) * QF, cF._z = (uF - sF) * QF, cF._isDirty = !0) : KF > iF && KF > GF ? (QF = 2 * Math.sqrt(1 + KF - iF - GF), cF._w = (rF - bF) / QF, cF._x = .25 * QF, cF._y = (sF +  … [truncated]
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L12929-L12931` → after: `L1712-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1712-L1713) · [Before (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L12929-L12931)

```diff
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
+       static Dot(FF, cF) {
+         return FF._x * cF._x + FF._y * cF._y + FF._z * cF._z + FF._w * cF._w
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L12933-L12939` → after: `L1715-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1715-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1715-L1718) · [Before (L12933-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L12933-L12939)

```diff
-       async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
-         const fs = [];
-         if (xs instanceof lf && this._isExtensionEnabled(xs)) {
-           const ds = mf(ss, xs);
-           return ds && fs.push(ds), xs.subSurface.translucencyColorTexture && fs.push(xs.subSurface.translucencyColorTexture), fs
-         }
-         return fs
+       static AreClose(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
+         const KF = YF.Dot(FF, cF);
+         return 1 - KF * KF <= IF
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L12941-L12965` → after: `L1720-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1720-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1720-L1722) · [Before (L12941-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L12941-L12965)

```diff
-       _isExtensionEnabled(ss) {
-         if (ss.unlit) return !1;
-         const ds = ss.subSurface;
-         return !!ds.isTranslucencyEnabled && (!ss.unlit && !ds.useAlbedoToTintTranslucency && ds.useGltfStyleTextures && 1 === ds.volumeIndexOfRefraction && 0 === ds.minimumThickness && 0 === ds.maximumThickness)
-       }
-       postExportMaterialAsync(ss, ds, xs) {
-         return new Promise((fs => {
-           if (xs instanceof lf && this._isExtensionEnabled(xs)) {
-             this._wasUsed = !0;
-             const fs = xs.subSurface,
-               Bs = mf(ss, xs),
-               Gs = 0 == fs.translucencyIntensity ? void 0 : fs.translucencyIntensity,
-               Ys = this._exporter._materialExporter.getTextureInfo(Bs) ?? void 0,
-               Xs = !fs.translucencyColor || fs.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : fs.translucencyColor.cGs(),
-               rs = this._exporter._materialExporter.getTextureInfo(fs.translucencyColorTexture) ?? void 0,
-               Es = {
- ... (9 more removed lines; see GitHub link above)
+       static SmoothToRef(FF, cF, IF, KF, sF) {
+         let AF = 0 === KF ? 1 : IF / KF;
+         return AF = (0, iF.Clamp)(AF, 0, 1), YF.SlerpToRef(FF, cF, AF, sF), sF
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L12967-L12998` → after: `L1724-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1724-L1725) · [Before (L12967-L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L12967-L12998)

```diff
-     }
-     let Qf = !1;
- 
-     function kf() {
-       Qf || (Qf = !0, Ax.RegisterExtension(of, (ss => new If(ss))))
-     }
-     kf();
-     const Pf = "KHR_materials_dispersion";
-     class nf {
-       constructor() {
-         this.name = Pf, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (16 more removed lines; see GitHub link above)
+       static Zero() {
+         return new YF(0, 0, 0, 0)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13000-L13029` → after: `L1727-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1727-L1728) · [Before (L13000-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13000-L13029)

```diff
-     }
-     let Mf = !1;
- 
-     function tf() {
-       Mf || (Mf = !0, Ax.RegisterExtension(Pf, (() => new nf)))
-     }
-     tf();
-     const hf = "KHR_materials_emissive_strength";
-     class Df {
-       constructor() {
-         this.name = hf, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (14 more removed lines; see GitHub link above)
+       static Inverse(FF) {
+         return new YF(-FF._x, -FF._y, -FF._z, FF._w)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13031-L13066` → after: `L1730-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1730-L1731) · [Before (L13031-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13031-L13066)

```diff
-     }
-     let sJ = !1;
- 
-     function jJ() {
-       sJ || (sJ = !0, Ax.RegisterExtension(hf, (() => new Df)))
-     }
-     jJ();
-     const dJ = "KHR_materials_ior";
-     class xJ {
-       constructor() {
-         this.name = dJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (20 more removed lines; see GitHub link above)
+       static InverseToRef(FF, cF) {
+         return cF.set(-FF._x, -FF._y, -FF._z, FF._w), cF
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13068-L13123` → after: `L1733-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1733-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1733-L1734) · [Before (L13068-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13068-L13123)

```diff
-     }
-     let fJ = !1;
- 
-     function JJ() {
-       fJ || (fJ = !0, Ax.RegisterExtension(dJ, (() => new xJ)))
-     }
-     JJ();
-     const BJ = "KHR_materials_iridescence";
-     class GJ {
-       constructor(ss) {
-         this.name = BJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (40 more removed lines; see GitHub link above)
+       static Identity() {
+         return new YF(0, 0, 0, 1)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13125-L13156` → after: `L1736-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1736-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1736-L1807) · [Before (L13125-L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13125-L13156)

```diff
-     }
-     let YJ = !1;
- 
-     function XJ() {
-       YJ || (YJ = !0, Ax.RegisterExtension(BJ, (ss => new GJ(ss))))
-     }
-     XJ();
-     const rJ = "KHR_materials_sheen";
-     class EJ {
-       constructor(ss) {
-         this.name = rJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (16 more removed lines; see GitHub link above)
+       static IsIdentity(FF) {
+         return FF && 0 === FF._x && 0 === FF._y && 0 === FF._z && 1 === FF._w
+       }
+       static RotationAxis(FF, cF) {
+         return YF.RotationAxisToRef(FF, cF, new YF)
+       }
+       static RotationAxisToRef(FF, cF, IF) {
+         IF._w = Math.cos(cF / 2);
+         const KF = Math.sin(cF / 2) / FF.length();
+         return IF._x = FF._x * KF, IF._y = FF._y * KF, IF._z = FF._z * KF, IF._isDirty = !0, IF
+       }
+       static FromArray(FF, cF) {
+         return cF || (cF = 0), new YF(FF[cF], FF[cF + 1], FF[cF + 2], FF[cF + 3])
+       }
+       static FromArrayToRef(FF, cF, IF) {
+         return IF._x = FF[cF], IF._y = FF[cF + 1], IF._z = FF[cF + 2], IF._w = FF[cF + 3], IF._isDirty = !0, IF
+ ... (56 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13158-L13173` → after: `L1809-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1809-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1809-L1811) · [Before (L13158-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13158-L13173)

```diff
-     }
-     let qJ = !1;
- 
-     function NJ() {
-       qJ || (qJ = !0, Ax.RegisterExtension(rJ, (ss => new EJ(ss))))
-     }
-     NJ();
-     const KJ = "KHR_materials_fuzz";
- 
-     function wJ(ss, ds) {
-       const xs = new vs.i(ds.name, ds.x_());
-       return xs._texture = ss, xs.coordinatesIndex = ds.coordinatesIndex, ds instanceof vs.i && (xs.uOffset = ds.uOffset, xs.vOffset = ds.vOffset, xs.uScale = ds.uScale, xs.vScale = ds.vScale, xs.wAng = ds.wAng), xs.wrapU = ds.wrapU, xs.wrapV = ds.wrapV, xs
-     }
-     class LJ {
-       constructor(ss) {
-         this.name = KJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ss
+       static FromLookDirectionLH(FF, cF) {
+         const IF = new YF;
+         return YF.FromLookDirectionLHToRef(FF, cF, IF), IF
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13175-L13231` → after: `L1813-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1813-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1813-L1815) · [Before (L13175-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13175-L13231)

```diff
-       dispose() {
-         for (const ss of Object.keys(this._mergedTexturesMap)) {
-           this._mergedTexturesMap[ss].dispose()
-         }
-         this._mergedTexturesMap = {};
-         for (const ss of Object.keys(this._cachedInternalTexturesMap)) {
-           this._cachedInternalTexturesMap[ss].dispose()
-         }
-         this._cachedInternalTexturesMap = {}
-       }
-       get wasUsed() {
-         return this._wasUsed
-       }
-       async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
-         if (xs instanceof sd) {
-           const ss = [];
- ... (41 more removed lines; see GitHub link above)
+       static FromLookDirectionLHToRef(FF, cF, IF) {
+         const KF = BF.Matrix[0];
+         return zF.LookDirectionLHToRef(FF, cF, KF), YF.FromRotationMatrixToRef(KF, IF), IF
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13233-L13294` → after: `L1817-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1817-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1817-L1819) · [Before (L13233-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13233-L13294)

```diff
-     }
-     let VJ = !1;
- 
-     function FJ() {
-       VJ || (VJ = !0, Ax.RegisterExtension(KJ, (ss => new LJ(ss))))
-     }
-     FJ();
-     const iJ = "KHR_materials_specular";
-     class OJ {
-       constructor(ss) {
-         this.name = iJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (46 more removed lines; see GitHub link above)
+       static FromLookDirectionRH(FF, cF) {
+         const IF = new YF;
+         return YF.FromLookDirectionRHToRef(FF, cF, IF), IF
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13296-L13306` → after: `L1821-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1821-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1821-L1823) · [Before (L13296-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13296-L13306)

```diff
-     }
-     let pJ = !1;
- 
-     function uJ() {
-       pJ || (pJ = !0, Ax.RegisterExtension(iJ, (ss => new OJ(ss))))
-     }
-     uJ();
-     const gJ = "KHR_materials_transmission";
-     class eJ {
-       constructor(ss) {
-         this.name = gJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
+       static FromLookDirectionRHToRef(FF, cF, IF) {
+         const KF = BF.Matrix[0];
+         return zF.LookDirectionRHToRef(FF, cF, KF), YF.FromRotationMatrixToRef(KF, IF)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13308-L13310` → after: `L1825-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1825-L1827) · [Before (L13308-L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13308-L13310)

```diff
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
+       static Slerp(FF, cF, IF) {
+         const KF = YF.Identity();
+         return YF.SlerpToRef(FF, cF, IF, KF), KF
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13312-L13317` → after: `L1829-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1829-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1829-L1851) · [Before (L13312-L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13312-L13317)

```diff
-       async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
-         const fs = [];
-         if (xs instanceof lf) {
-           if (this._isExtensionEnabled(xs)) return xs.subSurface.refractionIntensityTexture && xs.subSurface.useGltfStyleTextures && fs.push(xs.subSurface.refractionIntensityTexture), fs
-         } else xs instanceof sd && (xs.transmissionWeight > 0 && xs.transmissionWeightTexture && (fs.push(xs.transmissionWeightTexture), xs.transmissionColorTexture && fs.push(xs.transmissionColorTexture)), xs.subsurfaceWeight > 0 && xs.subsurfaceWeightTexture && fs.push(xs.subsu … [truncated]
-         return fs
+       static SlerpToRef(FF, cF, IF, KF) {
+         let sF, AF, uF = FF._x * cF._x + FF._y * cF._y + FF._z * cF._z + FF._w * cF._w,
+           iF = !1;
+         if (uF < 0 && (iF = !0, uF = -uF), uF > .999999) AF = 1 - IF, sF = iF ? -IF : IF;
+         else {
+           const FF = Math.acos(uF),
+             cF = 1 / Math.sin(FF);
+           AF = Math.sin((1 - IF) * FF) * cF, sF = iF ? -Math.sin(IF * FF) * cF : Math.sin(IF * FF) * cF
+         }
+         return KF._x = AF * FF._x + sF * cF._x, KF._y = AF * FF._y + sF * cF._y, KF._z = AF * FF._z + sF * cF._z, KF._w = AF * FF._w + sF * cF._w, KF._isDirty = !0, KF
+       }
+       static Hermite(FF, cF, IF, KF, sF) {
+         const AF = sF * sF,
+           uF = sF * AF,
+           iF = 2 * uF - 3 * AF + 1,
+           bF = -2 * uF + 3 * AF,
+ ... (7 more added lines; see GitHub link above)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13319-L13325` → after: `L1853-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1853-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1853-L1855) · [Before (L13319-L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13319-L13325)

```diff
-       _isExtensionEnabled(ss) {
-         if (ss instanceof sd && !ss.unlit) return ss.transmissionWeight > 0 || ss.subsurfaceWeight > 0;
-         if (ss instanceof lf && !ss.unlit) {
-           const ds = ss.subSurface;
-           return ds.isRefractionEnabled && void 0 != ds.refractionIntensity && 0 != ds.refractionIntensity || null != ds.refractionIntensityTexture && ds.useGltfStyleTextures
-         }
-         return !1
+       static Hermite1stDerivative(FF, cF, IF, KF, sF) {
+         const AF = new YF;
+         return this.Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF), AF
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13327-L13362` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1857-L1859) · [Before (L13327-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13327-L13362)

```diff
-       async postExportMaterialAsync(ss, ds, xs) {
-         if (!this._isExtensionEnabled(xs)) return ds;
-         if (xs instanceof lf) {
-           this._wasUsed = !0;
-           const fs = xs.subSurface,
-             Bs = {
-               transmissionFactor: 0 === fs.refractionIntensity ? void 0 : fs.refractionIntensity
-             };
-           if (fs.refractionIntensityTexture)
-             if (fs.useGltfStyleTextures) {
-               this._exporter._materialNeedsUVsSet.add(xs);
-               const ss = this._exporter._materialExporter.getTextureInfo(fs.refractionIntensityTexture);
-               ss && (Bs.transmissionTexture = ss)
-             } else cs.d.Warn(`${ss}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
-           ds.extensions || (ds.extensions = {}), ds.extensions[gJ] = Bs
-         } else if (xs instanceof sd) {
- ... (20 more removed lines; see GitHub link above)
+       static Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF) {
+         const uF = sF * sF;
+         return AF._x = 6 * (uF - sF) * FF._x + (3 * uF - 4 * sF + 1) * cF._x + 6 * (-uF + sF) * IF._x + (3 * uF - 2 * sF) * KF._x, AF._y = 6 * (uF - sF) * FF._y + (3 * uF - 4 * sF + 1) * cF._y + 6 * (-uF + sF) * IF._y + (3 * uF - 2 * sF) * KF._y, AF._z = 6 * (uF - sF) * FF._z + ( … [truncated]
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13364-L13375` → after: `L1861-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1861-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1861-L1863) · [Before (L13364-L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13364-L13375)

```diff
-     }
-     let RJ = !1;
- 
-     function SJ() {
-       RJ || (RJ = !0, Ax.RegisterExtension(gJ, (ss => new eJ(ss))))
-     }
-     SJ();
-     var bJ = xs(43988);
-     const WJ = "KHR_materials_unlit";
-     class cJ {
-       constructor() {
-         this.name = WJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       static Normalize(FF) {
+         const cF = YF.Zero();
+         return YF.NormalizeToRef(FF, cF), cF
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13377-L13378` → after: `L1865-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1865-L1866) · [Before (L13377-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13377-L13378)

```diff
-       get wasUsed() {
-         return this._wasUsed
+       static NormalizeToRef(FF, cF) {
+         return FF.normalizeToRef(cF), cF
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13380-L13385` → after: `L1868-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1868-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1868-L1870) · [Before (L13380-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13380-L13385)

```diff
-       dispose() {}
-       postExportMaterialAsync(ss, ds, xs) {
-         return new Promise((ss => {
-           let fs = !1;
-           xs instanceof lf ? fs = xs.unlit : xs instanceof bJ.g && (fs = xs.disableLighting), fs && (this._wasUsed = !0, null == ds.extensions && (ds.extensions = {}), ds.extensions[WJ] = {}), ss(ds)
-         }))
+       static Clamp(FF, cF, IF) {
+         const KF = new YF;
+         return YF.ClampToRef(FF, cF, IF, KF), KF
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13387-L13397` → after: `L1872-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1872-L1873) · [Before (L13387-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13387-L13397)

```diff
-     }
-     let HJ = !1;
- 
-     function vJ() {
-       HJ || (HJ = !0, Ax.RegisterExtension(WJ, (() => new cJ)))
-     }
-     vJ();
-     const UJ = "KHR_materials_volume";
-     class TJ {
-       constructor(ss) {
-         this.name = UJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
+       static ClampToRef(FF, cF, IF, KF) {
+         return KF.gIF((0, iF.Clamp)(FF.x, cF.x, IF.x), (0, iF.Clamp)(FF.y, cF.y, IF.y), (0, iF.Clamp)(FF.z, cF.z, IF.z), (0, iF.Clamp)(FF.w, cF.w, IF.w))
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13399-L13401` → after: `L1875-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1875-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1875-L1878) · [Before (L13399-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13399-L13401)

```diff
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
+       static Random() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new YF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13403-L13408` → after: `L1880-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1880-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1880-L1883) · [Before (L13403-L13408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13403-L13408)

```diff
-       async postExportMaterialAdditionalTexturesAsync(ss, ds, xs) {
-         const fs = [];
-         if (xs instanceof lf) {
-           if (this._isExtensionEnabled(xs)) return xs.subSurface.thicknessTexture && fs.push(xs.subSurface.thicknessTexture), fs
-         } else xs instanceof sd && (xs.transmissionWeight > 0 || xs.subsurfaceWeight > 0) && xs.geometryThicknessTexture && fs.push(xs.geometryThicknessTexture);
-         return fs
+       static RandomToRef() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return (arguments.length > 2 ? arguments[2] : void 0).gIF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13410-L13474` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1885-L1886) · [Before (L13410-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13410-L13474)

```diff
-       _isExtensionEnabled(ss) {
-         if (ss.unlit) return !1;
-         const ds = ss.subSurface;
-         return !(!ds.isRefractionEnabled && !ds.isTranslucencyEnabled) && (void 0 != ds.maximumThickness && 0 != ds.maximumThickness || void 0 != ds.tintColorAtDistance && ds.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != ds.tintColor && ds.tintColor != Ps.c.White() … [truncated]
-       }
-       _hasTexturesExtension(ss) {
-         return null != ss.subSurface.thicknessTexture
-       }
-       postExportMaterialAsync(ss, ds, xs) {
-         return new Promise((ss => {
-           if (xs instanceof lf && this._isExtensionEnabled(xs)) {
-             this._wasUsed = !0;
-             const ss = xs.subSurface,
-               fs = {
-                 thicknessFactor: 0 == ss.maximumThickness ? void 0 : ss.maximumThickness,
-                 thicknessTexture: this._exporter._materialExporter.getTextureInfo(ss.thicknessTexture) ?? void 0,
- ... (49 more removed lines; see GitHub link above)
+       static Minimize() {
+         throw new ReferenceError("Quaternion.Minimize does not make sense")
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13476-L13542` → after: `L1888-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1888-L1889) · [Before (L13476-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13476-L13542)

```diff
-     }
-     let yJ = !1;
- 
-     function ZJ() {
-       yJ || (yJ = !0, Ax.RegisterExtension(UJ, (ss => new TJ(ss))))
-     }
-     ZJ();
-     const CJ = "KHR_materials_volume_scatter";
-     class AJ {
-       constructor(ss) {
-         this.name = CJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (51 more removed lines; see GitHub link above)
+       static Maximize() {
+         throw new ReferenceError("Quaternion.Maximize does not make sense")
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13544-L13578` → after: `L1891-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1891-L1892) · [Before (L13544-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13544-L13578)

```diff
-     }
-     let zJ = !1;
- 
-     function aJ() {
-       zJ || (zJ = !0, Ax.RegisterExtension(CJ, (ss => new AJ(ss)), 101))
-     }
-     aJ();
-     const lJ = "KHR_materials_diffuse_roughness";
-     class oJ {
-       constructor(ss) {
-         this.name = lJ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
- ... (19 more removed lines; see GitHub link above)
+       static Distance(FF, cF) {
+         return Math.sqrt(YF.DistanceSquared(FF, cF))
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13580-L13590` → after: `L1894-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1894-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1894-L1899) · [Before (L13580-L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13580-L13590)

```diff
-     }
-     let mJ = !1;
- 
-     function IJ() {
-       mJ || (mJ = !0, Ax.RegisterExtension(lJ, (ss => new oJ(ss))))
-     }
-     IJ();
-     const QJ = "KHR_materials_openpbr";
-     class kJ {
-       constructor() {
-         this.name = QJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       static DistanceSquared(FF, cF) {
+         const IF = FF.x - cF.x,
+           KF = FF.y - cF.y,
+           sF = FF.z - cF.z,
+           AF = FF.w - cF.w;
+         return IF * IF + KF * KF + sF * sF + AF * AF
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13592-L13594` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1901-L1902) · [Before (L13592-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13592-L13594)

```diff
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
+       static Center(FF, cF) {
+         return YF.CenterToRef(FF, cF, YF.Zero())
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13596-L13599` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1904-L1905) · [Before (L13596-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13596-L13599)

```diff
-       postExportMaterialAsync(ss, ds, xs) {
-         return new Promise((ss => {
-           xs instanceof sd && (this._wasUsed = !0, ds.extensions = ds.extensions || {}, ds.extensions[QJ] = {}), ss(ds)
-         }))
+       static CenterToRef(FF, cF, IF) {
+         return IF.gIF((FF.x + cF.x) / 2, (FF.y + cF.y) / 2, (FF.z + cF.z) / 2, (FF.w + cF.w) / 2)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13602-L13608` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1908) · [Before (L13602-L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13602-L13608)

```diff
-     let PJ = !1;
- 
-     function nJ() {
-       PJ || (PJ = !0, Ax.RegisterExtension(QJ, (() => new kJ)))
-     }
-     nJ();
-     const MJ = "KHR_texture_transform";
+     YF._V8PerformanceHack = new YF(.5, .5, .5, .5);
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13611-L13639` → after: `L1926-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1926-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1926-L1964) · [Before (L13611-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13611-L13639)

```diff
-         this.name = MJ, this.enabled = !0, this.required = !1, this._wasUsed = !1
-       }
-       dispose() {}
-       get wasUsed() {
-         return this._wasUsed
-       }
-       postExportTexture(ss, ds, xs) {
-         if (xs.x_() || Sj.f.Warn(`${ss}: "scene" is not defined for Babylon texture ${xs.name}!`), (0 !== xs.uAng || 0 !== xs.vAng) && (Sj.f.Warn(`${ss}: Texture ${xs.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== xs.uRotationCenter || 0 !== xs.vRotatio … [truncated]
-         const fs = {};
-         let Bs = !1;
-         if (0 === xs.uOffset && 0 === xs.vOffset || (fs.offset = [xs.uOffset, xs.vOffset], Bs = !0), 1 === xs.uScale && 1 === xs.vScale || (fs.scale = [xs.uScale, xs.vScale], Bs = !0), 0 !== xs.wAng) {
-           if (0 !== xs.uRotationCenter || 0 !== xs.vRotationCenter) {
-             if (xs.homogeneousRotationInUVTransform && xs.uScale !== xs.vScale) return void Sj.f.Warn(`${ss}: Texture ${xs.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${MJ}.`);
-             Sj.f.Warn(`${ss}: Texture ${xs.name} with non-origin rotation center will be exported using an adjusted offset with ${MJ}.`), fs.offset = function(ss) {
-               const {
-                 uOffset: ds,
- ... (13 more removed lines; see GitHub link above)
+         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, AF.b.MatrixTrackPrecisionChange && AF.b.MatrixTrackedMatrices.push(this), this._m = new AF.b.MatrixCurrentType(16), this.markAsUpdated()
+       }
+       isIdentity() {
+         if (this._isIdentityDirty) {
+           this._isIdentityDirty = !1;
+           const FF = this._m;
+           this._isIdentity = 1 === FF[0] && 0 === FF[1] && 0 === FF[2] && 0 === FF[3] && 0 === FF[4] && 1 === FF[5] && 0 === FF[6] && 0 === FF[7] && 0 === FF[8] && 0 === FF[9] && 1 === FF[10] && 0 === FF[11] && 0 === FF[12] && 0 === FF[13] && 0 === FF[14] && 1 === FF[15]
+         }
+         return this._isIdentity
+       }
+       isIdentityAs3x2() {
+         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
+       }
+       determinant() {
+         if (!0 === this._isIdentity) return 1;
+         const FF = this._m,
+ ... (23 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13641-L13652` → after: `L1966-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1966-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1966-L1975) · [Before (L13641-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13641-L13652)

```diff
-     }
-     let hJ = !1;
- 
-     function DJ() {
-       hJ || (hJ = !0, Ax.RegisterExtension(MJ, (() => new tJ)))
-     }
-     DJ();
-     var sB = xs(43763);
-     const jB = "KHR_texture_basisu";
-     class dB {
-       get wasUsed() {
-         return this._wasUsed
+       toString() {
+         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
+       }
+       toArray() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (!FF) return this._m;
+         const IF = this._m;
+         for (let KF = 0; KF < 16; KF++) FF[cF + KF] = IF[KF];
+         return this
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13654-L13665` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1977-L1978) · [Before (L13654-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13654-L13665)

```diff
-       constructor(ss) {
-         this.name = jB, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       postExportTexture(ss, ds) {
-         const xs = this._exporter._textures[ds.index],
-           fs = xs.source;
-         if (void 0 === fs) return;
-         const Bs = this._exporter._images[fs];
-         "image/ktx2" === (Bs.mimeType || (0, sB.h)(Bs.uri)) && (xs.source = void 0, xs.extensions || (xs.extensions = {}), xs.extensions[jB] = {
-           source: fs
-         }, this._wasUsed = !0)
+       fuF() {
+         return this._m
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13667-L13677` → after: `L1980-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1980-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1980-L1982) · [Before (L13667-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13667-L13677)

```diff
-     }
-     let xB = !1;
- 
-     function fB() {
-       xB || (xB = !0, Ax.RegisterExtension(jB, (ss => new dB(ss))))
-     }
-     fB();
-     const JB = "EXT_texture_webp";
-     class BB {
-       get wasUsed() {
-         return this._wasUsed
+       JG(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return zF.FromArrayToRef(FF, cF, this)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13679-L13690` → after: `L1984-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1984-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1984-L1986) · [Before (L13679-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13679-L13690)

```diff
-       constructor(ss) {
-         this.name = JB, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       postExportTexture(ss, ds) {
-         const xs = this._exporter._textures[ds.index],
-           fs = xs.source;
-         if (void 0 === fs) return;
-         const Bs = this._exporter._images[fs];
-         "image/webp" === (Bs.mimeType || (0, sB.h)(Bs.uri)) && (xs.source = void 0, xs.extensions || (xs.extensions = {}), xs.extensions[JB] = {
-           source: fs
-         }, this._wasUsed = !0)
+       gIF() {
+         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
+         return zF.FromArrayToRef(cF, 0, this)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13692-L13702` → after: `L1988-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1988-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1988-L1991) · [Before (L13692-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13692-L13702)

```diff
-     }
-     let GB = !1;
- 
-     function YB() {
-       GB || (GB = !0, Ax.RegisterExtension(JB, (ss => new BB(ss))))
-     }
-     YB();
-     const XB = "EXT_texture_avif";
-     class rB {
-       get wasUsed() {
-         return this._wasUsed
+       set() {
+         const FF = this._m;
+         for (let cF = 0; cF < 16; cF++) FF[cF] = cF < 0 || arguments.length <= cF ? void 0 : arguments[cF];
+         return this.markAsUpdated(), this
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13704-L13715` → after: `L1993-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1993-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1993-L1996) · [Before (L13704-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13704-L13715)

```diff
-       constructor(ss) {
-         this.name = XB, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ss
-       }
-       dispose() {}
-       postExportTexture(ss, ds) {
-         const xs = this._exporter._textures[ds.index],
-           fs = xs.source;
-         if (void 0 === fs) return;
-         const Bs = this._exporter._images[fs];
-         "image/avif" === (Bs.mimeType || (0, sB.h)(Bs.uri)) && (xs.source = void 0, xs.extensions || (xs.extensions = {}), xs.extensions[XB] = {
-           source: fs
-         }, this._wasUsed = !0)
+       RIF(FF) {
+         const cF = this._m;
+         for (let IF = 0; IF < 16; IF++) cF[IF] = FF;
+         return this.markAsUpdated(), this
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13717-L13791` → after: `L1998-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L1998-L1999) · [Before (L13717-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13717-L13791)

```diff
-     }
-     let EB = !1;
- 
-     function qB() {
-       EB || (EB = !0, Ax.RegisterExtension(XB, (ss => new rB(ss))))
-     }
-     qB();
-     class NB {
-       static CreateSTL(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
-           Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Gs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Xs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           rs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
- ... (59 more removed lines; see GitHub link above)
+       invert() {
+         return this.invertToRef(this), this
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13793-L13813` → after: `L2001-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2001-L2002) · [Before (L13793-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13793-L13813)

```diff
-     }
- 
-     function KB(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-         fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Bs = [];
-       for (let Gs = 0; Gs < ss.length / xs; Gs++) {
-         const Ys = ss[Gs * xs] * (fs ? -1 : 1),
-           Xs = ss[Gs * xs + 1],
-           rs = ss[Gs * xs + 2];
-         Bs.push(`(${Ys.toPrecision(ds.precision)}, ${Xs.toPrecision(ds.precision)}, ${rs.toPrecision(ds.precision)})`)
-       }
-       return Bs.join(", ")
-     }
- 
-     function wB(ss, ds) {
- ... (5 more removed lines; see GitHub link above)
+       reset() {
+         return zF.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13815-L13860` → after: `L2004-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2004-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2004-L2052) · [Before (L13815-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13815-L13860)

```diff
-       return xs.join(", ")
-     }
- 
-     function LB(ss, ds, xs, fs) {
-       const Bs = ss.getVerticesData(qs.f.PositionKind),
-         Gs = ss.getVerticesData(qs.f.NormalKind);
-       if (Bs && Gs) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${xs}"\n\t\tint[] faceVertexCounts = [${function(ss){const ds=ss.HGs()?.length?ss.getTotalIndices():ss.getTotalVertices();return Array(ds/3).fill(3).join(", ")}(ss)}]\n\t\tint[] faceVer … [truncated]
-       n\ tcolor3f[] primvars: displayColor = [$ {
-         KB(fs, ds, fs.length / ss.getTotalVertices())
-       }](\n\ t\ tinterpolation = "vertex"\
-         n\ t\ t)`),xs}(ss,ds)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
-     }
- 
-     function VB(ss, ds, xs, fs) {
-       return `\n        def "Geometry"\n        {\n        ${LB(ss,ds,xs,fs)}\n        }\n        `
-     }
- ... (30 more removed lines; see GitHub link above)
+       add(FF) {
+         const cF = new zF;
+         return this.addToRef(FF, cF), cF
+       }
+       addToRef(FF, cF) {
+         const IF = this._m,
+           KF = cF._m,
+           sF = FF.m;
+         for (let AF = 0; AF < 16; AF++) KF[AF] = IF[AF] + sF[AF];
+         return cF.markAsUpdated(), cF
+       }
+       addToSelf(FF) {
+         const cF = this._m,
+           IF = FF.m;
+         return cF[0] += IF[0], cF[1] += IF[1], cF[2] += IF[2], cF[3] += IF[3], cF[4] += IF[4], cF[5] += IF[5], cF[6] += IF[6], cF[7] += IF[7], cF[8] += IF[8], cF[9] += IF[9], cF[10] += IF[10], cF[11] += IF[11], cF[12] += IF[12], cF[13] += IF[13], cF[14] += IF[14], cF[15] += IF[15 … [truncated]
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13862-L13997` → after: `L2054-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2054-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2054-L2061) · [Before (L13862-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13862-L13997)

```diff
-     }
- 
-     function gB(ss) {
-       return `(${ss.x}, ${ss.y})`
-     }
- 
-     function eB(ss) {
-       return `(${ss.r}, ${ss.g}, ${ss.b})`
-     }
- 
-     function RB(ss) {
-       return "image/jpeg" === ss || "image/png" === ss
-     }
- 
-     function SB(ss, ds, xs, Bs, Gs, Ys) {
-       const Xs = ss.getInternalTexture().uniqueId + "_" + ss.invertY,
- ... (120 more removed lines; see GitHub link above)
+       subtractFromFloatsToRef() {
+         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
+         const KF = cF.pop(),
+           sF = this._m,
+           AF = KF._m,
+           uF = cF;
+         for (let iF = 0; iF < 16; iF++) AF[iF] = sF[iF] - uF[iF];
+         return KF.markAsUpdated(), KF
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L13999-L14002` → after: `L2063-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2063-L2064) · [Before (L13999-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L13999-L14002)

```diff
-       return ds.determinant() < 0 && Bs.Tools.Warn(`Mesh ${ss.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
-         matrix: ds,
-         windingOrder: fs === Gs.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
-         convertToRightHanded: Ys
+       invertToRef(FF) {
+         return !0 === this._isIdentity ? (zF.IdentityToRef(FF), FF) : ((0, bF.f)(this, FF.fuF()) ? FF.markAsUpdated() : FF.vy(this), FF)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14004-L14076` → after: `L2066-L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2066-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2066-L2067) · [Before (L14004-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14004-L14076)

```diff
-     }
-     async function cB(ss, ds, xs) {
-       const Gs = {
-         fflateUrl: "https://unpkg.com/fflate@0.8.2",
-         includeAnchoringProperties: !0,
-         anchoringType: "plane",
-         planeAnchoringAlignment: "horizontal",
-         modelFileName: "model.usda",
-         precision: 5,
-         exportCamera: !1,
-         cameraSensorWidth: 35,
-         ...ds
-       };
-       "undefined" === typeof fflate && await Bs.Tools.LoadScriptAsync(Gs.fflateUrl);
-       const Ys = {};
-       Ys[Gs.modelFileName] = null;
- ... (57 more removed lines; see GitHub link above)
+       addAtIndex(FF, cF) {
+         return this._m[FF] += cF, this.markAsUpdated(), this
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14078-L14092` → after: `L2069-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2069-L2070) · [Before (L14078-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14078-L14092)

```diff
-       let qs = 0;
-       for (const fs in Ys) {
-         const ss = Ys[fs];
-         if (!ss) continue;
-         qs += 34 + fs.length;
-         const ds = 63 & qs;
-         if (4 !== ds) {
-           const xs = new Uint8Array(64 - ds);
-           Ys[fs] = [ss, {
-             extra: {
-               12345: xs
-             }
-           }]
-         }
-         qs = ss.length
+       multiplyAtIndex(FF, cF) {
+         return this._m[FF] *= cF, this.markAsUpdated(), this
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14094-L14143` → after: `L2072-L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2072-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2072-L2073) · [Before (L14094-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14094-L14143)

```diff
-       return fflate.zipSync(Ys, {
-         level: 0
-       })
-     }
-     var HB = xs(44821);
-     class vB {
-       static Export(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           xs = arguments.length > 2 ? arguments[2] : void 0;
-         if (!ss || 0 === ss.bones.length) throw new Error("Invalid or empty skeleton provided");
-         let fs = ds;
-         ds && 0 !== ds.length || (fs = ss.animations.map((ss => ss.name)));
-         let Bs = null;
-         for (const Es of fs) {
-           const ds = ss.getAnimationRange(Es);
-           ds && (Bs = Bs ? new HB.e("animation-range", Math.min(Bs.from, ds.from), Math.max(Bs.to, ds.to)) : ds)
- ... (34 more removed lines; see GitHub link above)
+       setTranslationFromFloats(FF, cF, IF) {
+         return this._m[12] = FF, this._m[13] = cF, this._m[14] = IF, this.markAsUpdated(), this
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14145-L14162` → after: `L2075-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2075-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2075-L2076) · [Before (L14145-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14145-L14162)

```diff
-       static _ExportHierarchy(ss, ds) {
-         let xs = "";
-         const fs = "    ".repeat(ds);
-         for (const Bs of ss) {
-           const ss = Bs.bone;
-           if (this._IsEndSite(Bs)) {
-             xs += `${fs}End Site\n`, xs += `${fs}{\n`;
-             const ds = this._GetBoneOffset(ss);
-             xs += `${fs}    OFFSET ${ds.x.toFixed(6)} ${ds.y.toFixed(6)} ${ds.z.toFixed(6)}\n`, xs += `${fs}}\n`
-           } else {
-             xs += `${0===ds?"ROOT":`${fs}JOINT`} ${ss.name}\n`, xs += `${fs}{\n`;
-             const Gs = this._GetBoneOffset(ss);
-             xs += `${fs}    OFFSET ${Gs.x.toFixed(6)} ${Gs.y.toFixed(6)} ${Gs.z.toFixed(6)}\n`;
-             const Ys = [];
-             Bs.hasPositionChannels && Ys.push("Xposition", "Yposition", "Zposition"), Bs.hasRotationChannels && Ys.push("Zrotation", "Xrotation", "Yrotation"), Ys.length > 0 && (xs += `${fs}    CHANNELS ${Ys.length} ${Ys.join(" ")}\n`), Bs.children.length > 0 && (xs += this._Expo … [truncated]
-           }
- ... (2 more removed lines; see GitHub link above)
+       addTranslationFromFloats(FF, cF, IF) {
+         return this._m[12] += FF, this._m[13] += cF, this._m[14] += IF, this.markAsUpdated(), this
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14164-L14165` → after: `L2078-L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2078-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2078-L2079) · [Before (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14164-L14165)

```diff
-       static _IsEndSite(ss) {
-         return 0 === ss.children.length
+       setTranslation(FF) {
+         return this.setTranslationFromFloats(FF._x, FF._y, FF._z)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14167-L14173` → after: `L2081-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2081-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2081-L2082) · [Before (L14167-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14167-L14173)

```diff
-       static _GetBoneOffset(ss) {
-         try {
-           if (!ss.getParent()) return ss.getRestMatrix().getTranslation();
-           return ss.getLocalMatrix().getTranslation()
-         } catch (ds) {
-           return fs.kK.Zero()
-         }
+       getTranslation() {
+         return new kF(this._m[12], this._m[13], this._m[14])
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14175-L14181` → after: `L2084-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2084-L2085) · [Before (L14175-L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14175-L14181)

```diff
-       static _ExportMotionData(ss, ds, xs, fs) {
-         let Bs = "";
-         for (let Gs = 0; Gs < ds; Gs++) {
-           const ds = [];
-           this._CollectFrameValues(ss, Gs + xs, ds, fs), Bs += ds.map((ss => ss.toFixed(6))).join(" ") + "\n"
-         }
-         return Bs
+       getTranslationToRef(FF) {
+         return FF.x = this._m[12], FF.y = this._m[13], FF.z = this._m[14], FF
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14183-L14196` → after: `L2087-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2087-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2087-L2089) · [Before (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14183-L14196)

```diff
-       static _CollectFrameValues(ss, ds, xs, fs) {
-         for (const Bs of ss)
-           if (!this._IsEndSite(Bs)) {
-             if (Bs.hasPositionChannels) {
-               const ss = this._GetPositionAtFrameIndex(Bs.positionKeys, ds);
-               xs.push(ss.x, ss.y, ss.z)
-             }
-             if (Bs.hasRotationChannels) {
-               const ss = this._GetRotationAtFrameIndex(Bs.rotationKeys, ds),
-                 fs = this._QuaternionToEuler(ss);
-               xs.push(fs.z, fs.x, fs.y)
-             }
-             Bs.children.length > 0 && this._CollectFrameValues(Bs.children, ds, xs, fs)
-           }
+       removeRotationAndScaling() {
+         const FF = this.m;
+         return zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF[12], FF[13], FF[14], FF[15], this), this._updateIdentityStatus(0 === FF[12] && 0 === FF[13] && 0 === FF[14] && 1 === FF[15]), this
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14198-L14200` → after: `L2091-L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2091-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2091-L2094) · [Before (L14198-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14198-L14200)

```diff
-       static _GetPositionAtFrameIndex(ss, ds) {
-         if (0 === ss.length) return fs.kK.Zero();
-         return ss[Math.max(0, Math.min(ds, ss.length - 1))].value.clone()
+       vy(FF) {
+         FF.copyToArray(this._m);
+         const cF = FF;
+         return this.updateFlag = cF.updateFlag, this._updateIdentityStatus(cF._isIdentity, cF._isIdentityDirty, cF._isIdentity3x2, cF._isIdentity3x2Dirty), this
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14202-L14204` → after: `L2096-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2096-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2096-L2098) · [Before (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14202-L14204)

```diff
-       static _GetRotationAtFrameIndex(ss, ds) {
-         if (0 === ss.length) return fs.Quaternion.Identity();
-         return ss[Math.max(0, Math.min(ds, ss.length - 1))].value.clone()
+       copyToArray(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return (0, bF.b)(this, FF, cF), this
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14206-L14212` → after: `L2100-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2100-L2102) · [Before (L14206-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14206-L14212)

```diff
-       static _QuaternionToEuler(ss) {
-         const ds = new fs.Matrix;
-         ss.toRotationMatrix(ds);
-         const xs = ds.m;
-         let Gs, Ys, Xs;
-         const rs = Math.sqrt(xs[0] * xs[0] + xs[1] * xs[1]);
-         return rs > Zd.b ? (Gs = Math.atan2(xs[6], xs[10]), Ys = Math.atan2(-xs[2], rs), Xs = Math.atan2(xs[1], xs[0])) : (Gs = Math.atan2(-xs[9], xs[5]), Ys = Math.atan2(-xs[2], rs), Xs = 0), new fs.kK(Bs.Tools.ToDegrees(Gs), Bs.Tools.ToDegrees(Ys), Bs.Tools.ToDegrees(Xs))
+       multiply(FF) {
+         const cF = new zF;
+         return this.multiplyToRef(FF, cF), cF
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14214-L14228` → after: `L2104-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2104-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2104-L2108) · [Before (L14214-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14214-L14228)

```diff
-     }
- 
-     function UB(ss) {
-       return "string" === typeof ss?.name
-     }
-     const TB = Symbol("__xml:meta$__"),
-       yB = Symbol("__xml:name$__");
- 
-     function ZB(ss, ds) {
-       Object.prototype.hasOwnProperty.call(ss.metadata, TB) || (ss.metadata[TB] = []), ss.metadata[TB].push(ds)
-     }
- 
-     function CB(ss) {
-       return (ds, xs) => {
-         ds[yB] = ss
+       multiplyInPlace(FF) {
+         const cF = this._m,
+           IF = FF.m;
+         for (let KF = 0; KF < 16; KF++) cF[KF] *= IF[KF];
+         return this.markAsUpdated(), this
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14230-L14294` → after: `L2110-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2110-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2110-L2113) · [Before (L14230-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14230-L14294)

```diff
-     }
- 
-     function AB() {
-       return (ss, ds) => ZB(ds, {
-         kind: "none",
-         prop: String(ds.name),
-         ignore: !0
-       })
-     }
- 
-     function zB(ss) {
-       return (ds, xs) => ZB(xs, {
-         kind: "attr",
-         prop: String(xs.name),
-         ...ss
-       })
- ... (49 more removed lines; see GitHub link above)
+       multiplyByFloats() {
+         const FF = this._m;
+         for (let cF = 0; cF < 16; cF++) FF[cF] *= cF < 0 || arguments.length <= cF ? void 0 : arguments[cF];
+         return this.markAsUpdated(), this
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14296-L14322` → after: `L2115-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2115-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2115-L2188) · [Before (L14296-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14296-L14322)

```diff
-     }
- 
-     function QB(ss, ds) {
-       return ds ? `${ds}:${ss}` : ss
-     }
-     const kB = Object.freeze({
-         eps: 1e-6,
-         maxDecimalsCap: 15,
-         trimTrailingZeros: !0,
-         allowScientific: !1,
-         snapNearZero: !0
-       }),
-       PB = Object.freeze({
-         number: kB
-       });
- 
- ... (11 more removed lines; see GitHub link above)
+       multiplyByFloatsToRef() {
+         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
+         const KF = cF.pop(),
+           sF = this._m,
+           AF = KF._m,
+           uF = cF;
+         for (let iF = 0; iF < 16; iF++) AF[iF] = sF[iF] * uF[iF];
+         return KF.markAsUpdated(), KF
+       }
+       multiplyToRef(FF, cF) {
+         return this._isIdentity ? (cF.vy(FF), cF) : FF._isIdentity ? (cF.vy(this), cF) : (this.multiplyToArray(FF, cF._m, 0), cF.markAsUpdated(), cF)
+       }
+       multiplyToArray(FF, cF, IF) {
+         return (0, bF.o)(this, FF, cF, IF), this
+       }
+       divide(FF) {
+ ... (58 more added lines; see GitHub link above)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14324-L14328` → after: `L2190-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2190-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2190-L2196) · [Before (L14324-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14324-L14328)

```diff
-     }
- 
-     function MB(ss) {
-       return {
-         number: nB(ss?.number)
+       equalsWithEpsilon(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const IF = this._m,
+           KF = FF.m;
+         for (let sF = 0; sF < 16; sF++)
+           if (!(0, iF.WithinEpsilon)(IF[sF], KF[sF], cF)) return !1;
+         return !0
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14330-L14347` → after: `L2198-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2198-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2198-L2202) · [Before (L14330-L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14330-L14347)

```diff
-     }
-     class tB {
-       constructor(ss) {
-         if (this.o = ss, this._o = ss.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
-       }
-       toString(ss) {
-         if (!Number.isFinite(ss)) throw new Error(`Cannot format non-finite number: ${ss}`);
-         const ds = this._o,
-           xs = this._clampInt(ds.maxDecimalsCap ?? 15, 0, 20),
-           fs = ds.trimTrailingZeros ?? !0,
-           Bs = ds.snapNearZero ?? !0,
-           Gs = ds.zeroThreshold ?? ds.eps,
-           Ys = 1 / ds.eps;
-         let Xs, rs = Math.round(ss * Ys) / Ys;
-         if (Object.is(rs, -0) && (rs = 0), Bs && Math.abs(rs) <= Gs && (rs = 0), Xs = void 0 !== ds.fixedDecimals ? this._clampInt(ds.fixedDecimals, 0, xs) : this._clampInt(Math.ceil(-Math.log10(ds.eps)), 0, xs), ds.allowScientific, 0 === Xs) return String(Math.trunc(rs));
-         let Es = rs.toFixed(Xs);
- ... (2 more removed lines; see GitHub link above)
+       goF() {
+         const FF = this._m;
+         for (let cF = 0; cF < 16; cF++)
+           if (FF[cF] != (cF < 0 || arguments.length <= cF ? void 0 : arguments[cF])) return !1;
+         return !0
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14349-L14350` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2204-L2205) · [Before (L14349-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14349-L14350)

```diff
-       _clampInt(ss, ds, xs) {
-         return Number.isFinite(ss) ? (ss = Math.trunc(ss), Math.max(ds, Math.min(xs, ss))) : ds
+       floor() {
+         return this.floorToRef(new zF)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14352-L14371` → after: `L2207-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2207-L2211) · [Before (L14352-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14352-L14371)

```diff
-     }
- 
-     function hB(ss) {
-       return ss instanceof Date
-     }
- 
-     function DB(ss) {
-       return "string" === typeof ss
-     }
- 
-     function sG(ss) {
-       return "string" === typeof ss || "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || hB(ss)
-     }
- 
-     function jG(ss) {
-       return "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || hB(ss)
- ... (4 more removed lines; see GitHub link above)
+       floorToRef(FF) {
+         const cF = this._m,
+           IF = FF._m;
+         for (let KF = 0; KF < 16; KF++) IF[KF] = Math.floor(cF[KF]);
+         return FF.markAsUpdated(), FF
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14373-L14376` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2213-L2214) · [Before (L14373-L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14373-L14376)

```diff
-       withNamespace() {
-         for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
-         for (const fs of ds) this._assignNamespace(fs);
-         return this
+       fract() {
+         return this.fractToRef(new zF)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14378-L14403` → after: `L2216-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2216-L2220) · [Before (L14378-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14378-L14403)

```diff
-       serialize(ss, ds) {
-         if (!(ds = ds ?? oB(ss))) throw new Error("can not find name for given object");
-         const xs = IB(ds);
-         xs.ns && this._assignNamespace(xs.ns, "xmlns"), this._gatherNamespaces(ss, new WeakSet);
-         const fs = this._builder.ele(null, xs.name);
-         for (const [Bs, Gs] of Array.from(this._ns.entries())) fs.att("xmlns", Gs, Bs);
-         this._writeObjectContent(fs, ss, (new WeakSet).add(ss)), this._builder.end()
-       }
-       _writeObject(ss, ds, xs) {
-         if (xs.has(ds)) return;
-         if (xs.add(ds), Array.isArray(ds)) {
-           for (const fs of ds) jG(fs) || (DB(fs) ? this._builder.text(fs) : this._writeObject(ss, fs, xs));
-           return
-         }
-         const fs = oB(ds);
-         if (!fs) return;
- ... (10 more removed lines; see GitHub link above)
+       fractToRef(FF) {
+         const cF = this._m,
+           IF = FF._m;
+         for (let KF = 0; KF < 16; KF++) IF[KF] = cF[KF] - Math.floor(cF[KF]);
+         return FF.markAsUpdated(), FF
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14405-L14441` → after: `L2222-L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2222-L2224) · [Before (L14405-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14405-L14441)

```diff
-       _writeObjectContent(ss, ds, xs) {
-         const fs = lB(ds) ?? [],
-           Bs = new Map;
-         for (const Ys of fs) {
-           const ss = Bs.get(Ys.prop) ?? [];
-           ss.push(Ys), Bs.set(Ys.prop, ss)
-         }
-         const Gs = Object.keys(ds).sort(((ss, ds) => {
-           const xs = (Bs.get(ss) ?? []).some((ss => "attr" === ss.kind));
-           return xs === (Bs.get(ds) ?? []).some((ss => "attr" === ss.kind)) ? 0 : xs ? -1 : 1
-         }));
-         for (const Ys of Gs) {
-           const fs = ds[Ys];
-           if (null === fs || void 0 === fs) continue;
-           const Gs = Bs.get(Ys);
-           if (Gs) {
- ... (21 more removed lines; see GitHub link above)
+       clone() {
+         const FF = new zF;
+         return FF.vy(this), FF
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14443-L14478` → after: `L2226-L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2226-L2227) · [Before (L14443-L14478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14443-L14478)

```diff
-       _gatherNamespaces(ss, ds) {
-         if (ds.has(ss)) return;
-         if (ds.add(ss), Array.isArray(ss)) {
-           for (const xs of ss) sG(xs) || this._gatherNamespaces(xs, ds);
-           return
-         }
-         const xs = oB(ss);
-         xs && this._assignNamespace(xs);
-         const fs = lB(ss) ?? [],
-           Bs = new Map;
-         for (const Ys of fs) {
-           const ss = Bs.get(Ys.prop) ?? [];
-           ss.push(Ys), Bs.set(Ys.prop, ss)
-         }
-         const Gs = [];
-         for (const Ys of Object.keys(ss)) {
- ... (20 more removed lines; see GitHub link above)
+       getClassName() {
+         return "Matrix"
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14480-L14489` → after: `L2229-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2229-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2229-L2231) · [Before (L14480-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14480-L14489)

```diff
-       _buildNsPrefix(ss) {
-         let ds, xs = !1;
-         do {
-           ds = "ns" + this._prefixCount++;
-           for (const ss of Array.from(this._ns.values()))
-             if (ss === ds) {
-               xs = !0;
-               break
-             }
-         } while (xs);
+       getHashCode() {
+         let FF = rF(this._m[0]);
+         for (let cF = 1; cF < 16; cF++) FF = 397 * FF ^ rF(this._m[cF]);
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14492-L14519` → after: `L2234-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2234-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2234-L2247) · [Before (L14492-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14492-L14519)

```diff
-     }
-     class xG {}
-     var fG;
-     xG.OpenTag = "<", xG.CloseTag = ">", xG.Slash = "/", xG.Question = "?", xG.Quote = '"', xG.Equal = "=", xG.Space = " ", xG.Semicolon = ":", xG.Dec = "<?xml", xG.Xml = "xml", xG.Xmlns = "xmlns", xG.Xsi = "xsi", xG.VersionKeyword = "version", xG.EncodingKeyword = "encoding", xG … [truncated]
-       function(ss) {
-         ss[ss.Declaration = 0] = "Declaration", ss[ss.Tag = 1] = "Tag", ss[ss.Attribute = 2] = "Attribute", ss[ss.Text = 3] = "Text"
-       }(fG || (fG = {}));
-     class JG {
-       constructor(ss) {
-         this._ctxStack = [], this._d = 0, this._w = ss
-       }
-       dec(ss, ds, xs) {
-         return this._w.write(xG.Dec), this._writeAttStr(xG.VersionKeyword, ss), ds && this._writeAttStr(xG.EncodingKeyword, ds), void 0 !== xs && this._writeAttStr(xG.StandaloneKeyword, xs ? "yes" : "no"), this._w.write(xG.Question, xG.CloseTag), this
-       }
-       att(ss, ds, xs) {
-         const fs = this._peekContext();
- ... (12 more removed lines; see GitHub link above)
+       decomposeToTransformNode(FF) {
+         return FF.rotationQuaternion = FF.rotationQuaternion || new YF, this.decompose(FF.HG, FF.rotationQuaternion, FF.position)
+       }
+       decompose(FF, cF, IF, KF) {
+         let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         if (this._isIdentity) return IF && IF.RIF(0), FF && FF.RIF(1), cF && cF.gIF(0, 0, 0, 1), !0;
+         const AF = this._m;
+         if (IF && IF.gIF(AF[12], AF[13], AF[14]), (FF = FF || BF.vY[0]).x = Math.sqrt(AF[0] * AF[0] + AF[1] * AF[1] + AF[2] * AF[2]), FF.y = Math.sqrt(AF[4] * AF[4] + AF[5] * AF[5] + AF[6] * AF[6]), FF.z = Math.sqrt(AF[8] * AF[8] + AF[9] * AF[9] + AF[10] * AF[10]), KF) {
+           const cF = (sF ? KF.absoluteScaling.x : KF.HG.x) < 0 ? -1 : 1,
+             IF = (sF ? KF.absoluteScaling.y : KF.HG.y) < 0 ? -1 : 1,
+             AF = (sF ? KF.absoluteScaling.z : KF.HG.z) < 0 ? -1 : 1;
+           FF.x *= cF, FF.y *= IF, FF.z *= AF
+         } else this.determinant() <= 0 && (FF.y *= -1);
+         if (0 === FF._x || 0 === FF._y || 0 === FF._z) return cF && cF.gIF(0, 0, 0, 1), !1;
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14521` → after: `L2249-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2249-L2252) · [Before (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14521)

```diff
-           Bs = `${this._ensurePrefixDeclared(fs,ss)}:${ds}`
+           const IF = 1 / FF._x,
+             KF = 1 / FF._y,
+             sF = 1 / FF._z;
+           zF.FromValuesToRef(AF[0] * IF, AF[1] * IF, AF[2] * IF, 0, AF[4] * KF, AF[5] * KF, AF[6] * KF, 0, AF[8] * sF, AF[9] * sF, AF[10] * sF, 0, 0, 0, 0, 1, BF.Matrix[0]), YF.FromRotationMatrixToRef(BF.Matrix[0], cF)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14523` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2254) · [Before (L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14523)

```diff
-         return fs.lastToken = fG.Attribute, this._writeAttStr(Bs, xs), this
+         return !0
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14525-L14590` → after: `L2256-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2256-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2256-L2264) · [Before (L14525-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14525-L14590)

```diff
-       ele(ss, ds) {
-         const xs = this._peekContext();
-         xs && this._closeOpenTagIfNeeded(xs);
-         let fs = ds;
-         if (ss) {
-           fs = `${this._lookupPrefix(ss)??ss}:${ds}`
-         }
-         return this._pushContext(fs, ++this._d), this._w.write(xG.OpenTag, fs), this
-       }
-       text(ss) {
-         const ds = this._peekContext();
-         if (!ds) throw new Error("text() without open element");
-         return this._closeOpenTagIfNeeded(ds), ds.lastToken = fG.Text, this._w.write(this._escText(ss)), this
-       }
-       end() {
-         const ss = this._popContext();
- ... (50 more removed lines; see GitHub link above)
+       getRow(FF) {
+         if (FF < 0 || FF > 3) return null;
+         const cF = 4 * FF;
+         return new QF(this._m[cF + 0], this._m[cF + 1], this._m[cF + 2], this._m[cF + 3])
+       }
+       getRowToRef(FF, cF) {
+         if (FF >= 0 && FF <= 3) {
+           const IF = 4 * FF;
+           cF.x = this._m[IF + 0], cF.y = this._m[IF + 1], cF.z = this._m[IF + 2], cF.w = this._m[IF + 3]
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14593-L14598` → after: `L2268-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2268-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2268-L2269) · [Before (L14593-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14593-L14598)

```diff
-       _ensurePrefixDeclared(ss, ds) {
-         const xs = this._lookupPrefix(ds);
-         if (xs) return xs;
-         if (ss.closed) throw new Error(`can not declare namespace after start tag closed for <${ss.name}>`);
-         const fs = this._allocPrefix(ss);
-         return this._writeAttStr(`${xG.Xmlns}:${fs}`, ds), this._registerNamespace(ss, fs, ds), fs
+       setRow(FF, cF) {
+         return this.setRowFromFloats(FF, cF.x, cF.y, cF.z, cF.w)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14600-L14601` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2271-L2273) · [Before (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14600-L14601)

```diff
-       _closeOpenTagIfNeeded(ss) {
-         ss.closed || (this._w.write(xG.CloseTag), ss.closed = !0)
+       transpose() {
+         const FF = new zF;
+         return zF.TransposeToRef(this, FF), FF
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14603-L14606` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2275-L2276) · [Before (L14603-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14603-L14606)

```diff
-     }
-     JG.Context = class {
-       constructor(ss, ds) {
-         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ss, this.depth = ds
+       transposeToRef(FF) {
+         return zF.TransposeToRef(this, FF), FF
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14608-L14611` → after: `L2278-L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2278-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2278-L2281) · [Before (L14608-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14608-L14611)

```diff
-     };
-     class BG {
-       constructor() {
-         this.count = 0, this._chunks = []
+       setRowFromFloats(FF, cF, IF, KF, sF) {
+         if (FF < 0 || FF > 3) return this;
+         const AF = 4 * FF;
+         return this._m[AF + 0] = cF, this._m[AF + 1] = IF, this._m[AF + 2] = KF, this._m[AF + 3] = sF, this.markAsUpdated(), this
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14613-L14617` → after: `L2283-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2283-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2283-L2285) · [Before (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14613-L14617)

```diff
-       write() {
-         for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
-         if (0 === ds.length) return this;
-         const fs = ds.join("");
-         return this._chunks.push(fs), this.count += fs.length, this
+       scale(FF) {
+         const cF = new zF;
+         return this.scaleToRef(FF, cF), cF
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14619-L14620` → after: `L2287-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2287-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2287-L2289) · [Before (L14619-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14619-L14620)

```diff
-       toString() {
-         return this._chunks.join("")
+       scaleToRef(FF, cF) {
+         for (let IF = 0; IF < 16; IF++) cF._m[IF] = this._m[IF] * FF;
+         return cF.markAsUpdated(), cF
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14622-L14623` → after: `L2291-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2291-L2293) · [Before (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14622-L14623)

```diff
-       clear() {
-         this._chunks = [], this.count = 0
+       scaleAndAddToRef(FF, cF) {
+         for (let IF = 0; IF < 16; IF++) cF._m[IF] += this._m[IF] * FF;
+         return cF.markAsUpdated(), cF
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14625-L14629` → after: `L2295-L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2295-L2298) · [Before (L14625-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14625-L14629)

```diff
-     }
-     class GG {
-       constructor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this._sink = ss, this._opts = ds, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
+       scaleInPlace(FF) {
+         const cF = this._m;
+         for (let IF = 0; IF < 16; IF++) cF[IF] *= FF;
+         return this.markAsUpdated(), this
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14631-L14638` → after: `L2300-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2300-L2304) · [Before (L14631-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14631-L14638)

```diff
-       write() {
-         for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
-         if (0 === ds.length) return this;
-         const fs = ds.join("");
-         if (0 === fs.length) return this;
-         this._pending += fs, this._pendingChars += fs.length;
-         const Bs = this._opts.flushChars ?? 65536;
-         return this._pendingChars >= Bs && this.flush(), this
+       toNormalMatrix(FF) {
+         const cF = BF.Matrix[0];
+         this.invertToRef(cF), cF.transposeToRef(FF);
+         const IF = FF._m;
+         return zF.FromValuesToRef(IF[0], IF[1], IF[2], 0, IF[4], IF[5], IF[6], 0, IF[8], IF[9], IF[10], 0, 0, 0, 0, 1, FF), FF
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14640-L14643` → after: `L2306-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2306-L2308) · [Before (L14640-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14640-L14643)

```diff
-       flush() {
-         if (0 === this._pendingChars) return this;
-         const ss = this._encoder.encode(this._pending);
-         return this._sink.push(ss), this.count += ss.length, this._pending = "", this._pendingChars = 0, this
+       getRotationMatrix() {
+         const FF = new zF;
+         return this.getRotationMatrixToRef(FF), FF
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14645-L14646` → after: `L2310-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2310-L2317) · [Before (L14645-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14645-L14646)

```diff
-       finish() {
-         this.flush(), this._sink.push(new Uint8Array(0), !0)
+       getRotationMatrixToRef(FF) {
+         const cF = BF.vY[0];
+         if (!this.decompose(cF)) return zF.IdentityToRef(FF), FF;
+         const IF = this._m,
+           KF = 1 / cF._x,
+           sF = 1 / cF._y,
+           AF = 1 / cF._z;
+         return zF.FromValuesToRef(IF[0] * KF, IF[1] * KF, IF[2] * KF, 0, IF[4] * sF, IF[5] * sF, IF[6] * sF, 0, IF[8] * AF, IF[9] * AF, IF[10] * AF, 0, 0, 0, 0, 1, FF), FF
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14648-L14649` → after: `L2319-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2319-L2321) · [Before (L14648-L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14648-L14649)

```diff
-       clear() {
-         this._pending = "", this._pendingChars = 0, this.count = 0
+       toggleModelMatrixHandInPlace() {
+         const FF = this._m;
+         return FF[2] *= -1, FF[6] *= -1, FF[8] *= -1, FF[9] *= -1, FF[14] *= -1, this.markAsUpdated(), this
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14651-L14674` → after: `L2323-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2323-L2325) · [Before (L14651-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14651-L14674)

```diff
-     }
-     const YG = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
-       XG = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
-     var rG, EG;
-     ! function(ss) {
-       ss.micron = "micron", ss.millimeter = "millimeter", ss.centimeter = "centimeter", ss.inch = "inch", ss.foot = "foot", ss.meter = "meter"
-     }(rG || (rG = {})),
-     function(ss) {
-       ss.model = "model", ss.solidsupport = "solidsupport", ss.support = "support", ss.surface = "surface", ss.other = "other"
-     }(EG || (EG = {}));
-     const qG = "http://schemas.openxmlformats.org/package/2006/content-types",
-       NG = "http://schemas.openxmlformats.org/package/2006/relationships";
-     var KG;
-     ! function(ss) {
-       ss.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ss.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ss.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ss.Colors = "application/vnd.ms-package.3dmanufactur … [truncated]
-     }(KG || (KG = {}));
- ... (8 more removed lines; see GitHub link above)
+       toggleProjectionMatrixHandInPlace() {
+         const FF = this._m;
+         return FF[8] *= -1, FF[9] *= -1, FF[10] *= -1, FF[11] *= -1, this.markAsUpdated(), this
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14676-L14677` → after: `L2327-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2327-L2328) · [Before (L14676-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14676-L14677)

```diff
-       static IsThreeDimModel(ss) {
-         return ss === OG.ThreeDimModel
+       _convertProjectionToHalfZRangeInPlace() {
+         return this.multiplyToRef(SF, this), this
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14679-L14882` → after: `L2330-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2330-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2330-L2333) · [Before (L14679-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14679-L14882)

```diff
-     }
-     OG.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", OG.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", OG.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", OG.MustPre … [truncated]
-     let pG = (() => {
-         let ss, ds, xs = [CB({
-             ns: qG,
-             name: "Types"
-           })],
-           fs = [];
-         ds = class {
-           constructor() {
-             this.items = []
-           }
-         };
-         return (0, bs.m)(ds, "ThreeMfContentTypes"), (() => {
-           const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           (0, bs.h)(null, ss = {
- ... (188 more removed lines; see GitHub link above)
+       static FromArray(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const IF = new zF;
+         return zF.FromArrayToRef(FF, cF, IF), IF
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14884-L14887` → after: `L2335-L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2335-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2335-L2337) · [Before (L14884-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14884-L14887)

```diff
-     }
-     class SG {
-       static Zero() {
-         return new SG([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
+       static FromArrayToRef(FF, cF, IF) {
+         for (let KF = 0; KF < 16; KF++) IF._m[KF] = FF[KF + cF];
+         return IF.markAsUpdated(), IF
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14889-L14890` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2339-L2340) · [Before (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14889-L14890)

```diff
-       constructor(ss) {
-         this.values = ss
+       static FromFloat32ArrayToRefScaled(FF, cF, IF, KF) {
+         return KF._m[0] = FF[0 + cF] * IF, KF._m[1] = FF[1 + cF] * IF, KF._m[2] = FF[2 + cF] * IF, KF._m[3] = FF[3 + cF] * IF, KF._m[4] = FF[4 + cF] * IF, KF._m[5] = FF[5 + cF] * IF, KF._m[6] = FF[6 + cF] * IF, KF._m[7] = FF[7 + cF] * IF, KF._m[8] = FF[8 + cF] * IF, KF._m[9] = FF … [truncated]
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14892-L14893` → after: `L2342-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2342-L2343) · [Before (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14892-L14893)

```diff
-       toString() {
-         return this.values.join(" ")
+       static get IdentityReadOnly() {
+         return zF._IdentityReadOnly
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14895-L14898` → after: `L2345-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2345-L2347) · [Before (L14895-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14895-L14898)

```diff
-     }
-     class bG {
-       constructor(ss) {
-         this.o = ss, this._f = new tB(ss)
+       static FromValuesToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF) {
+         const JF = BF._m;
+         JF[0] = FF, JF[1] = cF, JF[2] = IF, JF[3] = KF, JF[4] = sF, JF[5] = AF, JF[6] = uF, JF[7] = iF, JF[8] = bF, JF[9] = oF, JF[10] = rF, JF[11] = GF, JF[12] = kF, JF[13] = QF, JF[14] = YF, JF[15] = zF, BF.markAsUpdated()
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14900-L14901` → after: `L2349-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2349-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2349-L2352) · [Before (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14900-L14901)

```diff
-       toString(ss) {
-         return ss.values.map((ss => this._f.toString(ss))).join(" ")
+       static FromValues(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, BF) {
+         const JF = new zF,
+           SF = JF._m;
+         return SF[0] = FF, SF[1] = cF, SF[2] = IF, SF[3] = KF, SF[4] = sF, SF[5] = AF, SF[6] = uF, SF[7] = iF, SF[8] = bF, SF[9] = oF, SF[10] = rF, SF[11] = GF, SF[12] = kF, SF[13] = QF, SF[14] = YF, SF[15] = BF, JF.markAsUpdated(), JF
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L14903-L15871` → after: `L2354-L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2354-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2354-L2390) · [Before (L14903-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L14903-L15871)

```diff
-     }
-     let WG = (() => {
-         let ss, ds, xs, fs, Bs, Gs = [CB({
-             ns: YG,
-             name: "model"
-           })],
-           Ys = [],
-           Xs = [],
-           rs = [],
-           Es = [],
-           qs = [],
-           Ns = [],
-           Ks = [];
-         ds = class {
-           constructor() {
-             this.unit = (0, bs.l)(this, Xs, rG.millimeter), this.requiredextensions = ((0, bs.l)(this, rs), (0, bs.l)(this, Es, void 0)), this.recommendedextensions = ((0, bs.l)(this, qs), (0, bs.l)(this, Ns, void 0)), this.metadata = (0, bs.l)(this, Ks)
- ... (953 more removed lines; see GitHub link above)
+       static Compose(FF, cF, IF) {
+         const KF = new zF;
+         return zF.ComposeToRef(FF, cF, IF, KF), KF
+       }
+       static ComposeToRef(FF, cF, IF, KF) {
+         const sF = KF._m,
+           AF = cF._x,
+           uF = cF._y,
+           iF = cF._z,
+           bF = cF._w,
+           oF = AF + AF,
+           rF = uF + uF,
+           GF = iF + iF,
+           kF = AF * oF,
+           QF = AF * rF,
+           YF = AF * GF,
+ ... (21 more added lines; see GitHub link above)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15873-L15874` → after: `L2392-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2392-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2392-L2394) · [Before (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15873-L15874)

```diff
-       withName(ss) {
-         return this._object.name = ss, this
+       static RotationX(FF) {
+         const cF = new zF;
+         return zF.RotationXToRef(FF, cF), cF
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15876-L15877` → after: `L2396-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2396-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2396-L2398) · [Before (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15876-L15877)

```diff
-       withThumbnail(ss) {
-         return this._object.thumbnail = ss, this
+       static Invert(FF) {
+         const cF = new zF;
+         return FF.invertToRef(cF), cF
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15879-L15881` → after: `L2400-L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2400-L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2400-L2403) · [Before (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15879-L15881)

```diff
-       withProperty(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this._object.pid = ss, this._object.id = ds, this
+       static RotationXToRef(FF, cF) {
+         const IF = Math.sin(FF),
+           KF = Math.cos(FF);
+         return zF.FromValuesToRef(1, 0, 0, 0, 0, KF, IF, 0, 0, -IF, KF, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15883-L15884` → after: `L2405-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2405-L2407) · [Before (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15883-L15884)

```diff
-       build() {
-         return this._object
+       static RotationY(FF) {
+         const cF = new zF;
+         return zF.RotationYToRef(FF, cF), cF
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15886-L15887` → after: `L2409-L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2409-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2409-L2412) · [Before (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15886-L15887)

```diff
-       reset(ss, ds) {
-         this._object = new UG(ss, ds)
+       static RotationYToRef(FF, cF) {
+         const IF = Math.sin(FF),
+           KF = Math.cos(FF);
+         return zF.FromValuesToRef(KF, 0, -IF, 0, 0, 1, 0, 0, IF, 0, KF, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15889-L15892` → after: `L2414-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2414-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2414-L2416) · [Before (L15889-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15889-L15892)

```diff
-     }
-     class kG extends QG {
-       constructor(ss) {
-         super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EG.model), this._object.content = new zG
+       static RotationZ(FF) {
+         const cF = new zF;
+         return zF.RotationZToRef(FF, cF), cF
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15894-L15895` → after: `L2418-L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2418-L2421) · [Before (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15894-L15895)

```diff
-       withComponent(ss, ds) {
-         return this._object.content.component.push(new aG(ss, ds)), this
+       static RotationZToRef(FF, cF) {
+         const IF = Math.sin(FF),
+           KF = Math.cos(FF);
+         return zF.FromValuesToRef(KF, IF, 0, 0, -IF, KF, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15897-L15900` → after: `L2423-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2423-L2425) · [Before (L15897-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15897-L15900)

```diff
-     }
-     class PG extends QG {
-       constructor(ss) {
-         super(ss, EG.model)
+       static RotationAxis(FF, cF) {
+         const IF = new zF;
+         return zF.RotationAxisToRef(FF, cF, IF), IF
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15902-L15903` → after: `L2427-L2433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2427-L2433) · [Before (L15902-L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15902-L15903)

```diff
-       withPostProcessHandlers(ss, ds) {
-         return this._vh = ss, this._th = ds, this
+       static RotationAxisToRef(FF, cF, IF) {
+         const KF = Math.sin(-cF),
+           sF = Math.cos(-cF),
+           AF = 1 - sF;
+         FF = FF.normalizeToRef(BF.vY[0]);
+         const uF = IF._m;
+         return uF[0] = FF._x * FF._x * AF + sF, uF[1] = FF._x * FF._y * AF - FF._z * KF, uF[2] = FF._x * FF._z * AF + FF._y * KF, uF[3] = 0, uF[4] = FF._y * FF._x * AF + FF._z * KF, uF[5] = FF._y * FF._y * AF + sF, uF[6] = FF._y * FF._z * AF - FF._x * KF, uF[7] = 0, uF[8] = FF._z … [truncated]
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15905-L15906` → after: `L2435-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2435-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2435-L2445) · [Before (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15905-L15906)

```diff
-       withData(ss) {
-         return this._object.content = this._buildMesh(ss), this
+       static RotationAlignToRef(FF, cF, IF) {
+         let sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const AF = kF.Dot(cF, FF),
+           uF = IF._m;
+         if (AF < -1 + KF.b) uF[0] = -1, uF[1] = 0, uF[2] = 0, uF[3] = 0, uF[4] = 0, uF[5] = sF ? 1 : -1, uF[6] = 0, uF[7] = 0, uF[8] = 0, uF[9] = 0, uF[10] = sF ? -1 : 1, uF[11] = 0;
+         else {
+           const IF = kF.Cross(cF, FF),
+             KF = 1 / (1 + AF);
+           uF[0] = IF._x * IF._x * KF + AF, uF[1] = IF._y * IF._x * KF - IF._z, uF[2] = IF._z * IF._x * KF + IF._y, uF[3] = 0, uF[4] = IF._x * IF._y * KF + IF._z, uF[5] = IF._y * IF._y * KF + AF, uF[6] = IF._z * IF._y * KF - IF._x, uF[7] = 0, uF[8] = IF._x * IF._z * KF - IF._y, uF … [truncated]
+         }
+         return uF[12] = 0, uF[13] = 0, uF[14] = 0, uF[15] = 1, IF.markAsUpdated(), IF
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15908-L15909` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2447-L2449) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15908-L15909)

```diff
-       withMaterial(ss, ds) {
-         return this._object.pid = ss, this._object.pindex = ds, this
+       static RotationYawPitchRoll(FF, cF, IF) {
+         const KF = new zF;
+         return zF.RotationYawPitchRollToRef(FF, cF, IF, KF), KF
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15911-L15914` → after: `L2451-L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2451-L2452) · [Before (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15911-L15914)

```diff
-       _buildMesh(ss) {
-         const ds = this._buildVertices(ss.positions),
-           xs = this._buildTriangle(ss.indices);
-         return new TG(ds, xs)
+       static RotationYawPitchRollToRef(FF, cF, IF, KF) {
+         return YF.RotationYawPitchRollToRef(FF, cF, IF, BF.Quaternion[0]), BF.Quaternion[0].toRotationMatrix(KF), KF
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15916` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2454) · [Before (L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15916)

```diff
-       _buildVertices(ss) {
+       static Scaling(FF, cF, IF) {
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15918-L15926` → after: `L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2456) · [Before (L15918-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15918-L15926)

```diff
-         if (ss)
-           for (let xs = 0; xs < ss.length;) {
-             const fs = ss[xs++],
-               Bs = ss[xs++],
-               Gs = ss[xs++];
-             let Ys = new ZG(fs, Bs, Gs);
-             this._vh && (Ys = this._vh(Ys)), ds.vertex.push(Ys)
-           }
-         return ds
+         return zF.ScalingToRef(FF, cF, IF, KF), KF
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15928` → after: `L2458-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2458-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2458-L2461) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15928)

```diff
-       _buildTriangle(ss) {
+       static ScalingToRef(FF, cF, IF, KF) {
+         return zF.FromValuesToRef(FF, 0, 0, 0, 0, cF, 0, 0, 0, 0, IF, 0, 0, 0, 0, 1, KF), KF._updateIdentityStatus(1 === FF && 1 === cF && 1 === IF), KF
+       }
+       static Translation(FF, cF, IF) {
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15930-L15938` → after: `L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2463) · [Before (L15930-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15930-L15938)

```diff
-         if (ss)
-           for (let xs = 0; xs < ss.length;) {
-             const fs = ss[xs++],
-               Bs = ss[xs++],
-               Gs = ss[xs++];
-             let Ys = new AG(fs, Bs, Gs);
-             this._th && (Ys = this._th(Ys)), ds.triangle.push(Ys)
-           }
-         return ds
+         return zF.TranslationToRef(FF, cF, IF, KF), KF
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15940-L15943` → after: `L2465-L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2465-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2465-L2466) · [Before (L15940-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15940-L15943)

```diff
-     }
-     class nG {
-       constructor(ss) {
-         this._m = new lG(ss)
+       static TranslationToRef(FF, cF, IF, KF) {
+         return zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF, cF, IF, 1, KF), KF._updateIdentityStatus(0 === FF && 0 === cF && 0 === IF), KF
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15945-L15948` → after: `L2468-L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2468-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2468-L2470) · [Before (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15945-L15948)

```diff
-       withColor(ss, ds) {
-         this._m.base = this._m.base ?? [];
-         let xs = this._m.base.find((ds => ds.name.toLowerCase() === ss.toLowerCase()));
-         return xs ? (xs.displaycolor = this._rgbaToHex(ds), this) : (xs = new oG(ss, this._rgbaToHex(ds)), this._m.base.push(xs), this)
+       static Lerp(FF, cF, IF) {
+         const KF = new zF;
+         return zF.LerpToRef(FF, cF, IF, KF), KF
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15950-L15951` → after: `L2472-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2472-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2472-L2477) · [Before (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15950-L15951)

```diff
-       build() {
-         return this._m
+       static LerpToRef(FF, cF, IF, KF) {
+         const sF = KF._m,
+           AF = FF.m,
+           uF = cF.m;
+         for (let iF = 0; iF < 16; iF++) sF[iF] = AF[iF] * (1 - IF) + uF[iF] * IF;
+         return KF.markAsUpdated(), KF
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15953-L15961` → after: `L2479-L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2479-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2479-L2533) · [Before (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15953-L15961)

```diff
-       _rgbaToHex(ss) {
-         const ds = ss => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ss, 1 / 2.2)))),
-           xs = ds(ss.r).toString(16).padStart(2, "0").toUpperCase(),
-           fs = ds(ss.g).toString(16).padStart(2, "0").toUpperCase(),
-           Bs = ds(ss.b).toString(16).padStart(2, "0").toUpperCase();
-         if ("number" === typeof ss.a) {
-           return `#${xs}${fs}${Bs}${Math.round(Math.min(255,Math.max(0,255*ss.a))).toString(16).padStart(2,"0").toUpperCase()}`
-         }
-         return `#${xs}${fs}${Bs}`
+       static DecomposeLerp(FF, cF, IF) {
+         const KF = new zF;
+         return zF.DecomposeLerpToRef(FF, cF, IF, KF), KF
+       }
+       static DecomposeLerpToRef(FF, cF, IF, KF) {
+         const sF = BF.vY[0],
+           AF = BF.Quaternion[0],
+           uF = BF.vY[1];
+         FF.decompose(sF, AF, uF);
+         const iF = BF.vY[2],
+           bF = BF.Quaternion[1],
+           oF = BF.vY[3];
+         cF.decompose(iF, bF, oF);
+         const rF = BF.vY[4];
+         kF.LerpToRef(sF, iF, IF, rF);
+         const GF = BF.Quaternion[2];
+ ... (39 more added lines; see GitHub link above)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15963-L15966` → after: `L2535-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2535-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2535-L2543) · [Before (L15963-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15963-L15966)

```diff
-     }
-     class MG {
-       constructor() {
-         this._model = new WG, this._objects = new Map
+       static LookDirectionLHToRef(FF, cF, IF) {
+         const KF = BF.vY[0];
+         KF.vy(FF), KF.scaleInPlace(-1);
+         const sF = BF.vY[1];
+         return kF.CrossToRef(cF, KF, sF), zF.FromValuesToRef(sF._x, sF._y, sF._z, 0, cF._x, cF._y, cF._z, 0, KF._x, KF._y, KF._z, 0, 0, 0, 0, 1, IF), IF
+       }
+       static LookDirectionRH(FF, cF) {
+         const IF = new zF;
+         return zF.LookDirectionRHToRef(FF, cF, IF), IF
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15968-L15969` → after: `L2545-L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2545-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2545-L2547) · [Before (L15968-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15968-L15969)

```diff
-       withMetaData(ss, ds, xs, fs) {
-         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new cG(ss, ds, xs, fs)), this
+       static LookDirectionRHToRef(FF, cF, IF) {
+         const KF = BF.vY[2];
+         return kF.CrossToRef(cF, FF, KF), zF.FromValuesToRef(KF._x, KF._y, KF._z, 0, cF._x, cF._y, cF._z, 0, FF._x, FF._y, FF._z, 0, 0, 0, 0, 1, IF), IF
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15971-L15972` → after: `L2549-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2549-L2551) · [Before (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15971-L15972)

```diff
-       withMaterial(ss) {
-         return ss instanceof nG && (ss = ss.build()), ss && (this._model.resources = this._model.resources ?? new vG, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ss)), this
+       static OrthoLH(FF, cF, IF, KF, sF) {
+         const AF = new zF;
+         return zF.OrthoLHToRef(FF, cF, IF, KF, AF, sF), AF
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15974-L15975` → after: `L2553-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2553-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2553-L2558) · [Before (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15974-L15975)

```diff
-       withMesh(ss) {
-         return ss instanceof PG && (ss = ss.build()), this._model.resources = this._model.resources ?? new vG, this._model.resources.object.push(ss), this
+       static OrthoLHToRef(FF, cF, IF, KF, sF, AF) {
+         const uF = 2 / FF,
+           iF = 2 / cF,
+           bF = 2 / (KF - IF),
+           oF = -(KF + IF) / (KF - IF);
+         return zF.FromValuesToRef(uF, 0, 0, 0, 0, iF, 0, 0, 0, 0, bF, 0, 0, 0, oF, 1, sF), AF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(1 === uF && 1 === iF && 1 === bF && 0 === oF), sF
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15977-L15978` → after: `L2560-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2560-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2560-L2580) · [Before (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15977-L15978)

```diff
-       withComponents(ss) {
-         return ss instanceof kG && (ss = ss.build()), this._model.resources = this._model.resources ?? new vG, this._model.resources.object.push(ss), this
+       static OrthoOffCenterLH(FF, cF, IF, KF, sF, AF, uF) {
+         const iF = new zF;
+         return zF.OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, iF, uF), iF
+       }
+       static OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF) {
+         const bF = 2 / (cF - FF),
+           oF = 2 / (KF - IF),
+           rF = 2 / (AF - sF),
+           GF = -(AF + sF) / (AF - sF),
+           kF = (FF + cF) / (FF - cF),
+           QF = (KF + IF) / (IF - KF);
+         return zF.FromValuesToRef(bF, 0, 0, 0, 0, oF, 0, 0, 0, 0, rF, 0, kF, QF, GF, 1, uF), iF && uF.multiplyToRef(SF, uF), uF.markAsUpdated(), uF
+       }
+       static ObliqueOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
+         const GF = -uF * Math.cos(iF),
+           kF = -uF * Math.sin(iF);
+ ... (5 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15980-L15981` → after: `L2582-L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2582-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2582-L2583) · [Before (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15980-L15981)

```diff
-       withBuild(ss, ds, xs) {
-         return this._model.build = this._model.build ?? new mG, this._model.build.item?.push(new IG(ss, ds, xs)), this
+       static OrthoOffCenterRHToRef(FF, cF, IF, KF, sF, AF, uF, iF) {
+         return zF.OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF), uF._m[10] *= -1, uF
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L15983-L15984` → after: `L2585-L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2585-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/290.js#L2585-L2588) · [Before (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/290.js#L15983-L15984)

```diff
-       withUnit(ss) {
-         return this._model.unit = ss, this
+       static ObliqueOffCenterRHToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
+         const GF = uF * Math.cos(iF),
+           kF = uF * Math.sin(iF);
+         return zF.TranslationToRef(0, 0, bF, BF.Matrix[1]), zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, GF, kF, 1, 0, 0, 0, 0, 1, BF.Matrix[0]), BF.Matrix[1].multiplyToRef(BF.Matrix[0], BF.Matrix[0]), zF.TranslationToRef(0, 0, -bF, BF.Matrix[1]), BF.Matrix[0].multiplyToRef(BF.Matr … [truncated]
```
