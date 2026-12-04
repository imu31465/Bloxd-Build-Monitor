# Changed — Bundle Modifications Report (Part 039 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `39 / 235` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (4627 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 3402. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23358` → after: `L23242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23242) · [Before (L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23358)

```diff
-             sF = Qc - kc;
+             as = OM - BM;
```

#### 3403. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23360-L23361` → after: `L23244-L23245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23244-L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23244-L23245) · [Before (L23360-L23361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23360-L23361)

```diff
-           const bF = aF.d.clamp(KF / sF, 0, 1),
-             rF = aF.d.lerp(null !== (VF = AF) && void 0 !== VF ? VF : rc, Gc, bF);
+           const vs = ns.e.clamp(Ps / as, 0, 1),
+             zs = ns.e.lerp(null !== (Gs = Ys) && void 0 !== Gs ? Gs : dM, oM, vs);
```

#### 3404. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23363-L23364` → after: `L23247-L23248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23247-L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23247-L23248) · [Before (L23363-L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23363-L23364)

```diff
-           const GF = (0, oF.applyHeldLightTint)(FF, cF.TE, IF, UF);
-           UF[0] = Math.max(GF[0], AF), UF[1] = Math.max(GF[1], AF), UF[2] = Math.max(GF[2], AF), UF[3] = Math.max(GF[3], AF), (0, iF.l)(cF._lightState, UF)
+           const Xs = (0, Fs.applyHeldLightTint)(ss, Ms.KV, qs, ys);
+           ys[0] = Math.max(Xs[0], Ys), ys[1] = Math.max(Xs[1], Ys), ys[2] = Math.max(Xs[2], Ys), ys[3] = Math.max(Xs[3], Ys), (0, gs.m)(Ms._lightState, ys)
```

#### 3405. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23378` → after: `L23262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23262) · [Before (L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23378)

```diff
-           uA: null,
+           MY: null,
```

#### 3406. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23410-L23411` → after: `L23294-L23295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23294-L23295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23294-L23295) · [Before (L23410-L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23410-L23411)

```diff
-         PD: function(cF, IF) {
-           IF.effects = {}, gF.add(IF), IF._lightId = `nt_${cF}`, IF._visibilityCombinator = new VF.d((cF => {
+         WE: function(Ms, qs) {
+           qs.effects = {}, ms.add(qs), qs._lightId = `nt_${Ms}`, qs._visibilityCombinator = new Gs.d((Ms => {
```

#### 3407. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23413-L23415` → after: `L23297-L23299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23297-L23299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23297-L23299) · [Before (L23413-L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23413-L23415)

```diff
-             const KF = FF.dD.hsF(IF.TE);
-             KF ? KF.meshEnabledCombinator.forceUpdate() : (0, PF.n)(FF, IF.planeEId, cF)
-           })), IF.entityMeshScalingSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|meshScaling`, (FF => {
+             const Ps = ss.pE.JYs(qs.KV);
+             Ps ? Ps.meshEnabledCombinator.forceUpdate() : (0, ks.r)(ss, qs.planeEId, Ms)
+           })), qs.entityMeshScalingSub = zs.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms}|meshScaling`, (ss => {
```

#### 3408. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23417` → after: `L23301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23301) · [Before (L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23417)

```diff
-           })), IF.nameTagInfoSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|nameTagInfo`, (FF => {
+           })), qs.nameTagInfoSub = zs.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms}|nameTagInfo`, (ss => {
```

#### 3409. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23419` → after: `L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23303) · [Before (L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23419)

```diff
-           })), IF.priorityNametagSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|hasPriorityNametag`, (FF => {
+           })), qs.priorityNametagSub = zs.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms}|hasPriorityNametag`, (ss => {
```

#### 3410. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23421` → after: `L23305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23305) · [Before (L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23421)

```diff
-           })), IF.rankUpdateSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|ranks`, (FF => {
+           })), qs.rankUpdateSub = zs.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms}|ranks`, (ss => {
```

#### 3411. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23423` → after: `L23307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23307) · [Before (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23423)

```diff
-           })), IF.hideNameSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|hideNameSeed`, (FF => {
+           })), qs.hideNameSub = zs.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms}|hideNameSeed`, (ss => {
```

#### 3412. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23425` → after: `L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23309) · [Before (L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23425)

```diff
-           })), IF.nameChangedSub = rF.k.subscribe(`entityNameChanged|${cF}`, (() => {
+           })), qs.nameChangedSub = zs.l.subscribe(`entityNameChanged|${Ms}`, (() => {
```

#### 3413. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23427` → after: `L23311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23311) · [Before (L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23427)

```diff
-           })), IF.nameColourSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|nameColour`, (FF => {
+           })), qs.nameColourSub = zs.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms}|nameColour`, (ss => {
```

#### 3414. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23429` → after: `L23313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23313) · [Before (L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23429)

```diff
-           })), IF.effectInfoSub = rF.k.subscribe("EffectUpdate", (FF => {
+           })), qs.effectInfoSub = zs.l.subscribe("EffectUpdate", (ss => {
```

#### 3415. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23431-L23432` → after: `L23315-L23316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23315-L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23315-L23316) · [Before (L23431-L23432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23431-L23432)

```diff
-             (null === (KF = FF.showInNametag) || void 0 === KF || KF) && (0, JF.b)(FF.LF) === cF && zc(IF, FF)
-           })), IF.removeEffectSub = rF.k.subscribe("RemoveEffect", (FF => {
+             (null === (Ps = ss.showInNametag) || void 0 === Ps || Ps) && (0, Ds.e)(ss.Is) === Ms && iM(qs, ss)
+           })), qs.removeEffectSub = zs.l.subscribe("RemoveEffect", (ss => {
```

#### 3416. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23434-L23435` → after: `L23318-L23319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23318-L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23318-L23319) · [Before (L23434-L23435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23434-L23435)

```diff
-             (0, JF.b)(FF.LF) === cF && (clearTimeout(null === (KF = IF.effects[FF.name]) || void 0 === KF ? void 0 : KF.timeout), delete IF.effects[FF.name], bc(IF))
-           })), IF.leaveGameSub = rF.k.subscribe("leaveGame", (() => {
+             (0, Ds.e)(ss.Is) === Ms && (clearTimeout(null === (Ps = qs.effects[ss.name]) || void 0 === Ps ? void 0 : Ps.timeout), delete qs.effects[ss.name], zM(qs))
+           })), qs.leaveGameSub = zs.l.subscribe("leaveGame", (() => {
```

#### 3417. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23438` → after: `L23322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23322) · [Before (L23438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23438)

```diff
-           })), IF.lifeformHurtSub = rF.k.subscribe("lifeformHurt", (FF => {
+           })), qs.lifeformHurtSub = zs.l.subscribe("lifeformHurt", (ss => {
```

#### 3418. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23441` → after: `L23325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23325) · [Before (L23441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23441)

```diff
-               uA: sF
+               MY: as
```

#### 3419. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23443` → after: `L23327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23327) · [Before (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23443)

```diff
-             (0, JF.b)(KF) === cF && (clearTimeout(IF.healthTimeout), IF.healthTimeout = setTimeout((() => {
+             (0, Ds.e)(Ps) === Ms && (clearTimeout(qs.healthTimeout), qs.healthTimeout = setTimeout((() => {
```

#### 3420. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23445-L23446` → after: `L23329-L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23329-L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23329-L23330) · [Before (L23445-L23446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23445-L23446)

```diff
-             }), 2e3), IF.uA = sF, bc(IF))
-           })), IF.lifeformHealthChangedSub = rF.k.subscribe("lifeformHealthChanged", (KF => {
+             }), 2e3), qs.MY = as, zM(qs))
+           })), qs.lifeformHealthChangedSub = zs.l.subscribe("lifeformHealthChanged", (Ps => {
```

#### 3421. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23448-L23450` → after: `L23332-L23334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23332-L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23332-L23334) · [Before (L23448-L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23448-L23450)

```diff
-               eId: sF,
-               qA: AF,
-               PA: uF
+               eId: as,
+               EY: Ys,
+               cY: bs
```

#### 3422. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23452` → after: `L23336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23336) · [Before (L23452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23452)

```diff
-             if ((0, JF.b)(sF) !== cF || null === uF) return;
+             if ((0, Ds.e)(as) !== Ms || null === bs) return;
```

#### 3423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23455-L23456` → after: `L23339-L23340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23339-L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23339-L23340) · [Before (L23455-L23456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23455-L23456)

```diff
-             }), 2e3)), IF.uA = uF, FF.bloxd.client.gameRecorder.recordLifeformHealth(sF, AF, uF), bc(IF)
-           })), IF.hideNametagSub = rF.k.subscribe("appManagerUpdated|areNametagsHidden", (FF => {
+             }), 2e3)), qs.MY = bs, ss.bloxd.client.gameRecorder.recordLifeformHealth(as, Ys, bs), zM(qs)
+           })), qs.hideNametagSub = zs.l.subscribe("appManagerUpdated|areNametagsHidden", (ss => {
```

#### 3424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23460-L23462` → after: `L23344-L23346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23344-L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23344-L23346) · [Before (L23460-L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23460-L23462)

```diff
-             var FF, cF, KF, sF;
-             (null !== (FF = IF.nameTagInfo) && void 0 !== FF && null !== (cF = FF.content) && void 0 !== cF && cF.some(kF.Db) || null !== (KF = IF.nameTagInfo) && void 0 !== KF && null !== (sF = KF.subtitle) && void 0 !== sF && sF.some(kF.Db)) && bc(IF)
-           })), IF._visibilityCombinator.setBooleanType("nametagEnabled", !qF.c.get("areNametagsHidden"));
+             var ss, Ms, Ps, as;
+             (null !== (ss = qs.nameTagInfo) && void 0 !== ss && null !== (Ms = ss.content) && void 0 !== Ms && Ms.some(ds.Bb) || null !== (Ps = qs.nameTagInfo) && void 0 !== Ps && null !== (as = Ps.subtitle) && void 0 !== as && as.some(ds.Bb)) && zM(qs)
+           })), qs._visibilityCombinator.setBooleanType("nametagEnabled", !Is.d.get("areNametagsHidden"));
```

#### 3425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23464` → after: `L23348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23348) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23464)

```diff
-           IF.uA = KF.getHealthFrac(cF);
+           qs.MY = Ps.getHealthFrac(Ms);
```

#### 3426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23466-L23467` → after: `L23350-L23351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23350-L23351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23350-L23351) · [Before (L23466-L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23466-L23467)

```diff
-             var sF;
-             (null === (sF = AF.showInNametag) || void 0 === sF || sF) && zc(IF, {
+             var as;
+             (null === (as = Ys.showInNametag) || void 0 === as || as) && iM(qs, {
```

#### 3427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23474` → after: `L23358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23358) · [Before (L23474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23474)

```diff
-           FF.lN in FF.cJ && cF in FF.cJ[FF.lN] && ("nameTagInfo" in FF.cJ[FF.lN][cF] && (IF.nameTagInfo = FF.cJ[FF.lN][cF].nameTagInfo), "nameColour" in FF.cJ[FF.lN][cF] && (IF.nameColour = FF.cJ[FF.lN][cF].nameColour)), bc(IF)
+           ss.iN in ss.hJ && Ms in ss.hJ[ss.iN] && ("nameTagInfo" in ss.hJ[ss.iN][Ms] && (qs.nameTagInfo = ss.hJ[ss.iN][Ms].nameTagInfo), "nameColour" in ss.hJ[ss.iN][Ms] && (qs.nameColour = ss.hJ[ss.iN][Ms].nameColour)), zM(qs)
```

#### 3428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23479` → after: `L23363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23363) · [Before (L23479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23479)

```diff
-             const FF = oc(IF.TE);
+             const ss = XM(qs.KV);
```

#### 3429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23485` → after: `L23369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23369) · [Before (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23485)

```diff
-             Yc(IF.TE) && NF(IF) && bc(IF)
+             JM(qs.KV) && Vs(qs) && zM(qs)
```

#### 3430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23488` → after: `L23372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23372) · [Before (L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23488)

```diff
-         lD: function(FF, cF) {
+         TE: function(ss, Ms) {
```

#### 3431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23491` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23375) · [Before (L23491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23491)

```diff
-         jU: function(FF, cF) {
+         Gy: function(ss, Ms) {
```

#### 3432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23493` → after: `L23377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23377) · [Before (L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23493)

```diff
-           Fc(cF), gF.delete(cF), EF.delete(cF.TE), rF.k.unsubscribe(cF.entityMeshScalingSub), rF.k.unsubscribe(cF.nameTagInfoSub), rF.k.unsubscribe(cF.priorityNametagSub), rF.k.unsubscribe(cF.rankUpdateSub), rF.k.unsubscribe(cF.hideNameSub), rF.k.unsubscribe(cF.nameChangedSub), r … [truncated]
+           qM(Ms), ms.delete(Ms), rs.delete(Ms.KV), zs.l.unsubscribe(Ms.entityMeshScalingSub), zs.l.unsubscribe(Ms.nameTagInfoSub), zs.l.unsubscribe(Ms.priorityNametagSub), zs.l.unsubscribe(Ms.rankUpdateSub), zs.l.unsubscribe(Ms.hideNameSub), zs.l.unsubscribe(Ms.nameChangedSub), z … [truncated]
```

#### 3433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23499-L23502` → after: `L23383-L23386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23383-L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23383-L23386) · [Before (L23499-L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23499-L23502)

```diff
-     const yF = sF().create(),
-       lF = sF().create(),
-       HF = sF().create(),
-       OF = sF().create(),
+     const ls = as().create(),
+       As = as().create(),
+       fs = as().create(),
+       Rs = as().create(),
```

#### 3434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23505` → after: `L23389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23389) · [Before (L23505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23505)

```diff
-   41918: (FF, cF, IF) => {
+   41994: (ss, Ms, qs) => {
```

#### 3435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23509-L23511` → after: `L23393-L23395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23393-L23395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23393-L23395) · [Before (L23509-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23509-L23511)

```diff
-     var KF = IF(40889),
-       sF = IF(40522),
-       AF = IF(40360),
+     var Ps = qs(40940),
+       as = qs(40532),
+       Ys = qs(40364),
```

#### 3436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23514-L23516` → after: `L23398-L23400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23398-L23400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23398-L23400) · [Before (L23514-L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23514-L23516)

```diff
-       bF = IF(40623),
-       oF = IF(40225);
-     const rF = IF(41926).c,
+       vs = qs(40659),
+       Fs = qs(40234);
+     const zs = qs(41997).c,
```

#### 3437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23521-L23522` → after: `L23405-L23406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23405-L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23405-L23406) · [Before (L23521-L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23521-L23522)

```diff
-       const cF = FF.UG.vN(),
-         IF = (0, KF.r)(FF.UG, "phBox", (0, sF.d)({
+       const Ms = ss.OX.kN(),
+         qs = (0, Ps.n)(ss.OX, "phBox", (0, as.b)({
```

#### 3438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23527` → after: `L23411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23411) · [Before (L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23527)

```diff
-       IF.material = (0, oF.e)({
+       qs.material = (0, Fs.b)({
```

#### 3439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23529` → after: `L23413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23413) · [Before (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23529)

```diff
-         bB: cF,
+         mO: Ms,
```

#### 3440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23537` → after: `L23421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23421) · [Before (L23537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23537)

```diff
-       }).mirror, IF.visibility = .5, IF.pR(!1);
+       }).mirror, qs.visibility = .5, qs.WU(!1);
```

#### 3441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23547-L23549` → after: `L23431-L23433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23431-L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23431-L23433) · [Before (L23547-L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23547-L23549)

```diff
-         PD: function(cF, KF) {
-           var sF;
-           KF.instance = IF.createInstance(`mesh overlay ${cF}`), FF.UG.kB(KF.instance, !1, null), KF.lastFlash = Date.now(), null === (sF = FF.dD.hsF(cF)) || void 0 === sF || sF.meshEnabledCombinator.forceUpdate()
+         WE: function(Ms, Ps) {
+           var as;
+           Ps.instance = qs.createInstance(`mesh overlay ${Ms}`), ss.OX.PJ(Ps.instance, !1, null), Ps.lastFlash = Date.now(), null === (as = ss.pE.JYs(Ms)) || void 0 === as || as.meshEnabledCombinator.forceUpdate()
```

#### 3442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23551` → after: `L23435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23435) · [Before (L23551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23551)

```diff
-         jU: function(FF, cF) {
+         Gy: function(ss, Ms) {
```

#### 3443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23554` → after: `L23438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23438) · [Before (L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23554)

```diff
-         lD: function(cF, IF) {
+         TE: function(Ms, qs) {
```

#### 3444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23557-L23560` → after: `L23441-L23444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23441-L23444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23441-L23444) · [Before (L23557-L23560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23557-L23560)

```diff
-             const cF = (0, bF.getCaughtUpMeshRotation)(FF, uF.TE).renderRotation,
-               IF = FF.dD.fFF(uF.TE).ZFF;
-             var sF;
-             if (iF().set(YF, IF[0], IF[1] + rF.playerHitboxHeights.head / 2, IF[2] + .1), iF().RB(YF, YF, IF, cF[2]), iF().VB(YF, YF, IF, cF[0]), iF().tB(YF, YF, IF, cF[1]), (0, AF.r)(uF.instance, YF[0], YF[1], YF[2]), uF.instance.rotation.set(cF[0], cF[1], cF[2]), KF > uF.lastFl … [truncated]
+             const Ms = (0, vs.getCaughtUpMeshRotation)(ss, bs.KV).renderRotation,
+               qs = ss.pE.Iss(bs.KV).aMs;
+             var as;
+             if (gs().set(Bs, qs[0], qs[1] + zs.playerHitboxHeights.head / 2, qs[2] + .1), gs().oJ(Bs, Bs, qs, Ms[2]), gs().XJ(Bs, Bs, qs, Ms[0]), gs().dJ(Bs, Bs, qs, Ms[1]), (0, Ys.m)(bs.instance, Bs[0], Bs[1], Bs[2]), bs.instance.rotation.set(Ms[0], Ms[1], Ms[2]), Ps > bs.lastFl … [truncated]
```

#### 3445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23567` → after: `L23451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23451) · [Before (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23567)

```diff
-   41932: (FF, cF, IF) => {
+   42003: (ss, Ms, qs) => {
```

#### 3446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23571-L23572` → after: `L23455-L23456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23455-L23456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23455-L23456) · [Before (L23571-L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23571-L23572)

```diff
-     var KF = IF(1046),
-       sF = IF(40360);
+     var Ps = qs(1065),
+       as = qs(40364);
```

#### 3447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23583` → after: `L23467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23467) · [Before (L23583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23583)

```diff
-           ZI: null,
+           wq: null,
```

#### 3448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23587` → after: `L23471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23471) · [Before (L23587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23587)

```diff
-         PD: function(FF, cF) {
+         WE: function(ss, Ms) {
```

#### 3449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23590` → after: `L23474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23474) · [Before (L23590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23590)

```diff
-         jU: function(FF, cF) {
+         Gy: function(ss, Ms) {
```

#### 3450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23593` → after: `L23477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23477) · [Before (L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23593)

```diff
-         lD: function(cF, IF) {
+         TE: function(Ms, qs) {
```

#### 3451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23599` → after: `L23483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23483) · [Before (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23599)

```diff
-             const cF = null === KF.ZI ? 0 : rF(FF, FF.dD.fFF(KF.TE).CAF, KF.ZI);
+             const Ms = null === Ps.wq ? 0 : zs(ss, ss.pE.Iss(Ps.KV).Mbs, Ps.wq);
```

#### 3452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23601` → after: `L23485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23485) · [Before (L23601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23601)

```diff
-               for (let IF = 0; IF < AF; IF++) KF.meshes.push(kF(FF, KF.TE));
+               for (let qs = 0; qs < Ys; qs++) Ps.meshes.push(ds(ss, Ps.KV));
```

#### 3453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23603-L23604` → after: `L23487-L23488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23487-L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23487-L23488) · [Before (L23603-L23604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23603-L23604)

```diff
-               const sF = IF < cF;
-               sF && QF(FF, KF, IF, uF[IF], KF.ZI, iF[IF]), KF._shown[IF] !== sF && (KF._shown[IF] = sF, KF.meshes[IF].pR(sF))
+               const as = qs < Ms;
+               as && os(ss, Ps, qs, bs[qs], Ps.wq, gs[qs]), Ps._shown[qs] !== as && (Ps._shown[qs] = as, Ps.meshes[qs].WU(as))
```

#### 3454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23617-L23618` → after: `L23501-L23502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23501-L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23501-L23502) · [Before (L23617-L23618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23617-L23618)

```diff
-       const KF = FF.rQ;
-       let sF = 0;
+       const Ps = ss.Cd;
+       let as = 0;
```

#### 3455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23622` → after: `L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23506) · [Before (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23622)

```diff
-         GF(AF, cF, KF, bF, oF) || FF.NG.uFF(bF, IF, oF) || (uF[sF] = bF, iF[sF] = oF, sF++)
+         Xs(Ys, Ms, Ps, vs, Fs) || ss.ZX.dss(vs, qs, Fs) || (bs[as] = vs, gs[as] = Fs, as++)
```

#### 3456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23624` → after: `L23508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23508) · [Before (L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23624)

```diff
-       return sF
+       return as
```

#### 3457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23627` → after: `L23511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23511) · [Before (L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23627)

```diff
-     function GF(FF, cF, IF, KF, sF) {
+     function Xs(ss, Ms, qs, Ps, as) {
```

#### 3458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23629` → after: `L23513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23513) · [Before (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23629)

```diff
-         if (Math.floor(cF[AF % 2 === 0 ? 3 : 0] + IF[0]) === KF && Math.floor(cF[AF < 2 ? 2 : 5] + IF[2]) === sF) return !0;
+         if (Math.floor(Ms[Ys % 2 === 0 ? 3 : 0] + qs[0]) === Ps && Math.floor(Ms[Ys < 2 ? 2 : 5] + qs[2]) === as) return !0;
```

#### 3459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23634-L23635` → after: `L23518-L23519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23518-L23519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23518-L23519) · [Before (L23634-L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23634-L23635)

```diff
-       const IF = FF.UG.qAF.createInstance(`floatingMesh_${cF}_${(0,KF.e)()}`);
-       return FF.UG.kB(IF), IF.pR(!1), IF
+       const qs = ss.OX.qbs.createInstance(`floatingMesh_${Ms}_${(0,Ps.f)()}`);
+       return ss.OX.PJ(qs), qs.WU(!1), qs
```

#### 3460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23639` → after: `L23523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23523) · [Before (L23639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23639)

```diff
-       const iF = FF.rQ,
+       const gs = ss.Cd,
```

#### 3461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23644` → after: `L23528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23528) · [Before (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23644)

```diff
-       GF[3 * IF] === bF && GF[3 * IF + 1] === oF && GF[3 * IF + 2] === rF || (GF[3 * IF] = bF, GF[3 * IF + 1] = oF, GF[3 * IF + 2] = rF, (0, sF.r)(cF.meshes[IF], bF, oF, rF))
+       Xs[3 * qs] === vs && Xs[3 * qs + 1] === Fs && Xs[3 * qs + 2] === zs || (Xs[3 * qs] = vs, Xs[3 * qs + 1] = Fs, Xs[3 * qs + 2] = zs, (0, as.m)(Ms.meshes[qs], vs, Fs, zs))
```

#### 3462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23647` → after: `L23531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23531) · [Before (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23647)

```diff
-   41935: (FF, cF, IF) => {
+   42008: (ss, Ms, qs) => {
```

#### 3463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23651-L23654` → after: `L23535-L23538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23535-L23538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23535-L23538) · [Before (L23651-L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23651-L23654)

```diff
-     var KF = IF(2331),
-       sF = IF(2694),
-       AF = IF(40609),
-       uF = IF(39724);
+     var Ps = qs(2402),
+       as = qs(2762),
+       Ys = qs(40639),
+       bs = qs(39661);
```

#### 3464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23673-L23674` → after: `L23557-L23558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23557-L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23557-L23558) · [Before (L23673-L23674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23673-L23674)

```diff
-         PD: function(cF, IF) {
-           const uF = [KF.b.subscribe("forcedCameraDirection", (cF => {
+         WE: function(Ms, qs) {
+           const bs = [Ps.d.subscribe("forcedCameraDirection", (Ms => {
```

#### 3465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23676-L23677` → after: `L23560-L23561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23560-L23561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23560-L23561) · [Before (L23676-L23677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23676-L23677)

```diff
-               if (FF.mV.forcedCameraDirectionTransitionMs <= 0 || null === cF) {
-                 if (null === cF) FF.camera.lFF = null, FF.camera.HFF = null;
+               if (ss.eZ.forcedCameraDirectionTransitionMs <= 0 || null === Ms) {
+                 if (null === Ms) ss.camera.jss = null, ss.camera.mss = null;
```

#### 3466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23680-L23681` → after: `L23564-L23565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23564-L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23564-L23565) · [Before (L23680-L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23680-L23681)

```diff
-                     tG: IF,
-                     FAF: KF
+                     wz: qs,
+                     SYs: Ps
```

#### 3467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23683` → after: `L23567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23567) · [Before (L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23683)

```diff
-                   FF.camera.lFF = KF, FF.camera.HFF = IF
+                   ss.camera.jss = Ps, ss.camera.mss = qs
```

#### 3468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23693-L23694` → after: `L23577-L23578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23577-L23578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23577-L23578) · [Before (L23693-L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23693-L23694)

```diff
-                 tG: sF,
-                 FAF: uF
+                 wz: as,
+                 SYs: bs
```

#### 3469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23698` → after: `L23582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23582) · [Before (L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23698)

```diff
-                 heading: GF(KF.heading, sF)
+                 heading: Xs(Ps.heading, as)
```

#### 3470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23701` → after: `L23585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23585) · [Before (L23701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23701)

```diff
-               IF.directionTransitionStart = iF, IF.directionTransitionEnd = iF + FF.mV.forcedCameraDirectionTransitionMs, FF.camera.lFF = KF.pitch, FF.camera.HFF = KF.heading
+               qs.directionTransitionStart = gs, qs.directionTransitionEnd = gs + ss.eZ.forcedCameraDirectionTransitionMs, ss.camera.jss = Ps.pitch, ss.camera.mss = Ps.heading
```

#### 3471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23703` → after: `L23587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23587) · [Before (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23703)

```diff
-           })), KF.b.subscribe("cameraRoll", (cF => {
+           })), Ps.d.subscribe("cameraRoll", (Ms => {
```

#### 3472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23705-L23706` → after: `L23589-L23590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23589-L23590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23589-L23590) · [Before (L23705-L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23705-L23706)

```diff
-               if (FF.mV.cameraRollTransitionMs <= 0) return FF.camera.CG = cF, IF.rollTransitionFrom = null, IF.rollTransitionTo = null, IF.rollTransitionStart = null, void(IF.rollTransitionEnd = null);
-               IF.rollTransitionFrom = FF.camera.CG, IF.rollTransitionTo = cF;
+               if (ss.eZ.cameraRollTransitionMs <= 0) return ss.camera.PX = Ms, qs.rollTransitionFrom = null, qs.rollTransitionTo = null, qs.rollTransitionStart = null, void(qs.rollTransitionEnd = null);
+               qs.rollTransitionFrom = ss.camera.PX, qs.rollTransitionTo = Ms;
```

#### 3473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23708` → after: `L23592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23592) · [Before (L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23708)

```diff
-               IF.rollTransitionStart = KF, IF.rollTransitionEnd = KF + FF.mV.cameraRollTransitionMs
+               qs.rollTransitionStart = Ps, qs.rollTransitionEnd = Ps + ss.eZ.cameraRollTransitionMs
```

#### 3474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23710` → after: `L23594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23594) · [Before (L23710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23710)

```diff
-           })), KF.b.subscribe("forcedCameraDirectionTransitionMs", (FF => {
+           })), Ps.d.subscribe("forcedCameraDirectionTransitionMs", (ss => {
```

#### 3475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23714-L23715` → after: `L23598-L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23598-L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23598-L23599) · [Before (L23714-L23715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23714-L23715)

```diff
-                 sF = Math.min(1, (cF - IF.directionTransitionStart) / KF);
-               sF < 1 && (IF.directionTransitionEnd = cF + (1 - sF) * FF)
+                 as = Math.min(1, (Ms - qs.directionTransitionStart) / Ps);
+               as < 1 && (qs.directionTransitionEnd = Ms + (1 - as) * ss)
```

#### 3476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23717` → after: `L23601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23601) · [Before (L23717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23717)

```diff
-           })), KF.b.subscribe("cameraRollTransitionMs", (FF => {
+           })), Ps.d.subscribe("cameraRollTransitionMs", (ss => {
```

#### 3477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23721-L23722` → after: `L23605-L23606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23605-L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23605-L23606) · [Before (L23721-L23722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23721-L23722)

```diff
-                 sF = Math.min(1, (cF - IF.rollTransitionStart) / KF);
-               sF < 1 && (IF.rollTransitionEnd = cF + (1 - sF) * FF)
+                 as = Math.min(1, (Ms - qs.rollTransitionStart) / Ps);
+               as < 1 && (qs.rollTransitionEnd = Ms + (1 - as) * ss)
```

#### 3478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23724` → after: `L23608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23608) · [Before (L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23724)

```diff
-           })), KF.b.subscribe("cameraRotationOffset", (FF => {
+           })), Ps.d.subscribe("cameraRotationOffset", (ss => {
```

#### 3479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23726` → after: `L23610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23610) · [Before (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23726)

```diff
-           })), KF.b.subscribe("cameraPositionOffset", (FF => {
+           })), Ps.d.subscribe("cameraPositionOffset", (ss => {
```

#### 3480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23739-L23740` → after: `L23623-L23624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23623-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23623-L23624) · [Before (L23739-L23740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23739-L23740)

```diff
-           }, oF(FF.mV.cameraRotationOffset), rF(FF.mV.cameraPositionOffset), (0, sF.onGameReset)((() => {
-             FF.camera.lFF = null, FF.camera.HFF = null, FF.camera.CG = 0, oF(iF), rF(bF), IF.directionTransitionFrom = null, IF.directionTransitionTo = null, IF.directionTransitionStart = null, IF.directionTransitionEnd = null, IF.rollTransitionFrom = null, IF.rollTransitionTo =  … [truncated]
+           }, Fs(ss.eZ.cameraRotationOffset), zs(ss.eZ.cameraPositionOffset), (0, as.onGameReset)((() => {
+             ss.camera.jss = null, ss.camera.mss = null, ss.camera.PX = 0, Fs(gs), zs(vs), qs.directionTransitionFrom = null, qs.directionTransitionTo = null, qs.directionTransitionStart = null, qs.directionTransitionEnd = null, qs.rollTransitionFrom = null, qs.rollTransitionTo =  … [truncated]
```

#### 3481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23743` → after: `L23627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23627) · [Before (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23743)

```diff
-         jU: function(FF, cF) {
+         Gy: function(ss, Ms) {
```

#### 3482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23746` → after: `L23630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23630) · [Before (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23746)

```diff
-         lD: function(cF, IF) {
+         TE: function(Ms, qs) {
```

#### 3483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23749` → after: `L23633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23633) · [Before (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23749)

```diff
-             sF = performance.now();
+             as = performance.now();
```

#### 3484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23753-L23755` → after: `L23637-L23639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23637-L23639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23637-L23639) · [Before (L23753-L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23753-L23755)

```diff
-               AF = Math.min(1, (sF - KF.directionTransitionStart) / (KF.directionTransitionEnd - KF.directionTransitionStart)),
-               iF = (0, uF.p)(AF);
-             AF >= 1 ? (FF.camera.lFF = IF.pitch, FF.camera.HFF = rF(IF.heading), KF.directionTransitionFrom = null, KF.directionTransitionTo = null, KF.directionTransitionStart = null, KF.directionTransitionEnd = null) : (FF.camera.lFF = cF.pitch + (IF.pitch - cF.pitch) * iF, FF. … [truncated]
+               Ys = Math.min(1, (as - Ps.directionTransitionStart) / (Ps.directionTransitionEnd - Ps.directionTransitionStart)),
+               gs = (0, bs.r)(Ys);
+             Ys >= 1 ? (ss.camera.jss = qs.pitch, ss.camera.mss = zs(qs.heading), Ps.directionTransitionFrom = null, Ps.directionTransitionTo = null, Ps.directionTransitionStart = null, Ps.directionTransitionEnd = null) : (ss.camera.jss = Ms.pitch + (qs.pitch - Ms.pitch) * gs, ss. … [truncated]
```

#### 3485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23758-L23760` → after: `L23642-L23644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23642-L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23642-L23644) · [Before (L23758-L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23758-L23760)

```diff
-             const cF = Math.min(1, (sF - KF.rollTransitionStart) / (KF.rollTransitionEnd - KF.rollTransitionStart)),
-               IF = (0, uF.p)(cF);
-             cF >= 1 ? (FF.camera.CG = KF.rollTransitionTo, KF.rollTransitionFrom = null, KF.rollTransitionTo = null, KF.rollTransitionStart = null, KF.rollTransitionEnd = null) : FF.camera.CG = KF.rollTransitionFrom + (KF.rollTransitionTo - KF.rollTransitionFrom) * IF
+             const Ms = Math.min(1, (as - Ps.rollTransitionStart) / (Ps.rollTransitionEnd - Ps.rollTransitionStart)),
+               qs = (0, bs.r)(Ms);
+             Ms >= 1 ? (ss.camera.PX = Ps.rollTransitionTo, Ps.rollTransitionFrom = null, Ps.rollTransitionTo = null, Ps.rollTransitionStart = null, Ps.rollTransitionEnd = null) : ss.camera.PX = Ps.rollTransitionFrom + (Ps.rollTransitionTo - Ps.rollTransitionFrom) * qs
```

#### 3486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23774-L23775` → after: `L23658-L23659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23658-L23659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23658-L23659) · [Before (L23774-L23775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23774-L23775)

```diff
-       let sF = rF(cF) - KF;
-       return sF > Math.PI ? sF -= IF : sF < -Math.PI && (sF += IF), FF + sF
+       let as = zs(Ms) - Ps;
+       return as > Math.PI ? as -= qs : as < -Math.PI && (as += qs), ss + as
```

#### 3487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23782` → after: `L23666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23666) · [Before (L23782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23782)

```diff
-       }(FF) ? FF : IF;
+       }(ss) ? ss : qs;
```

#### 3488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23786` → after: `L23670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23670) · [Before (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23786)

```diff
-   41814: (FF, cF, IF) => {
+   41880: (ss, Ms, qs) => {
```

#### 3489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23792-L23793` → after: `L23676-L23677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23676-L23677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23676-L23677) · [Before (L23792-L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23792-L23793)

```diff
-     var KF = IF(40065),
-       sF = IF(41042);
+     var Ps = qs(40060),
+       as = qs(41119);
```

#### 3490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23796` → after: `L23680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23680) · [Before (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23796)

```diff
-         this.Xw = null, this.PAF = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.TE = void 0
+         this.mN = null, this.Pbs = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.KV = void 0
```

#### 3491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23805-L23806` → after: `L23689-L23690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23689-L23690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23689-L23690) · [Before (L23805-L23806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23805-L23806)

```diff
-         lD: function(cF, IF) {
-           for (const sF of IF) sF.PAF.TAF && ((0, KF.pausesOutOfView)(FF, sF.TE, sF.Xw) ? sF._posePaused = !0 : bF(FF, sF))
+         TE: function(Ms, qs) {
+           for (const as of qs) as.Pbs.Ybs && ((0, Ps.pausesOutOfView)(ss, as.KV, as.mN) ? as._posePaused = !0 : vs(ss, as))
```

#### 3492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23812` → after: `L23696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23696) · [Before (L23812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23812)

```diff
-       const IF = FF.dD.NsF(cF);
+       const qs = ss.pE.ZYs(Ms);
```

#### 3493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23818-L23819` → after: `L23702-L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23702-L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23702-L23703) · [Before (L23818-L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23818-L23819)

```diff
-       const IF = cF.TE;
-       if (null !== (0, sF.getRigController)(FF, IF)) return void(cF._walkingAngleLastTick = NaN);
+       const qs = Ms.KV;
+       if (null !== (0, as.getRigController)(ss, qs)) return void(Ms._walkingAngleLastTick = NaN);
```

#### 3494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23822` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23706) · [Before (L23822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23822)

```diff
-       } = FF.dD.getState(IF, "updateWalkingState");
+       } = ss.pE.getState(qs, "updateWalkingState");
```

#### 3495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23825` → after: `L23709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23709) · [Before (L23825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23825)

```diff
-       const AF = FF.dD.getState(IF, "animator");
+       const Ys = ss.pE.getState(qs, "animator");
```

#### 3496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23829` → after: `L23713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23713) · [Before (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23829)

```diff
-   41941: (FF, cF, IF) => {
+   42012: (ss, Ms, qs) => {
```

#### 3497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23833-L23837` → after: `L23717-L23721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23717-L23721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23717-L23721) · [Before (L23833-L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23833-L23837)

```diff
-     var KF = IF(39411),
-       sF = IF(34),
-       AF = IF(41139),
-       uF = IF(40156),
-       iF = IF(41085);
+     var Ps = qs(39336),
+       as = qs(28),
+       Ys = qs(41201),
+       bs = qs(40161),
+       gs = qs(41154);
```

#### 3498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23853` → after: `L23737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23737) · [Before (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23853)

```diff
-         PD: function(cF, IF) {
+         WE: function(Ms, qs) {
```

#### 3499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23855-L23857` → after: `L23739-L23741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23739-L23741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23739-L23741) · [Before (L23855-L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23855-L23857)

```diff
-           IF.isAlive = (0, iF.c)("_isAlive", null === (oF = FF.cJ[FF.lN]) || void 0 === oF || null === (rF = oF[IF.TE]) || void 0 === rF ? void 0 : rF._isAlive), IF._isAliveSub = sF.k.subscribe(`otherEntitySettingsClientifiedEId|${IF.TE}|_isAlive`, (FF => {
-             IF.isAlive = (0, iF.c)("_isAlive", FF), (0, AF.updateLocalPlayerHeldItem)()
-           })), IF.addedTime = Date.now(), IF._hasPriorityNametagSub = sF.k.subscribe(`otherEntitySettingsClientifiedEId|${IF.TE}|hasPriorityNametag`, (FF => {
+           qs.isAlive = (0, gs.d)("_isAlive", null === (Fs = ss.hJ[ss.iN]) || void 0 === Fs || null === (zs = Fs[qs.KV]) || void 0 === zs ? void 0 : zs._isAlive), qs._isAliveSub = as.l.subscribe(`otherEntitySettingsClientifiedEId|${qs.KV}|_isAlive`, (ss => {
+             qs.isAlive = (0, gs.d)("_isAlive", ss), (0, Ys.updateLocalPlayerHeldItem)()
+           })), qs.addedTime = Date.now(), qs._hasPriorityNametagSub = as.l.subscribe(`otherEntitySettingsClientifiedEId|${qs.KV}|hasPriorityNametag`, (ss => {
```

#### 3500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23861` → after: `L23745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23745) · [Before (L23861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23861)

```diff
-             dD: GF
+             pE: Xs
```

#### 3501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23865` → after: `L23749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23749) · [Before (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23865)

```diff
-             (0, uF.n)(FF, cF, KF);
+             (0, bs.r)(ss, Ms, Ps);
```

#### 3502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23867` → after: `L23751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23751) · [Before (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23867)

```diff
-               rF = GF.ZsF(cF),
+               zs = Xs.tYs(Ms),
```

#### 3503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23873` → after: `L23757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23757) · [Before (L23873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23873)

```diff
-               if (null !== (YF = null === (zF = FF.cJ[FF.lN][IF.TE]) || void 0 === zF ? void 0 : zF.hasPriorityNametag) && void 0 !== YF && YF)
+               if (null !== (Bs = null === (Os = ss.hJ[ss.iN][qs.KV]) || void 0 === Os ? void 0 : Os.hasPriorityNametag) && void 0 !== Bs && Bs)
```

#### 3504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23876` → after: `L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23760) · [Before (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23876)

```diff
-               (QF || IF.drawnHidden) && (cF = !1), (0, uF.n)(FF, kF, cF)
+               (os || qs.drawnHidden) && (Ms = !1), (0, bs.r)(ss, ds, Ms)
```

#### 3505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23880-L23882` → after: `L23764-L23766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23764-L23766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23764-L23766) · [Before (L23880-L23882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23880-L23882)

```diff
-             BF && (BF.forceSetEnabled = !!oF && null, BF.instance.pR(null !== (JF = BF.forceSetEnabled) && void 0 !== JF ? JF : BF.isEnabled));
-             IF.TE !== FF.lN && (KF ? GF.lKF(cF, "collideTerrain") || GF.XE(cF, "collideTerrain") : GF.lKF(cF, "collideTerrain") && GF.yE(cF, "collideTerrain")), cF === FF.lN && sF.k.YG("clientPlayerModelVisible", oF)
-           })), GF.getState(cF, GF.names.ZG).enabledCombinator = new KF.d
+             is && (is.forceSetEnabled = !!Fs && null, is.instance.WU(null !== (Ds = is.forceSetEnabled) && void 0 !== Ds ? Ds : is.isEnabled));
+             qs.KV !== ss.iN && (Ps ? Xs.Pas(Ms, "collideTerrain") || Xs.lV(Ms, "collideTerrain") : Xs.Pas(Ms, "collideTerrain") && Xs.RV(Ms, "collideTerrain")), Ms === ss.iN && as.l.ez("clientPlayerModelVisible", Fs)
+           })), Xs.getState(Ms, Xs.names.tX).enabledCombinator = new Ps.d
```

#### 3506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23884-L23885` → after: `L23768-L23769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23768-L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23768-L23769) · [Before (L23884-L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23884-L23885)

```diff
-         jU: function(FF, cF) {
-           sF.k.unsubscribe(cF._isAliveSub), sF.k.unsubscribe(cF._hasPriorityNametagSub)
+         Gy: function(ss, Ms) {
+           as.l.unsubscribe(Ms._isAliveSub), as.l.unsubscribe(Ms._hasPriorityNametagSub)
```

#### 3507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23890` → after: `L23774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23774) · [Before (L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23890)

```diff
-   41946: (FF, cF, IF) => {
+   42017: (ss, Ms, qs) => {
```

#### 3508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23894-L23895` → after: `L23778-L23779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23778-L23779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23778-L23779) · [Before (L23894-L23895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23894-L23895)

```diff
-     var KF = IF(40796),
-       sF = IF(41018);
+     var Ps = qs(40845),
+       as = qs(41079);
```

#### 3509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23908` → after: `L23792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23792) · [Before (L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23908)

```diff
-           sF.b.dropExpired(Date.now())
+           as.b.dropExpired(Date.now())
```

#### 3510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23910-L23911` → after: `L23794-L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23794-L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23794-L23795) · [Before (L23910-L23911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23910-L23911)

```diff
-         lD: function(cF, IF) {
-           const sF = Date.now();
+         TE: function(Ms, qs) {
+           const as = Date.now();
```

#### 3511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23913` → after: `L23797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23797) · [Before (L23913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23913)

```diff
-             const cF = FF.dD.YsF(AF.TE);
+             const Ms = ss.pE.Ras(Ys.KV);
```

#### 3512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23915-L23916` → after: `L23799-L23800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23799-L23800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23799-L23800) · [Before (L23915-L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23915-L23916)

```diff
-             const IF = (0, KF.h)(AF.startedAtMs, AF.endsAtMs, sF);
-             cF.mesh.HG.set(IF, IF, IF), cF.offset[1] = AF.centreOffsetY + AF.halfHeight * (IF - KF.o)
+             const qs = (0, Ps.h)(Ys.startedAtMs, Ys.endsAtMs, as);
+             Ms.mesh.oX.set(qs, qs, qs), Ms.offset[1] = Ys.centreOffsetY + Ys.halfHeight * (qs - Ps.l)
```

#### 3513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23922` → after: `L23806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23806) · [Before (L23922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23922)

```diff
-   41949: (FF, cF, IF) => {
+   42025: (ss, Ms, qs) => {
```

#### 3514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23927-L23932` → after: `L23811-L23816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23811-L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23811-L23816) · [Before (L23927-L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23927-L23932)

```diff
-     var KF = IF(879),
-       sF = IF(462),
-       AF = IF.n(sF),
-       uF = IF(39411),
-       iF = IF(2707),
-       bF = IF(40053);
+     var Ps = qs(902),
+       as = qs(462),
+       Ys = qs.n(as),
+       bs = qs(39336),
+       gs = qs(2779),
+       vs = qs(40047);
```

#### 3515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23936` → after: `L23820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23820) · [Before (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23936)

```diff
-       kF = KF.g.qG,
+       ds = Ps.f.bX,
```

#### 3516. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23940-L23941` → after: `L23824-L23825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23824-L23825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23824-L23825) · [Before (L23940-L23941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23940-L23941)

```diff
-       var sF;
-       null === (sF = QF.get(FF)) || void 0 === sF || sF(cF, IF, KF)
+       var as;
+       null === (as = os.get(ss)) || void 0 === as || as(Ms, qs, Ps)
```

#### 3517. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23947` → after: `L23831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23831) · [Before (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23947)

```diff
-         sF = new Set,
+         as = new Set,
```

#### 3518. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23952` → after: `L23836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23836) · [Before (L23952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23952)

```diff
-       let RF = new Float64Array(2 * KF.g.maxNumVisibleEntitiesOfSingleType);
+       let Us = new Float64Array(2 * Ps.f.maxNumVisibleEntitiesOfSingleType);
```

#### 3519. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23959-L23961` → after: `L23843-L23845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23843-L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23843-L23845) · [Before (L23959-L23961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23959-L23961)

```diff
-         const KF = `${FF}|${cF}|${IF}`,
-           sF = zF.get(KF);
-         if (sF) {
+         const Ps = `${ss}|${Ms}|${qs}`,
+           as = Os.get(Ps);
+         if (as) {
```

#### 3520. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23963` → after: `L23847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23847) · [Before (L23963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23963)

```diff
-           for (const FF of sF) FF._waitingChunk = null, qF(FF), FF._forceUpdate = !0
+           for (const ss of as) ss._waitingChunk = null, Is(ss), ss._forceUpdate = !0
```

#### 3521. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23977` → after: `L23861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23861) · [Before (L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23977)

```diff
-           Bb: null,
+           Fv: null,
```

#### 3522. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23987-L23990` → after: `L23871-L23874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23871-L23874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23871-L23874) · [Before (L23987-L23990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23987-L23990)

```diff
-         PD: function(IF, KF) {
-           if (!KF.addMeshComponent || !KF.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${KF.addMeshComponent} ${KF.removeMeshComponent}`);
-           if (KF._lastPos = AF().create(), AF().copy(KF._lastPos, FF.dD.VV(IF)), null !== KF.movingHideDist && sF.add(KF), 0 === cF.size && (AF().set(fF, 1 / 0, 1 / 0, 1 / 0), AF().copy(pF, fF)), qF(KF), aF(KF, KF._competesForCap), KF.immediatelyUpdate) {
-             CF(KF, FF.dD.VV(FF.lN))
+         WE: function(qs, Ps) {
+           if (!Ps.addMeshComponent || !Ps.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${Ps.addMeshComponent} ${Ps.removeMeshComponent}`);
+           if (Ps._lastPos = Ys().create(), Ys().copy(Ps._lastPos, ss.pE.wG(qs)), null !== Ps.movingHideDist && as.add(Ps), 0 === Ms.size && (Ys().set(Ws, 1 / 0, 1 / 0, 1 / 0), Ys().copy(Qs, Ws)), Is(Ps), ns(Ps, Ps._competesForCap), Ps.immediatelyUpdate) {
+             Hs(Ps, ss.pE.wG(ss.iN))
```

#### 3523. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23993-L23994` → after: `L23877-L23878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23877-L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23877-L23878) · [Before (L23993-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23993-L23994)

```diff
-         jU: function(FF, cF) {
-           cF.removeMeshComponent(), cF.isMeshShown = !1, aF(cF, !1), sF.delete(cF), YF.delete(cF), xF(cF, null), PF(cF)
+         Gy: function(ss, Ms) {
+           Ms.removeMeshComponent(), Ms.isMeshShown = !1, ns(Ms, !1), as.delete(Ms), Bs.delete(Ms), Ks(Ms, null), ks(Ms)
```

#### 3524. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23997` → after: `L23881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23881) · [Before (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L23997)

```diff
-           const bF = FF.camera.VV(),
+           const vs = ss.camera.wG(),
```

#### 3525. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24009-L24010` → after: `L23893-L23894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23893-L23894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23893-L23894) · [Before (L24009-L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24009-L24010)

```diff
-               for (const [IF, sF] of VF) {
-                 if (sF.size < KF.g.maxNumVisibleEntitiesOfSingleType) {
+               for (const [qs, as] of Gs) {
+                 if (as.size < Ps.f.maxNumVisibleEntitiesOfSingleType) {
```

#### 3526. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24014` → after: `L23898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23898) · [Before (L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24014)

```diff
-                 sF.size > RF.length && (RF = new Float64Array(2 * sF.size));
+                 as.size > Us.length && (Us = new Float64Array(2 * as.size));
```

#### 3527. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24016-L24017` → after: `L23900-L23901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23900-L23901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23900-L23901) · [Before (L24016-L24017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24016-L24017)

```diff
-                 for (const IF of sF) RF[uF++] = AF().sqrDist(cF, FF.dD.VV(IF.TE));
-                 tF.set(IF, BF(RF, uF, KF.g.maxNumVisibleEntitiesOfSingleType - 1))
+                 for (const qs of as) Us[bs++] = Ys().sqrDist(Ms, ss.pE.wG(qs.KV));
+                 Zs.set(qs, is(Us, bs, Ps.f.maxNumVisibleEntitiesOfSingleType - 1))
```

#### 3528. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24020-L24021` → after: `L23904-L23905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23904-L23905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23904-L23905) · [Before (L24020-L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24020-L24021)

```diff
-           for (const cF of sF) {
-             const IF = FF.dD.VV(cF.TE);
+           for (const Ms of as) {
+             const qs = ss.pE.wG(Ms.KV);
```

#### 3529. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24026` → after: `L23910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23910) · [Before (L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24026)

```diff
-           if (!DF) FF: for (const FF of IF)
+           if (!Ss) ss: for (const ss of qs)
```

#### 3530. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24040-L24041` → after: `L23924-L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23924-L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23924-L23925) · [Before (L24040-L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24040-L24041)

```diff
-           dD: sF
-         } = FF, rF = cF.TE, GF = sF.VV(rF);
+           pE: as
+         } = ss, zs = Ms.KV, Xs = as.wG(zs);
```

#### 3531. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24049` → after: `L23933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23933) · [Before (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24049)

```diff
-           YF = Math.max(kF, null !== (KF = cF.movingHideDist) && void 0 !== KF ? KF : 0),
+           Bs = Math.max(ds, null !== (Ps = Ms.movingHideDist) && void 0 !== Ps ? Ps : 0),
```

#### 3532. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24051` → after: `L23935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23935) · [Before (L24051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24051)

```diff
-           BF = zF && (cF.displayOutsideLoadedChunk || (0, iF.d)().bFF(Math.floor(GF[0]), Math.floor(GF[1]), Math.floor(GF[2])));
+           is = Os && (Ms.displayOutsideLoadedChunk || (0, gs.e)().Oss(Math.floor(Xs[0]), Math.floor(Xs[1]), Math.floor(Xs[2])));
```

#### 3533. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24053` → after: `L23937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23937) · [Before (L24053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24053)

```diff
-         const JF = tF.get(cF.Bb),
+         const Ds = Zs.get(Ms.Fv),
```

#### 3534. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24055` → after: `L23939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23939) · [Before (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24055)

```diff
-         cF.isMeshShown !== SF && (SF ? (sF.YsF(rF) || (cF.addMeshComponent(), (0, bF.i)(FF, rF)), cF.addShadow && !sF.getState(rF, sF.names.ZG) && (sF.XE(rF, sF.names.ZG, {
+         Ms.isMeshShown !== ts && (ts ? (as.Ras(zs) || (Ms.addMeshComponent(), (0, vs.g)(ss, zs)), Ms.addShadow && !as.getState(zs, as.names.tX) && (as.lV(zs, as.names.tX, {
```

#### 3535. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24057` → after: `L23941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23941) · [Before (L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24057)

```diff
-         }), sF.getState(rF, sF.names.ZG).enabledCombinator = new uF.d)) : (cF.removeMeshComponent(), cF.addShadow && sF.getState(rF, sF.names.ZG) && sF.yE(rF, sF.names.ZG)), cF.isMeshShown = SF)
+         }), as.getState(zs, as.names.tX).enabledCombinator = new bs.d)) : (Ms.removeMeshComponent(), Ms.addShadow && as.getState(zs, as.names.tX) && as.RV(zs, as.names.tX)), Ms.isMeshShown = ts)
```

#### 3536. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24075-L24077` → after: `L23959-L23961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23959-L23961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23959-L23961) · [Before (L24075-L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24075-L24077)

```diff
-         if (FF._competesForCap = cF, !FF.Bb) return;
-         let IF = VF.get(FF.Bb);
-         cF ? (IF || (IF = new Set, VF.set(FF.Bb, IF)), IF.add(FF)) : IF && (IF.delete(FF), 0 === IF.size && (VF.delete(FF.Bb), tF.delete(FF.Bb)))
+         if (ss._competesForCap = Ms, !ss.Fv) return;
+         let qs = Gs.get(ss.Fv);
+         Ms ? (qs || (qs = new Set, Gs.set(ss.Fv, qs)), qs.add(ss)) : qs && (qs.delete(ss), 0 === qs.size && (Gs.delete(ss.Fv), Zs.delete(ss.Fv)))
```

#### 3537. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24081-L24082` → after: `L23965-L23966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23965-L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23965-L23966) · [Before (L24081-L24082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24081-L24082)

```diff
-         let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.dD.VV(IF.TE);
-         const sF = Math.floor(KF[0] / kF),
+         let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.pE.wG(qs.KV);
+         const as = Math.floor(Ps[0] / ds),
```

#### 3538. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24086` → after: `L23970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23970) · [Before (L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24086)

```diff
-         if (iF && iF.cx === sF && iF.cy === AF && iF.cz === uF) return;
+         if (gs && gs.cx === as && gs.cy === Ys && gs.cz === bs) return;
```

#### 3539. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24088` → after: `L23972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23972) · [Before (L24088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24088)

```diff
-         const bF = `${sF}|${AF}|${uF}`,
+         const vs = `${as}|${Ys}|${bs}`,
```

#### 3540. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24092` → after: `L23976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23976) · [Before (L24092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24092)

```diff
-           cx: sF,
+           cx: as,
```

#### 3541. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24115` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L23999) · [Before (L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24115)

```diff
-           sF = function(FF, cF) {
+           as = function(ss, Ms) {
```

#### 3542. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24118-L24119` → after: `L24002-L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24002-L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24002-L24003) · [Before (L24118-L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24118-L24119)

```diff
-         if (sF !== FF.inRange)
-           if (FF.inRange = sF, sF) IF.add(FF);
+         if (as !== ss.inRange)
+           if (ss.inRange = as, as) qs.add(ss);
```

#### 3543. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24129-L24131` → after: `L24013-L24015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24013-L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24013-L24015) · [Before (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24129-L24131)

```diff
-         sF = cF - 1;
-       for (; KF < sF;) {
-         const cF = FF[KF + sF >> 1];
+         as = Ms - 1;
+       for (; Ps < as;) {
+         const Ms = ss[Ps + as >> 1];
```

#### 3544. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24133` → after: `L24017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24017) · [Before (L24133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24133)

```diff
-           uF = sF;
+           bs = as;
```

#### 3545. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24142` → after: `L24026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24026) · [Before (L24142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24142)

```diff
-         if (IF <= uF) sF = uF;
+         if (qs <= bs) as = bs;
```

#### 3546. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24153` → after: `L24037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24037) · [Before (L24153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24153)

```diff
-       return Math.max(FF.hideDist, null !== (cF = FF.movingHideDist) && void 0 !== cF ? cF : 0)
+       return Math.max(ss.hideDist, null !== (Ms = ss.movingHideDist) && void 0 !== Ms ? Ms : 0)
```

#### 3547. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24159` → after: `L24043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24043) · [Before (L24159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24159)

```diff
-       return cF < IF ? IF - cF : cF > KF ? cF - KF : 0
+       return Ms < qs ? qs - Ms : Ms > Ps ? Ms - Ps : 0
```

#### 3548. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24162` → after: `L24046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24046) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24162)

```diff
-   41810: (FF, cF, IF) => {
+   41873: (ss, Ms, qs) => {
```

#### 3549. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24167-L24173` → after: `L24051-L24057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24051-L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24051-L24057) · [Before (L24167-L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24167-L24173)

```diff
-     var KF = IF(40541),
-       sF = IF(40065),
-       AF = IF(40133),
-       uF = IF(40123),
-       iF = IF(40602),
-       bF = IF(41042),
-       oF = IF(41058);
+     var Ps = qs(40560),
+       as = qs(40060),
+       Ys = qs(40142),
+       bs = qs(40131),
+       gs = qs(40633),
+       vs = qs(41119),
+       Fs = qs(41132);
```

#### 3550. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24180-L24181` → after: `L24064-L24065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24064-L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24064-L24065) · [Before (L24180-L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24180-L24181)

```diff
-           Xw: null,
-           PAF: null,
+           mN: null,
+           Pbs: null,
```

#### 3551. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24197-L24198` → after: `L24081-L24082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24081-L24082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24081-L24082) · [Before (L24197-L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24197-L24198)

```diff
-         lD: function(cF, IF) {
-           for (const KF of IF) KF.PAF.TAF && ((0, sF.pausesOutOfView)(FF, KF.TE, KF.Xw) ? (KF._posePaused = !0, kF(FF, KF, cF)) : YF(FF, KF, cF))
+         TE: function(Ms, qs) {
+           for (const Ps of qs) Ps.Pbs.Ybs && ((0, as.pausesOutOfView)(ss, Ps.KV, Ps.mN) ? (Ps._posePaused = !0, ds(ss, Ps, Ms)) : Bs(ss, Ps, Ms))
```

#### 3552. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24204` → after: `L24088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24088) · [Before (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24204)

```diff
-       const IF = FF.dD.jsF(cF);
+       const qs = ss.pE.GYs(Ms);
```

#### 3553. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24209` → after: `L24093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24093) · [Before (L24209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24209)

```diff
-       const KF = FF.dD.tsF(cF.TE);
+       const Ps = ss.pE.Vas(Ms.KV);
```

#### 3554. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24211-L24212` → after: `L24095-L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24095-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24095-L24096) · [Before (L24211-L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24211-L24212)

```diff
-       const sF = KF.pose;
-       (0, oF.b)(FF, cF.TE) || "gliding" === sF || "driving" === sF || (SF(FF, cF) ? VF(FF, cF, KF) : "zombie" !== sF && tF(FF, cF, KF, QF(FF, cF), IF))
+       const as = Ps.pose;
+       (0, Fs.b)(ss, Ms.KV) || "gliding" === as || "driving" === as || (ts(ss, Ms) ? Gs(ss, Ms, Ps) : "zombie" !== as && Zs(ss, Ms, Ps, os(ss, Ms), qs))
```

#### 3555. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24216` → after: `L24100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24100) · [Before (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24216)

```diff
-       return FF.dD.getState(cF.TE, "animator")
+       return ss.pE.getState(Ms.KV, "animator")
```

#### 3556. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24222-L24224` → after: `L24106-L24108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24106-L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24106-L24108) · [Before (L24222-L24224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24222-L24224)

```diff
-       const sF = FF.dD.tsF(cF.TE),
-         AF = sF.pose,
-         uF = sF.crouching ? Math.PI / 8 : 0,
+       const as = ss.pE.Vas(Ms.KV),
+         Ys = as.pose,
+         bs = as.crouching ? Math.PI / 8 : 0,
```

#### 3557. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24226-L24227` → after: `L24110-L24111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24110-L24111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24110-L24111) · [Before (L24226-L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24226-L24227)

```diff
-         GF = cF.TE === FF.lN ? iF.e.getPlayerFacingPitch(FF) : sF.cameraPitch,
-         kF = null === (KF = FF.dD.msF(cF.TE)) || void 0 === KF ? void 0 : KF.pD,
+         Xs = Ms.KV === ss.iN ? gs.c.getPlayerFacingPitch(ss) : as.cameraPitch,
+         ds = null === (Ps = ss.pE.iYs(Ms.KV)) || void 0 === Ps ? void 0 : Ps.XE,
```

#### 3558. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24229` → after: `L24113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24113) · [Before (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24229)

```diff
-         BF = (0, oF.b)(FF, cF.TE),
+         is = (0, Fs.b)(ss, Ms.KV),
```

#### 3559. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24231` → after: `L24115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24115) · [Before (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24231)

```diff
-         CF = (0, bF.getRigController)(FF, cF.TE),
+         Hs = (0, vs.getRigController)(ss, Ms.KV),
```

#### 3560. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24234` → after: `L24118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24118) · [Before (L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24234)

```diff
-       if (zF(FF, cF, sF, rF, GF, BF, LF, aF)) return;
+       if (Os(ss, Ms, as, zs, Xs, is, ps, ns)) return;
```

#### 3561. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24242` → after: `L24126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24126) · [Before (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24242)

```diff
-       } else !xF || "zombie" !== AF && "gliding" !== AF && "driving" !== AF ? "zombie" === AF ? (rF.updateNodeRotation("ArmLeftMesh", -1.5, 0, 0), rF.updateNodeRotation("ArmRightMesh", -1.5, 0, 0), PF = !0) : "gliding" === AF ? (rF.updateNodeRotation("ArmLeftMesh", -Math.PI / 4,  … [truncated]
+       } else !Ks || "zombie" !== Ys && "gliding" !== Ys && "driving" !== Ys ? "zombie" === Ys ? (zs.updateNodeRotation("ArmLeftMesh", -1.5, 0, 0), zs.updateNodeRotation("ArmRightMesh", -1.5, 0, 0), ks = !0) : "gliding" === Ys ? (zs.updateNodeRotation("ArmLeftMesh", -Math.PI / 4,  … [truncated]
```

#### 3562. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24257` → after: `L24141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24141) · [Before (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24257)

```diff
-     function zF(FF, cF, IF, KF, sF, AF, uF, iF) {
+     function Os(ss, Ms, qs, Ps, as, Ys, bs, gs) {
```

#### 3563. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24259-L24260` → after: `L24143-L24144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24143-L24144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24143-L24144) · [Before (L24259-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24259-L24260)

```diff
-         oF = iF ? FF.dD.getState(cF.TE, "updateWalkingState").walkingAngle : 0;
-       return !(!BF(bF) || cF._poseAnimator !== KF || cF._poseEpoch !== KF.manualRotationEpoch || cF._posePose !== bF || cF._poseCrouching !== IF.crouching || cF._posePitch !== sF || cF._poseAiming !== AF || cF._poseReloadPitch !== uF || cF._poseWalkingAngle !== oF || IF.armSwingi … [truncated]
+         Fs = gs ? ss.pE.getState(Ms.KV, "updateWalkingState").walkingAngle : 0;
+       return !(!is(vs) || Ms._poseAnimator !== Ps || Ms._poseEpoch !== Ps.manualRotationEpoch || Ms._posePose !== vs || Ms._poseCrouching !== qs.crouching || Ms._posePitch !== as || Ms._poseAiming !== Ys || Ms._poseReloadPitch !== bs || Ms._poseWalkingAngle !== Fs || qs.armSwingi … [truncated]
```

#### 3564. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24272` → after: `L24156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24156) · [Before (L24272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24272)

```diff
-       return (0, bF.rigHasAction)(FF, cF.TE, KF.u)
+       return (0, vs.rigHasAction)(ss, Ms.KV, Ps.o)
```

#### 3565. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24276` → after: `L24160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24160) · [Before (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24276)

```diff
-       (!cF.consumedNetworkArmSwing || IF.armSwinging && !(0, bF.rigActionPlaying)(FF, cF.TE, KF.u)) && (0, bF.playRigAction)(FF, cF.TE, KF.u), cF.consumedNetworkArmSwing = !0, cF._queuedSwing = !1
+       (!Ms.consumedNetworkArmSwing || qs.armSwinging && !(0, vs.rigActionPlaying)(ss, Ms.KV, Ps.o)) && (0, vs.playRigAction)(ss, Ms.KV, Ps.o), Ms.consumedNetworkArmSwing = !0, Ms._queuedSwing = !1
```

#### 3566. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24279` → after: `L24163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24163) · [Before (L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24279)

```diff
-     function tF(FF, cF, IF, KF, sF) {
+     function Zs(ss, Ms, qs, Ps, as) {
```

#### 3567. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24281` → after: `L24165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24165) · [Before (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24281)

```diff
-       const iF = FF.UH,
+       const gs = ss.bR,
```

#### 3568. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24284` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24168) · [Before (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24284)

```diff
-           iF: oF
+           vs: Fs
```

#### 3569. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24286` → after: `L24170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24170) · [Before (L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24286)

```diff
-       IF.armSwinging || !cF.consumedNetworkArmSwing ? (cF.consumedNetworkArmSwing = !0, bF >= oF ? (AF = sF / oF, cF._queuedSwing = !1) : bF >= .65 * oF && !cF._queuedSwing && (cF._queuedSwing = !0)) : cF._queuedSwing && bF >= oF && (AF = Math.min(sF, bF - oF) / oF, cF._queuedSwi … [truncated]
+       qs.armSwinging || !Ms.consumedNetworkArmSwing ? (Ms.consumedNetworkArmSwing = !0, vs >= Fs ? (Ys = as / Fs, Ms._queuedSwing = !1) : vs >= .65 * Fs && !Ms._queuedSwing && (Ms._queuedSwing = !0)) : Ms._queuedSwing && vs >= Fs && (Ys = Math.min(as, vs - Fs) / Fs, Ms._queuedSwi … [truncated]
```

#### 3570. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24300-L24303` → after: `L24184-L24187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24184-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24184-L24187) · [Before (L24300-L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24300-L24303)

```diff
-       const IF = FF.dD.tsF(cF.TE),
-         KF = cF.TE === FF.lN ? iF.e.getPlayerFacingPitch(FF) : IF.cameraPitch,
-         sF = QF(FF, cF);
-       sF.updateNodeRotation("TorsoNode", KF + 1.5, 0, 0), sF.updateNodeRotation("LegLeftMesh", KF + 1.5, 0, 0), sF.updateNodeRotation("LegRightMesh", KF + 1.5, 0, 0), sF.updateNodeRotation("HeadMesh", -KF, 0, 0)
+       const qs = ss.pE.Vas(Ms.KV),
+         Ps = Ms.KV === ss.iN ? gs.c.getPlayerFacingPitch(ss) : qs.cameraPitch,
+         as = os(ss, Ms);
+       as.updateNodeRotation("TorsoNode", Ps + 1.5, 0, 0), as.updateNodeRotation("LegLeftMesh", Ps + 1.5, 0, 0), as.updateNodeRotation("LegRightMesh", Ps + 1.5, 0, 0), as.updateNodeRotation("HeadMesh", -Ps, 0, 0)
```

#### 3571. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24309-L24310` → after: `L24193-L24194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24193-L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24193-L24194) · [Before (L24309-L24310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24309-L24310)

```diff
-       } = FF.dD.getState(cF.TE, "updateWalkingState"), sF = QF(FF, cF);
-       IF && (sF.updateNodeRotation("ArmLeftMesh", -KF, 0, 0), sF.updateNodeRotation("ArmRightMesh", KF, 0, 0)), sF.updateNodeRotation("LegLeftMesh", KF, 0, 0), sF.updateNodeRotation("LegRightMesh", -KF, 0, 0)
+       } = ss.pE.getState(Ms.KV, "updateWalkingState"), as = os(ss, Ms);
+       qs && (as.updateNodeRotation("ArmLeftMesh", -Ps, 0, 0), as.updateNodeRotation("ArmRightMesh", Ps, 0, 0)), as.updateNodeRotation("LegLeftMesh", Ps, 0, 0), as.updateNodeRotation("LegRightMesh", -Ps, 0, 0)
```

#### 3572. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24320-L24322` → after: `L24204-L24206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24204-L24206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24204-L24206) · [Before (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24320-L24322)

```diff
-     const LF = (0, AF.d)({
-       iF: 250,
-       oF: {
+     const ps = (0, Ys.c)({
+       vs: 250,
+       zs: {
```

#### 3573. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24327` → after: `L24211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24211) · [Before (L24327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24327)

```diff
-               kF: "catmull-rom-spline",
+               os: "catmull-rom-spline",
```

#### 3574. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24333` → after: `L24217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24217) · [Before (L24333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24333)

```diff
-               kF: "catmull-rom-spline",
+               os: "catmull-rom-spline",
```

#### 3575. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24339` → after: `L24223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24223) · [Before (L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24339)

```diff
-               kF: "catmull-rom-spline",
+               os: "catmull-rom-spline",
```

#### 3576. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24345` → after: `L24229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24229) · [Before (L24345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24345)

```diff
-               kF: "catmull-rom-spline",
+               os: "catmull-rom-spline",
```

#### 3577. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24351` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24235) · [Before (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24351)

```diff
-               kF: "catmull-rom-spline",
+               os: "catmull-rom-spline",
```

#### 3578. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24359` → after: `L24243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24243) · [Before (L24359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24359)

```diff
-   41951: (FF, cF, IF) => {
+   42030: (ss, Ms, qs) => {
```

#### 3579. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24361` → after: `L24245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24245) · [Before (L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24361)

```diff
-       default: () => sF
+       default: () => as
```

#### 3580. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24363` → after: `L24247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24247) · [Before (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24363)

```diff
-     var KF = IF(2707);
+     var Ps = qs(2779);
```

#### 3581. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24365` → after: `L24249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24249) · [Before (L24365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24365)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 3582. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24375` → after: `L24259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24259) · [Before (L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24375)

```diff
-         PD: function(FF, IF) {
+         WE: function(ss, qs) {
```

#### 3583. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24384-L24386` → after: `L24268-L24270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24268-L24270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24268-L24270) · [Before (L24384-L24386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24384-L24386)

```diff
-         const IF = FF.dD.VV(cF.TE),
-           sF = (0, KF.d)().bFF(IF[0], IF[1], IF[2]);
-         cF._wasInChunk && !sF && cF.inChunkChange(!1), !cF._wasInChunk && sF && cF.inChunkChange(!0), cF._wasInChunk = sF
+         const qs = ss.pE.wG(Ms.KV),
+           as = (0, Ps.e)().Oss(qs[0], qs[1], qs[2]);
+         Ms._wasInChunk && !as && Ms.inChunkChange(!1), !Ms._wasInChunk && as && Ms.inChunkChange(!0), Ms._wasInChunk = as
```

#### 3584. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24390` → after: `L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24274) · [Before (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24390)

```diff
-   41849: (FF, cF, IF) => {
+   41907: (ss, Ms, qs) => {
```

#### 3585. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24395-L24402` → after: `L24279-L24286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24279-L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24279-L24286) · [Before (L24395-L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24395-L24402)

```diff
-     var KF = IF(40175),
-       sF = IF(39357),
-       AF = IF(40068),
-       uF = IF(40889),
-       iF = IF(40360);
-     const bF = AF.vY.Up(),
-       oF = new AF.vY(0, -.5, .5),
-       rF = new AF.vY(.16, .01, .1).scaleInPlace(1.4),
+     var Ps = qs(40192),
+       as = qs(39268),
+       Ys = qs(40063),
+       bs = qs(40940),
+       gs = qs(40364);
+     const vs = Ys.uB.Up(),
+       Fs = new Ys.uB(0, -.5, .5),
+       zs = new Ys.uB(.16, .01, .1).scaleInPlace(1.4),
```

#### 3586. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24429-L24431` → after: `L24313-L24315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24313-L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24313-L24315) · [Before (L24429-L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24429-L24431)

```diff
-         PD: function(cF, IF) {
-           if (IF._targetEId = (0, sF.b)(IF.lineToEId), !FF.dD.fFF(IF.TE)) return console.warn(`Skipping line from entity ${IF.TE}, which has no position`), void FF.dD.yE(IF.TE, "lineToEntity");
-           IF._thisPos = AF.vY.Zero(), IF._targetPos = AF.vY.Zero(), IF._forward = AF.vY.Zero(), IF._right = AF.vY.Zero(), IF._up = AF.vY.Zero(), IF._quat = AF.Quaternion.Zero(), IF._displacement = AF.vY.Zero(), IF._cameraOffset = AF.vY.Zero(), IF._initialCameraOffset = AF.vY.Zero … [truncated]
+         WE: function(Ms, qs) {
+           if (qs._targetEId = (0, as.e)(qs.lineToEId), !ss.pE.Iss(qs.KV)) return console.warn(`Skipping line from entity ${qs.KV}, which has no position`), void ss.pE.RV(qs.KV, "lineToEntity");
+           qs._thisPos = Ys.uB.Zero(), qs._targetPos = Ys.uB.Zero(), qs._forward = Ys.uB.Zero(), qs._right = Ys.uB.Zero(), qs._up = Ys.uB.Zero(), qs._quat = Ys.Quaternion.Zero(), qs._displacement = Ys.uB.Zero(), qs._cameraOffset = Ys.uB.Zero(), qs._initialCameraOffset = Ys.uB.Zero … [truncated]
```

#### 3587. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24442` → after: `L24326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24326) · [Before (L24442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24442)

```diff
-           }()), IF._line.color = kF, IF._line.rB = !1, FF.UG.kB(IF._line)
+           }()), qs._line.color = ds, qs._line.MJ = !1, ss.OX.PJ(qs._line)
```

#### 3588. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24444` → after: `L24328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24328) · [Before (L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24444)

```diff
-         jU: function(FF, cF) {
+         Gy: function(ss, Ms) {
```

#### 3589. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24447` → after: `L24331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24331) · [Before (L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24447)

```diff
-         lD: function(cF, IF) {
+         TE: function(Ms, qs) {
```

#### 3590. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24454-L24463` → after: `L24338-L24347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24338-L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24338-L24347) · [Before (L24454-L24463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24454-L24463)

```diff
-       const IF = FF.dD.fFF(cF._targetEId);
-       if (!IF) return cF._line.pR(!1), void(cF._enabled = null);
-       const KF = cF._thisPos.JG(FF.dD.fFF(cF.TE).ZFF);
-       (0, iF.r)(cF._line, KF.x, KF.y, KF.z);
-       const sF = function(FF, cF, IF, KF) {
-           const sF = function(FF, cF, IF, KF) {
-             const sF = cF._targetPos,
-               uF = FF.dD.jsF(cF._targetEId);
-             if (!uF) return sF.JG(KF.ZFF), VF.NON_HUMANOID;
-             const iF = FF.UG.Jw,
+       const qs = ss.pE.Iss(Ms._targetEId);
+       if (!qs) return Ms._line.WU(!1), void(Ms._enabled = null);
+       const Ps = Ms._thisPos.Nz(ss.pE.Iss(Ms.KV).aMs);
+       (0, gs.m)(Ms._line, Ps.x, Ps.y, Ps.z);
+       const as = function(ss, Ms, qs, Ps) {
+           const as = function(ss, Ms, qs, Ps) {
+             const as = Ms._targetPos,
+               bs = ss.pE.GYs(Ms._targetEId);
+             if (!bs) return as.Nz(Ps.aMs), Gs.NON_HUMANOID;
+             const gs = ss.OX.hN,
```

#### 3591. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24465` → after: `L24349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24349) · [Before (L24465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24465)

```diff
-                 Xw: bF
+                 mN: vs
```

#### 3592. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24470` → after: `L24354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24354) · [Before (L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24470)

```diff
-               return AF.vY.TransformCoordinatesToRef(oF, FF, sF), VF.THIRD_PERSON_HUMANOID
+               return Ys.uB.TransformCoordinatesToRef(Fs, ss, as), Gs.THIRD_PERSON_HUMANOID
```

#### 3593. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24472-L24478` → after: `L24356-L24362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24356-L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24356-L24362) · [Before (L24472-L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24472-L24478)

```diff
-             if (cF._targetEId !== FF.lN) return sF.JG(KF.ZFF), sF.y += .8, VF.THIRD_PERSON_HUMANOID;
-             const kF = FF.camera.pitch + FF.camera.LB[0],
-               QF = FF.camera.heading + FF.camera.LB[1],
-               YF = FF.camera.CG + FF.camera.LB[2];
-             AF.Quaternion.RotationYawPitchRollToRef(QF, kF, YF, cF._quat), rF.rotateByQuaternionToRef(cF._quat, sF);
-             const zF = FF.dD.fFF(FF.camera.RFF).ZFF;
-             sF.addInPlaceFromFloats(zF[0], zF[1], zF[2]), cF._enabled || IF.subtractFromFloatsToRef(zF[0], zF[1], zF[2], cF._cameraOffset);
+             if (Ms._targetEId !== ss.iN) return as.Nz(Ps.aMs), as.y += .8, Gs.THIRD_PERSON_HUMANOID;
+             const ds = ss.camera.pitch + ss.camera.DJ[0],
+               os = ss.camera.heading + ss.camera.DJ[1],
+               Bs = ss.camera.PX + ss.camera.DJ[2];
+             Ys.Quaternion.RotationYawPitchRollToRef(os, ds, Bs, Ms._quat), zs.rotateByQuaternionToRef(Ms._quat, as);
+             const Os = ss.pE.Iss(ss.camera.Kss).aMs;
+             as.addInPlaceFromFloats(Os[0], Os[1], Os[2]), Ms._enabled || qs.subtractFromFloatsToRef(Os[0], Os[1], Os[2], Ms._cameraOffset);
```

#### 3594. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24481` → after: `L24365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24365) · [Before (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24481)

```diff
-           cF._targetPos.subtractToRef(IF, cF._displacement), null === cF._enabled ? sF === VF.FIRST_PERSON_HUMANOID ? (cF._initialCameraOffset.vy(cF._cameraOffset), cF._enabled = !1, cF._line.pR(!1)) : (cF._enabled = !0, cF._line.pR(!0)) : !1 !== cF._enabled || sF === VF.FIRST_PE … [truncated]
+           Ms._targetPos.subtractToRef(qs, Ms._displacement), null === Ms._enabled ? as === Gs.FIRST_PERSON_HUMANOID ? (Ms._initialCameraOffset.uL(Ms._cameraOffset), Ms._enabled = !1, Ms._line.WU(!1)) : (Ms._enabled = !0, Ms._line.WU(!0)) : !1 !== Ms._enabled || as === Gs.FIRST_PE … [truncated]
```

#### 3595. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24484-L24487` → after: `L24368-L24371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24368-L24371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24368-L24371) · [Before (L24484-L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24484-L24487)

```diff
-         uF = sF.length(),
-         kF = sF.normalizeToRef(cF._forward),
-         BF = AF.vY.CrossToRef(bF, kF, cF._right).normalizeToRef(cF._right),
-         JF = AF.vY.CrossToRef(kF, BF, cF._up),
+         bs = as.length(),
+         ds = as.normalizeToRef(Ms._forward),
+         is = Ys.uB.CrossToRef(vs, ds, Ms._right).normalizeToRef(Ms._right),
+         Ds = Ys.uB.CrossToRef(ds, is, Ms._up),
```

#### 3596. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24489-L24491` → after: `L24373-L24375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24373-L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24373-L24375) · [Before (L24489-L24491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24489-L24491)

```diff
-       (0, iF.t)(cF._line, SF.x, SF.y, SF.z, SF.w);
-       const tF = Math.min(QF * uF, YF, zF * (uF + sF.y));
-       cF._line.HG.set(1, tF, uF)
+       (0, gs.o)(Ms._line, ts.x, ts.y, ts.z, ts.w);
+       const Zs = Math.min(os * bs, Bs, Os * (bs + as.y));
+       Ms._line.oX.set(1, Zs, bs)
```

#### 3597. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24497` → after: `L24381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24381) · [Before (L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24497)

```diff
-   41956: (FF, cF, IF) => {
+   42039: (ss, Ms, qs) => {
```

#### 3598. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24502-L24503` → after: `L24386-L24387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24386-L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24386-L24387) · [Before (L24502-L24503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24502-L24503)

```diff
-     var KF = IF(2694),
-       sF = IF(39411),
+     var Ps = qs(2762),
+       as = qs(39336),
```

#### 3599. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24506-L24513` → after: `L24390-L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24390-L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24390-L24397) · [Before (L24506-L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24506-L24513)

```diff
-       iF = IF(34),
-       bF = IF(2331),
-       oF = IF(2240),
-       rF = IF(8275),
-       GF = IF(26),
-       kF = IF(1186),
-       QF = IF(2707),
-       YF = IF(432),
+       gs = qs(28),
+       vs = qs(2402),
+       Fs = qs(2326),
+       zs = qs(8162),
+       Xs = qs(25),
+       ds = qs(1200),
+       os = qs(2779),
+       Bs = qs(422),
```

#### 3600. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24521` → after: `L24405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24405) · [Before (L24521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24521)

```diff
-       return (0, kF.A)((0, kF.p)(GF.c.get("clientEscMenuOptions")))
+       return (0, ds.D)((0, ds.p)(Xs.d.get("clientEscMenuOptions")))
```

#### 3601. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24526-L24527` → after: `L24410-L24411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24410-L24411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24410-L24411) · [Before (L24526-L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24526-L24527)

```diff
-       bF.b.subscribe("movementBasedFovScale", (FF => {
-         cF = "number" === typeof FF && isFinite(FF) ? FF : 1
+       vs.d.subscribe("movementBasedFovScale", (ss => {
+         Ms = "number" === typeof ss && isFinite(ss) ? ss : 1
```

#### 3602. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24531` → after: `L24415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24415) · [Before (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24531)

```diff
-       const IF = (cF, IF, KF) => FF.NG.uFF(cF, IF, KF);
+       const qs = (Ms, qs, Ps) => ss.ZX.dss(Ms, qs, Ps);
```

#### 3603. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24534` → after: `L24418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24418) · [Before (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24534)

```diff
-         const cF = Math.min((0, QF.d)().getEyeCappingBodyHeight(FF.lN), function() {
+         const Ms = Math.min((0, os.e)().getEyeCappingBodyHeight(ss.iN), function() {
```

#### 3604. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24536-L24543` → after: `L24420-L24427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24420-L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24420-L24427) · [Before (L24536-L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24536-L24543)

```diff
-           const KF = FF.lN,
-             sF = null === (cF = FF.dD.tsF(KF)) || void 0 === cF ? void 0 : cF.ridingVehicleEId;
-           if (null === sF || void 0 === sF) return 1 / 0;
-           const AF = FF.dD.fFF(KF).ZFF,
-             iF = FF.dD.sAF(FF.camera.RFF);
-           null !== iF && void 0 !== iF && iF.kAF ? iF.kAF(SF, !0, VF) : uF().set(SF, 0, 0, 0), Number.isFinite(SF[0]) && Number.isFinite(SF[2]) || uF().set(SF, 0, 0, 0);
-           const bF = FF.rQ;
-           return (0, kF.x)(AF[0] + bF[0] + SF[0], AF[1] + bF[1], AF[2] + bF[2] + SF[2], (0, QF.d)().getLifeformEyeHeight(KF), IF)
+           const Ps = ss.iN,
+             as = null === (Ms = ss.pE.Vas(Ps)) || void 0 === Ms ? void 0 : Ms.ridingVehicleEId;
+           if (null === as || void 0 === as) return 1 / 0;
+           const Ys = ss.pE.Iss(Ps).aMs,
+             gs = ss.pE.nYs(ss.camera.Kss);
+           null !== gs && void 0 !== gs && gs.lYs ? gs.lYs(ts, !0, Gs) : bs().set(ts, 0, 0, 0), Number.isFinite(ts[0]) && Number.isFinite(ts[2]) || bs().set(ts, 0, 0, 0);
+           const vs = ss.Cd;
+           return (0, ds.C)(Ys[0] + vs[0] + ts[0], Ys[1] + vs[1], Ys[2] + vs[2] + ts[2], (0, os.e)().getLifeformEyeHeight(Ps), qs)
```

#### 3605. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24546-L24547` → after: `L24430-L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24430-L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24430-L24431) · [Before (L24546-L24547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24546-L24547)

```diff
-         const KF = FF.UG.rcF();
-         return (0, kF.t)(cF, KF.near, KF.fov, (0, kF.q)(FF.UG.engine))
+         const Ps = ss.OX.EMs();
+         return (0, ds.u)(Ms, Ps.near, Ps.fov, (0, ds.r)(ss.OX.engine))
```

#### 3606. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24549-L24551` → after: `L24433-L24435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24433-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24433-L24435) · [Before (L24549-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24549-L24551)

```diff
-       return iF.k.subscribe(`entityScale|${FF.lN}`, (function() {
-         const cF = FF.dD.sAF(FF.camera.RFF);
-         cF && ((0, QF.d)().removeFromEyeHeightCache(FF.lN), cF.offset[1] = Math.min((0, QF.d)().getLifeformEyeHeight(FF.lN), AF()))
+       return gs.l.subscribe(`entityScale|${ss.iN}`, (function() {
+         const Ms = ss.pE.nYs(ss.camera.Kss);
+         Ms && ((0, os.e)().removeFromEyeHeightCache(ss.iN), Ms.offset[1] = Math.min((0, os.e)().getLifeformEyeHeight(ss.iN), Ys()))
```

#### 3607. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24557` → after: `L24441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24441) · [Before (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24557)

```diff
-           fovMultiplier: new sF.g,
+           fovMultiplier: new as.l,
```

#### 3608. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24564-L24570` → after: `L24448-L24454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24448-L24454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24448-L24454) · [Before (L24564-L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24564-L24570)

```diff
-         lD: function(IF, KF) {
-           for (const sF of KF) {
-             const KF = FF.dD.sAF(FF.camera.RFF),
-               iF = FF.dD.getState(sF.TE, "movement"),
-               bF = FF.dD.csF(sF.TE).physicsState,
-               SF = FF.dD.P_(sF.TE);
-             uF().set(BF, SF.TB[0], bF.type === rF.n.GLIDER ? SF.TB[1] : 0, SF.TB[2]);
+         TE: function(qs, Ps) {
+           for (const as of Ps) {
+             const Ps = ss.pE.nYs(ss.camera.Kss),
+               gs = ss.pE.getState(as.KV, "movement"),
+               vs = ss.pE.Zas(as.KV).physicsState,
+               ts = ss.pE.j_(as.KV);
+             bs().set(is, ts.WJ[0], vs.type === zs.q.GLIDER ? ts.WJ[1] : 0, ts.WJ[2]);
```

#### 3609. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24572` → after: `L24456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24456) · [Before (L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24572)

```diff
-               tF = 4 * (iF._flying ? FF.mV.flySpeedMultiplier : 1);
+               Zs = 4 * (gs._flying ? ss.eZ.flySpeedMultiplier : 1);
```

#### 3610. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24574-L24578` → after: `L24458-L24462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24458-L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24458-L24462) · [Before (L24574-L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24574-L24578)

```diff
-             VF > tF && (RF += Math.min(.033 * (VF - 4), .5) * cF), RF *= sF.fovMultiplier.getTotalMultipliedVal(), sF.zoomKeyPressed && FF.mV.canUseZoomKey && (RF *= .2), RF *= (0, kF.p)(GF.c.get("clientEscMenuOptions")) / 100, RF = Math.min(RF, kF.j), sF.movementBasedFov = sF.mo … [truncated]
-             const pF = (0, QF.d)().getLifeformEyeHeight(sF.TE);
-             if (JF[1] += pF, !1 === GF.c.get("clientEscMenuOptions").disableBobbing) {
-               const cF = (0, QF.d)().getIsStoodOnBlock(sF.TE);
-               0 === VF || !1 === cF || 0 !== FF.camera.MFF ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += IF / (140 - 2 * (0, oF.e)(VF, 1, 100));
+             Gs > Zs && (Us += Math.min(.033 * (Gs - 4), .5) * Ms), Us *= as.fovMultiplier.getTotalMultipliedVal(), as.zoomKeyPressed && ss.eZ.canUseZoomKey && (Us *= .2), Us *= (0, ds.p)(Xs.d.get("clientEscMenuOptions")) / 100, Us = Math.min(Us, ds.l), as.movementBasedFov = as.mo … [truncated]
+             const Qs = (0, os.e)().getLifeformEyeHeight(as.KV);
+             if (Ds[1] += Qs, !1 === Xs.d.get("clientEscMenuOptions").disableBobbing) {
+               const Ms = (0, os.e)().getIsStoodOnBlock(as.KV);
+               0 === Gs || !1 === Ms || 0 !== ss.camera.kss ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += qs / (140 - 2 * (0, Fs.e)(Gs, 1, 100));
```

#### 3611. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24580` → after: `L24464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24464) · [Before (L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24580)

```diff
-               this.state.bobbleValue = (0, YF.sb)(this.state.bobbleValue, KF, .1);
+               this.state.bobbleValue = (0, Bs.Bb)(this.state.bobbleValue, Ps, .1);
```

#### 3612. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24584-L24585` → after: `L24468-L24469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24468-L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24468-L24469) · [Before (L24584-L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24584-L24585)

```diff
-             const fF = (0, QF.d)().NFF(sF.TE),
-               MF = zF.d.clamp(fF / 3 * .08, .04, 1);
+             const Ws = (0, os.e)().bMs(as.KV),
+               Es = Os.e.clamp(Ws / 3 * .08, .04, 1);
```

#### 3613. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24587` → after: `L24471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24471) · [Before (L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24587)

```diff
-               for (let FF = 0; FF < 3; FF++) KF.offset[FF] = (0, YF.sb)(KF.offset[FF], JF[FF], MF);
+               for (let ss = 0; ss < 3; ss++) Ps.offset[ss] = (0, Bs.Bb)(Ps.offset[ss], Ds[ss], Es);
```

#### 3614. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24590` → after: `L24474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24474) · [Before (L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24590)

```diff
-             sF.camDir = FF.camera.heading
+             as.camDir = ss.camera.heading
```

#### 3615. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24596` → after: `L24480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24480) · [Before (L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24596)

```diff
-   41959: (FF, cF, IF) => {
+   42044: (ss, Ms, qs) => {
```

#### 3616. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24600-L24601` → after: `L24484-L24485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24484-L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24484-L24485) · [Before (L24600-L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24600-L24601)

```diff
-     var KF = IF(6568),
-       sF = IF(879);
+     var Ps = qs(6575),
+       as = qs(902);
```

#### 3617. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24613-L24614` → after: `L24497-L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24497-L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24497-L24498) · [Before (L24613-L24614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24613-L24614)

```diff
-       const sF = [KF.positionX, KF.positionY, KF.positionZ, KF.forwardX, KF.forwardY, KF.forwardZ, KF.upX, KF.upY, KF.upZ];
-       for (let AF = 0; AF < sF.length; AF++) cF[AF] !== IF[AF] && (sF[AF].value = cF[AF], IF[AF] = cF[AF])
+       const as = [Ps.positionX, Ps.positionY, Ps.positionZ, Ps.forwardX, Ps.forwardY, Ps.forwardZ, Ps.upX, Ps.upY, Ps.upZ];
+       for (let Ys = 0; Ys < as.length; Ys++) Ms[Ys] !== qs[Ys] && (as[Ys].value = Ms[Ys], qs[Ys] = Ms[Ys])
```

#### 3618. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24627-L24630` → after: `L24511-L24514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24511-L24514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24511-L24514) · [Before (L24627-L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24627-L24630)

```diff
-           const oF = FF.dD.VV(FF.lN),
-             rF = FF.camera.ccF(),
-             GF = FF.camera.WFF();
-           cF[0] = oF[2], cF[1] = oF[1] + sF.g.MJ * sF.g.playerEyeToHeightRatio, cF[2] = oF[0], cF[3] = rF[2], cF[4] = rF[1], cF[5] = rF[0], cF[6] = GF[2], cF[7] = GF[1], cF[8] = GF[0];
+           const Fs = ss.pE.wG(ss.iN),
+             zs = ss.camera.oMs(),
+             Xs = ss.camera.zMs();
+           Ms[0] = Fs[2], Ms[1] = Fs[1] + as.f.Bi * as.f.playerEyeToHeightRatio, Ms[2] = Fs[0], Ms[3] = zs[2], Ms[4] = zs[1], Ms[5] = zs[0], Ms[6] = Xs[2], Ms[7] = Xs[1], Ms[8] = Xs[0];
```

#### 3619. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24636` → after: `L24520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24520) · [Before (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24636)

```diff
-         lD: null
+         TE: null
```

#### 3620. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24640` → after: `L24524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24524) · [Before (L24640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24640)

```diff
-   41963: (FF, cF, IF) => {
+   42046: (ss, Ms, qs) => {
```

#### 3621. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24645-L24647` → after: `L24529-L24531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24529-L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24529-L24531) · [Before (L24645-L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24645-L24647)

```diff
-       sF = IF.n(KF),
-       AF = IF(34),
-       uF = IF(2331);
+       as = qs.n(Ps),
+       Ys = qs(28),
+       bs = qs(2402);
```

#### 3622. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24659-L24660` → after: `L24543-L24544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24543-L24544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24543-L24544) · [Before (L24659-L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24659-L24660)

```diff
-           thisPlayerStartPos: sF().create(),
-           localPlayerStartPos: sF().create(),
+           thisPlayerStartPos: as().create(),
+           localPlayerStartPos: as().create(),
```

#### 3623. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24664-L24665` → after: `L24548-L24549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24548-L24549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24548-L24549) · [Before (L24664-L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24664-L24665)

```diff
-         PD: function(cF, IF) {
-           IF.thisPlayerTeleportSub = AF.k.subscribe(`otherPlayerTeleported|${cF}`, (cF => {
+         WE: function(Ms, qs) {
+           qs.thisPlayerTeleportSub = Ys.l.subscribe(`otherPlayerTeleported|${Ms}`, (Ms => {
```

#### 3624. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24669-L24671` → after: `L24553-L24555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24553-L24555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24553-L24555) · [Before (L24669-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24669-L24671)

```diff
-             const sF = FF.dD.VV(FF.lN);
-             kF(FF, IF, KF, sF), IF.teleportedThisTick = !0
-           })), IF.localPlayerTeleportSub = AF.k.subscribe("localPlayerTeleported", (KF => {
+             const as = ss.pE.wG(ss.iN);
+             ds(ss, qs, Ps, as), qs.teleportedThisTick = !0
+           })), qs.localPlayerTeleportSub = Ys.l.subscribe("localPlayerTeleported", (Ps => {
```

#### 3625. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24673` → after: `L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24557) · [Before (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24673)

```diff
-               pos: sF,
+               pos: as,
```

#### 3626. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24677-L24678` → after: `L24561-L24562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24561-L24562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24561-L24562) · [Before (L24677-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24677-L24678)

```diff
-             const uF = FF.dD.getState(cF, "smoothToServerPos");
-             uF ? kF(FF, IF, uF.serverPosition, sF) : GF(FF, IF, !0)
+             const bs = ss.pE.getState(Ms, "smoothToServerPos");
+             bs ? ds(ss, qs, bs.serverPosition, as) : Xs(ss, qs, !0)
```

#### 3627. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24681-L24682` → after: `L24565-L24566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24565-L24566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24565-L24566) · [Before (L24681-L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24681-L24682)

```diff
-         jU: function(cF, IF) {
-           AF.k.unsubscribe(IF.thisPlayerTeleportSub), AF.k.unsubscribe(IF.localPlayerTeleportSub);
+         Gy: function(Ms, qs) {
+           Ys.l.unsubscribe(qs.thisPlayerTeleportSub), Ys.l.unsubscribe(qs.localPlayerTeleportSub);
```

#### 3628. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24684-L24687` → after: `L24568-L24571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24568-L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24568-L24571) · [Before (L24684-L24687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24684-L24687)

```diff
-             dD: KF
-           } = FF, sF = KF.hsF(cF);
-           sF && sF.meshEnabledCombinator.removeBoolean(oF);
-           const uF = KF.getState(cF, KF.names.ZG);
+             pE: Ps
+           } = ss, as = Ps.JYs(Ms);
+           as && as.meshEnabledCombinator.removeBoolean(Fs);
+           const bs = Ps.getState(Ms, Ps.names.tX);
```

#### 3629. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24691-L24695` → after: `L24575-L24579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24575-L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24575-L24579) · [Before (L24691-L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24691-L24695)

```diff
-           const KF = FF.dD.VV(FF.lN);
-           for (const sF of IF) {
-             if (sF.distanceCheckSatisfied) continue;
-             if (YF(FF, sF)) {
-               sF.teleportedThisTick = !1, GF(FF, sF, !0);
+           const Ps = ss.pE.wG(ss.iN);
+           for (const as of qs) {
+             if (as.distanceCheckSatisfied) continue;
+             if (Bs(ss, as)) {
+               as.teleportedThisTick = !1, Xs(ss, as, !0);
```

#### 3630. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24698-L24699` → after: `L24582-L24583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24582-L24583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24582-L24583) · [Before (L24698-L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24698-L24699)

```diff
-             if (sF.teleportedThisTick) {
-               sF.teleportedThisTick = !1;
+             if (as.teleportedThisTick) {
+               as.teleportedThisTick = !1;
```

#### 3631. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24702-L24703` → after: `L24586-L24587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24586-L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24586-L24587) · [Before (L24702-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24702-L24703)

```diff
-             const cF = FF.dD.getState(sF.TE, "smoothToServerPos");
-             cF ? QF(FF, sF, cF.serverPosition, KF) : GF(FF, sF, !0)
+             const Ms = ss.pE.getState(as.KV, "smoothToServerPos");
+             Ms ? os(ss, as, Ms.serverPosition, Ps) : Xs(ss, as, !0)
```

#### 3632. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24713-L24716` → after: `L24597-L24600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24597-L24600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24597-L24600) · [Before (L24713-L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24713-L24716)

```diff
-         dD: KF
-       } = FF, sF = KF.hsF(cF.TE);
-       sF && sF.meshEnabledCombinator.setBooleanType(oF, IF);
-       const AF = KF.getState(cF.TE, KF.names.ZG);
+         pE: Ps
+       } = ss, as = Ps.JYs(Ms.KV);
+       as && as.meshEnabledCombinator.setBooleanType(Fs, qs);
+       const Ys = Ps.getState(Ms.KV, Ps.names.tX);
```

#### 3633. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24722` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24606) · [Before (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24722)

```diff
-       GF(FF, cF, AF), AF || (sF().copy(cF.thisPlayerStartPos, IF), sF().copy(cF.localPlayerStartPos, KF))
+       Xs(ss, Ms, Ys), Ys || (as().copy(Ms.thisPlayerStartPos, qs), as().copy(Ms.localPlayerStartPos, Ps))
```

#### 3634. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24732-L24733` → after: `L24616-L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24616-L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24616-L24617) · [Before (L24732-L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24732-L24733)

```diff
-         const sF = null === (IF = FF.dD.tsF(FF.lN)) || void 0 === IF ? void 0 : IF.ridingVehicleEId;
-         return !!sF && sF === (null === (KF = FF.dD.tsF(cF.TE)) || void 0 === KF ? void 0 : KF.ridingVehicleEId)
+         const as = null === (qs = ss.pE.Vas(ss.iN)) || void 0 === qs ? void 0 : qs.ridingVehicleEId;
+         return !!as && as === (null === (Ps = ss.pE.Vas(Ms.KV)) || void 0 === Ps ? void 0 : Ps.ridingVehicleEId)
```

#### 3635. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24735` → after: `L24619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24619) · [Before (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24735)

```diff
-         const cF = uF.b.get("gameCamera");
+         const Ms = bs.d.get("gameCamera");
```

#### 3636. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24737` → after: `L24621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24621) · [Before (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24737)

```diff
-       }(cF.TE)
+       }(Ms.KV)
```

#### 3637. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24744-L24745` → after: `L24628-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24628-L24629) · [Before (L24744-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24744-L24745)

```diff
-       const sF = FF[1] - cF[1];
-       return Math.abs(sF) > bF
+       const as = ss[1] - Ms[1];
+       return Math.abs(as) > vs
```

#### 3638. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24748` → after: `L24632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24632) · [Before (L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24748)

```diff
-   41965: (FF, cF, IF) => {
+   42051: (ss, Ms, qs) => {
```

#### 3639. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24755-L24761` → after: `L24639-L24645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24639-L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24639-L24645) · [Before (L24755-L24761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24755-L24761)

```diff
-       sF = IF.n(KF),
-       AF = IF(39344),
-       uF = IF(39339),
-       iF = IF(11284),
-       bF = IF(2707),
-       oF = IF(40970),
-       rF = IF(41042);
+       as = qs.n(Ps),
+       Ys = qs(39251),
+       bs = qs(39242),
+       gs = qs(11282),
+       vs = qs(2779),
+       Fs = qs(41023),
+       zs = qs(41119);
```

#### 3640. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24774` → after: `L24658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24658) · [Before (L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24774)

```diff
-         PD: (FF, cF) => {
+         WE: (ss, Ms) => {
```

#### 3641. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24777` → after: `L24661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24661) · [Before (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24777)

```diff
-         jU: null,
+         Gy: null,
```

#### 3642. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24779` → after: `L24663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24663) · [Before (L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24779)

```diff
-           const KF = (0, bF.d)();
+           const Ps = (0, vs.e)();
```

#### 3643. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24781-L24782` → after: `L24665-L24666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24665-L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24665-L24666) · [Before (L24781-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24781-L24782)

```diff
-             if (!FF.dD.hsF(bF.TE).isAlive) continue;
-             const cF = FF.dD.csF(bF.TE);
+             if (!ss.pE.JYs(vs.KV).isAlive) continue;
+             const Ms = ss.pE.Zas(vs.KV);
```

#### 3644. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24785-L24787` → after: `L24669-L24671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24669-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24669-L24671) · [Before (L24785-L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24785-L24787)

```diff
-             if (FF.bloxd.getResolvedPhysicsSettings(bF.TE, IF).disableFootstepSounds) continue;
-             const kF = FF.dD.VV(bF.TE);
-             let YF = KF.kS(Math.floor(kF[0]), Math.ceil(kF[1]) - 1, Math.floor(kF[2]));
+             if (ss.bloxd.getResolvedPhysicsSettings(vs.KV, qs).disableFootstepSounds) continue;
+             const ds = ss.pE.wG(vs.KV);
+             let Bs = Ps.vG(Math.floor(ds[0]), Math.ceil(ds[1]) - 1, Math.floor(ds[2]));
```

#### 3645. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24792-L24794` → after: `L24676-L24678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24676-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24676-L24678) · [Before (L24792-L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24792-L24794)

```diff
-             const zF = sF().wr(bF.lastPos, kF);
-             bF.distSinceLastSound += zF, sF().copy(bF.lastPos, kF);
-             const BF = (0, rF.getRigFootfallPhase)(FF, bF.TE);
+             const Os = as().Qz(vs.lastPos, ds);
+             vs.distSinceLastSound += Os, as().copy(vs.lastPos, ds);
+             const is = (0, zs.getRigFootfallPhase)(ss, vs.KV);
```

#### 3646. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24796-L24799` → after: `L24680-L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24680-L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24680-L24683) · [Before (L24796-L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24796-L24799)

```diff
-             const JF = Number.isNaN(BF) ? bF.distSinceLastSound > GF : bF.stepPending;
-             if (cF.isOnGround() && 0 !== YF && (JF && !iF.g[YF].HQ)) {
-               const FF = (0, AF.h)(`step_${(0,oF.d)(YF,!1)}`);
-               void 0 !== FF && uF.c.play(FF, .15), bF.distSinceLastSound = 0, bF.stepPending = !1
+             const Ds = Number.isNaN(is) ? vs.distSinceLastSound > Xs : vs.stepPending;
+             if (Ms.isOnGround() && 0 !== Bs && (Ds && !gs.i[Bs].Eo)) {
+               const ss = (0, Ys.g)(`step_${(0,Fs.b)(Bs,!1)}`);
+               void 0 !== ss && bs.d.play(ss, .15), vs.distSinceLastSound = 0, vs.stepPending = !1
```

#### 3647. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24812` → after: `L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24696) · [Before (L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24812)

```diff
-   41971: (FF, cF, IF) => {
+   42057: (ss, Ms, qs) => {
```

#### 3648. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24818-L24819` → after: `L24702-L24703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24702-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24702-L24703) · [Before (L24818-L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24818-L24819)

```diff
-         PD: function(FF, cF) {},
-         jU: function(FF, cF) {},
+         WE: function(ss, Ms) {},
+         Gy: function(ss, Ms) {},
```

#### 3649. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24827` → after: `L24711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24711) · [Before (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24827)

```diff
-   41890: (FF, cF, IF) => {
+   41944: (ss, Ms, qs) => {
```

#### 3650. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24832-L24839` → after: `L24716-L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24716-L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24716-L24723) · [Before (L24832-L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24832-L24839)

```diff
-     var KF = IF(2694),
-       sF = IF(462),
-       AF = IF.n(sF),
-       uF = IF(2811),
-       iF = IF(41865),
-       bF = IF(1451),
-       oF = IF(40638),
-       rF = IF(40602);
+     var Ps = qs(2762),
+       as = qs(462),
+       Ys = qs.n(as),
+       bs = qs(2875),
+       gs = qs(41914),
+       vs = qs(1514),
+       Fs = qs(40683),
+       zs = qs(40633);
```

#### 3651. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24848` → after: `L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24732) · [Before (L24848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24848)

```diff
-           if (console.assert(1 === IF.length, "There should only be one entity with updateServerOfMovement."), FF.dD.hsF(FF.lN).isAlive)
+           if (console.assert(1 === qs.length, "There should only be one entity with updateServerOfMovement."), ss.pE.JYs(ss.iN).isAlive)
```

#### 3652. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24850-L24851` → after: `L24734-L24735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24734-L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24734-L24735) · [Before (L24850-L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24850-L24851)

```diff
-               var sF;
-               const cF = FF.dD.fFF(FF.lN).WKF;
+               var as;
+               const Ms = ss.pE.Iss(ss.iN).tas;
```

#### 3653. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24853-L24854` → after: `L24737-L24738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24737-L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24737-L24738) · [Before (L24853-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24853-L24854)

```diff
-               const IF = FF.dD.tsF(iF.TE),
-                 kF = FF.dD.csF(iF.TE),
+               const qs = ss.pE.Vas(gs.KV),
+                 ds = ss.pE.Zas(gs.KV),
```

#### 3654. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24856-L24873` → after: `L24740-L24757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24740-L24757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24740-L24757) · [Before (L24856-L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24856-L24873)

```diff
-                   ei: cF[0],
-                   Di: cF[1],
-                   Li: cF[2],
-                   xi: (0, oF.p)(FF.bloxd.getResolvedPhysicsSettings(iF.TE, kF.physicsState), kF.steeringHeading, rF.e.getPlayerFacingHeading(FF)),
-                   Ci: IF.heading,
-                   ai: IF.speed,
-                   qi: IF.jumping,
-                   Pi: IF.crouching,
-                   Ti: IF.cameraPitch,
-                   di: IF.armSwinging,
-                   Xi: null !== (sF = FF.UKF) && void 0 !== sF ? sF : AF().copy(GF, FF.camera.ccF()),
-                   yi: IF.cameraDirection,
-                   li: (0, KF.getLastReceivedPacketId)(),
-                   Hi: FF.rQ,
-                   Oi: IF.bunnyHopDisabled,
-                   Ui: IF.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   Dg: Ms[0],
+                   tg: Ms[1],
+                   Gg: Ms[2],
+                   Ug: (0, Fs.r)(ss.bloxd.getResolvedPhysicsSettings(gs.KV, ds.physicsState), ds.steeringHeading, zs.c.getPlayerFacingHeading(ss)),
+                   Zg: qs.heading,
+                   Qg: qs.speed,
+                   Wg: qs.jumping,
+                   Eg: qs.crouching,
+                   cg: qs.cameraPitch,
+                   Sg: qs.armSwinging,
+                   pg: null !== (as = ss.vas) && void 0 !== as ? as : Ys().copy(Xs, ss.camera.oMs()),
+                   Hg: qs.cameraDirection,
+                   Kg: (0, Ps.getLastReceivedPacketId)(),
+                   ng: ss.Cd,
+                   Ig: qs.bunnyHopDisabled,
+                   kg: qs.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 3655. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24875` → after: `L24759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24759) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24875)

```diff
-               isNaN(QF.ai) && (console.error("speed was NaN! Setting to 0"), QF.ai = 0);
+               isNaN(os.Qg) && (console.error("speed was NaN! Setting to 0"), os.Qg = 0);
```

#### 3656. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24889` → after: `L24773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24773) · [Before (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24889)

```diff
-               YF.pitch = FF.camera.pitch, zF.speed = IF.speed, 0 === YF.pitch && (zF.speed *= 1.3), (0, KF.sendColyMessage)(uF.ti, QF)
+               Bs.pitch = ss.camera.pitch, Os.speed = qs.speed, 0 === Bs.pitch && (Os.speed *= 1.3), (0, Ps.sendColyMessage)(bs.hi, os)
```

#### 3657. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24899` → after: `L24783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24783) · [Before (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24899)

```diff
-   41979: (FF, cF, IF) => {
+   42059: (ss, Ms, qs) => {
```

#### 3658. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24903-L24911` → after: `L24787-L24795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24787-L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24787-L24795) · [Before (L24903-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24903-L24911)

```diff
-     var KF = IF(40773),
-       sF = IF(8275),
-       AF = IF(4290),
-       uF = IF(39344),
-       iF = IF(34),
-       bF = IF(39339),
-       oF = IF(39386),
-       rF = IF(2707),
-       GF = IF(41983);
+     var Ps = qs(40823),
+       as = qs(8162),
+       Ys = qs(4321),
+       bs = qs(39251),
+       gs = qs(28),
+       vs = qs(39242),
+       Fs = qs(39303),
+       zs = qs(2779),
+       Xs = qs(42061);
```

#### 3659. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24915` → after: `L24799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24799) · [Before (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24915)

```diff
-       return "water" === (0, KF.l)(FF)
+       return "water" === (0, Ps.j)(ss)
```

#### 3660. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24951-L24952` → after: `L24835-L24836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24835-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24835-L24836) · [Before (L24951-L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24951-L24952)

```diff
-         PD: (FF, cF) => {
-           cF.rules = new GF.j({
+         WE: (ss, Ms) => {
+           Ms.rules = new Xs.k({
```

#### 3661. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24954-L24955` → after: `L24838-L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24838-L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24838-L24839) · [Before (L24954-L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24954-L24955)

```diff
-               const KF = (0, uF.h)(FF);
-               (0, AF.o)("audio") && (0, AF.i)("audio", `water: play ${null!==KF&&void 0!==KF?KF:FF} volume ${cF.toFixed(2)}`), KF && bF.c.play(KF, cF).rate(IF)
+               const Ps = (0, bs.g)(ss);
+               (0, Ys.r)("audio") && (0, Ys.k)("audio", `water: play ${null!==Ps&&void 0!==Ps?Ps:ss} volume ${Ms.toFixed(2)}`), Ps && vs.d.play(Ps, Ms).rate(qs)
```

#### 3662. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24959-L24960` → after: `L24843-L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24843-L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24843-L24844) · [Before (L24959-L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24959-L24960)

```diff
-               const sF = cF.loops[IF];
-               null === (KF = sF.sound) || void 0 === KF || KF.stop(), sF.sound = bF.c.play(IF, 0, FF, void 0, void 0, !0), (0, AF.o)("audio") && (0, AF.i)("audio", `water: play ${IF} loop`), BF(sF, 0), sF.target = 0
+               const as = Ms.loops[qs];
+               null === (Ps = as.sound) || void 0 === Ps || Ps.stop(), as.sound = vs.d.play(qs, 0, ss, void 0, void 0, !0), (0, Ys.r)("audio") && (0, Ys.k)("audio", `water: play ${qs} loop`), is(as, 0), as.target = 0
```

#### 3663. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24963-L24964` → after: `L24847-L24848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24847-L24848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24847-L24848) · [Before (L24963-L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24963-L24964)

```diff
-               const sF = cF.loops[FF],
-                 AF = sF.sound;
+               const as = Ms.loops[ss],
+                 Ys = as.sound;
```

#### 3664. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24970` → after: `L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24854) · [Before (L24970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24970)

```diff
-                 }(sF, uF);
+                 }(as, bs);
```

#### 3665. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24973` → after: `L24857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24857) · [Before (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24973)

```diff
-               AF.fade(iF, bF, KF), sF.fadeFrom = iF, sF.fadeTo = bF, sF.fadeStartMs = uF, sF.fadeMs = KF, sF.target = IF
+               Ys.fade(gs, vs, Ps), as.fadeFrom = gs, as.fadeTo = vs, as.fadeStartMs = bs, as.fadeMs = Ps, as.target = qs
```

#### 3666. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24980` → after: `L24864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24864) · [Before (L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24980)

```diff
-             muffle: oF.d,
+             muffle: Fs.e,
```

#### 3667. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24982-L24983` → after: `L24866-L24867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24866-L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24866-L24867) · [Before (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24982-L24983)

```diff
-           }), bF.c.preloadAtIdle(GF.g), cF.volumeWatch = iF.k.subscribe("appManagerUpdated|soundVolume", (() => {
-             for (const FF of GF.e) {
+           }), vs.d.preloadAtIdle(Xs.g), Ms.volumeWatch = gs.l.subscribe("appManagerUpdated|soundVolume", (() => {
+             for (const ss of Xs.d) {
```

#### 3668. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24989` → after: `L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24873) · [Before (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24989)

```diff
-         jU: (FF, cF) => {
+         Gy: (ss, Ms) => {
```

#### 3669. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24991` → after: `L24875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24875) · [Before (L24991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24991)

```diff
-           null === (IF = cF.rules) || void 0 === IF || IF.reset(), cF.rules = null, cF.volumeWatch && (iF.k.unsubscribe(cF.volumeWatch), cF.volumeWatch = null)
+           null === (qs = Ms.rules) || void 0 === qs || qs.reset(), Ms.rules = null, Ms.volumeWatch && (gs.l.unsubscribe(Ms.volumeWatch), Ms.volumeWatch = null)
```

#### 3670. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24995-L24996` → after: `L24879-L24880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24879-L24880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24879-L24880) · [Before (L24995-L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24995-L24996)

```diff
-           const sF = performance.now(),
-             AF = null !== (KF = FF.UG.dAF) && void 0 !== KF ? KF : 0;
+           const as = performance.now(),
+             Ys = null !== (Ps = ss.OX.bbs) && void 0 !== Ps ? Ps : 0;
```

#### 3671. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24999` → after: `L24883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24883) · [Before (L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L24999)

```diff
-               IF = FF.dD.csF(uF.TE);
+               qs = ss.pE.Zas(bs.KV);
```

#### 3672. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25001-L25002` → after: `L24885-L24886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24885-L24886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24885-L24886) · [Before (L25001-L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25001-L25002)

```diff
-             const KF = FF.dD.P_(uF.TE),
-               iF = FF.dD.VV(uF.TE);
+             const Ps = ss.pE.j_(bs.KV),
+               gs = ss.pE.wG(bs.KV);
```

#### 3673. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25013` → after: `L24897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24897) · [Before (L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25013)

```diff
-             YF ? uF.fluidIsWater && !rF || (uF.fluidIsWater = JF(KF.Hk.base, FF.rQ)) : uF.fluidIsWater = !1;
+             Bs ? bs.fluidIsWater && !zs || (bs.fluidIsWater = Ds(Ps.Od.base, ss.Cd)) : bs.fluidIsWater = !1;
```

#### 3674. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25017` → after: `L24901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24901) · [Before (L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25017)

```diff
-               for (const FF of GF.e) bF.c.preload(FF)
+               for (const ss of Xs.d) vs.d.preload(ss)
```

#### 3675. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25019-L25020` → after: `L24903-L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24903-L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24903-L24904) · [Before (L25019-L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25019-L25020)

```diff
-             const SF = (BF || uF.eyeInWater) && zF(FF, uF.TE, IF),
-               VF = KF.TB,
+             const ts = (is || bs.eyeInWater) && Os(ss, bs.KV, qs),
+               Gs = Ps.WJ,
```

#### 3676. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25022-L25023` → after: `L24906-L24907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24906-L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24906-L24907) · [Before (L25022-L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25022-L25023)

```diff
-             cF.mG({
-               nowMs: sF,
+             Ms.iX({
+               nowMs: as,
```

#### 3677. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25028` → after: `L24912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24912) · [Before (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25028)

```diff
-               KU: tF,
+               yR: Zs,
```

#### 3678. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25032` → after: `L24916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24916) · [Before (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25032)

```diff
-               wr: oF,
+               Qz: Fs,
```

#### 3679. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25041` → after: `L24925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24925) · [Before (L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25041)

```diff
-       return FF.dD.hsF(cF).isAlive && IF.physicsState.type === sF.n.DEFAULT && !IF._flying && !FF.bloxd.getResolvedPhysicsSettings(cF, IF.physicsState).disableFootstepSounds
+       return ss.pE.JYs(Ms).isAlive && qs.physicsState.type === as.q.DEFAULT && !qs._flying && !ss.bloxd.getResolvedPhysicsSettings(Ms, qs.physicsState).disableFootstepSounds
```

#### 3680. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25049` → after: `L24933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24933) · [Before (L25049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25049)

```diff
-       const IF = (0, rF.d)(),
+       const qs = (0, zs.e)(),
```

#### 3681. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25051` → after: `L24935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24935) · [Before (L25051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25051)

```diff
-         sF = Math.floor(FF[1] + cF[1]),
+         as = Math.floor(ss[1] + Ms[1]),
```

#### 3682. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25053` → after: `L24937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24937) · [Before (L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25053)

```diff
-       return QF(IF.kS(KF, sF, AF)) || QF(IF.kS(KF, sF + 1, AF))
+       return os(qs.vG(Ps, as, Ys)) || os(qs.vG(Ps, as + 1, Ys))
```

#### 3683. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25056` → after: `L24940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24940) · [Before (L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25056)

```diff
-   42133: (FF, cF, IF) => {
+   42215: (ss, Ms, qs) => {
```

#### 3684. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25059` → after: `L24943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24943) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25059)

```diff
-       f: () => VF
+       g: () => Gs
```

#### 3685. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25061-L25072` → after: `L24945-L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24945-L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24945-L24956) · [Before (L25061-L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25061-L25072)

```diff
-     var KF = IF(879),
-       sF = IF(2727),
-       AF = IF(1516),
-       uF = IF(2070),
-       iF = IF(36235),
-       bF = IF(5823),
-       oF = IF(2721),
-       rF = IF(5349),
-       GF = IF(38743),
-       kF = IF(39002),
-       QF = IF(39012),
-       YF = IF(34);
+     var Ps = qs(902),
+       as = qs(2794),
+       Ys = qs(1578),
+       bs = qs(2177),
+       gs = qs(36240),
+       vs = qs(5849),
+       Fs = qs(2788),
+       zs = qs(5384),
+       Xs = qs(38660),
+       ds = qs(38920),
+       os = qs(38924),
+       Bs = qs(28);
```

#### 3686. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25079` → after: `L24963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24963) · [Before (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25079)

```diff
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QF.s,
+       let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.w,
```

#### 3687. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25095` → after: `L24979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24979) · [Before (L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25095)

```diff
-           (0, oF.c)("memory", FF)
+           (0, Fs.g)("memory", ss)
```

#### 3688. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25099-L25100` → after: `L24983-L24984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24983-L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24983-L24984) · [Before (L25099-L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25099-L25100)

```diff
-           const [cF, IF] = FF.NG.lH, sF = Math.max(KF.g.defaultChunkHorizAddDistance, cF - zF);
-           if (sF >= cF) return null;
+           const [Ms, qs] = ss.ZX.jT, as = Math.max(Ps.f.defaultChunkHorizAddDistance, Ms - Os);
+           if (as >= Ms) return null;
```

#### 3689. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25102` → after: `L24986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24986) · [Before (L25102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25102)

```diff
-             horizontal: sF,
+             horizontal: as,
```

#### 3690. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25105` → after: `L24989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24989) · [Before (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25105)

```diff
-           return (0, bF.l)(sF), (0, bF.c)(FF.NG, AF), (0, kF.u)(...(0, bF.g)(AF))
+           return (0, vs.n)(as), (0, vs.b)(ss.ZX, Ys), (0, ds.p)(...(0, vs.f)(Ys))
```

#### 3691. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25107` → after: `L24991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24991) · [Before (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25107)

```diff
-         return null === IF ? (0, QF.j)(cF) && (iF = cF) : AF = -1 / 0, IF
+         return null === qs ? (0, os.l)(Ms) && (gs = Ms) : Ys = -1 / 0, qs
```

#### 3692. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25109-L25110` → after: `L24993-L24994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24993-L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L24993-L24994) · [Before (L25109-L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25109-L25110)

```diff
-         1 === IF ? RF("shed", FF, KF, cF.memoryBytes()) : console.warn(`wasm memory: shed again (${FF}): shed ${IF}`, KF.wasmMemoryShed)
-       }), (() => FF.NG.lH[0])), (0, sF.U)((() => {
+         1 === qs ? Us("shed", ss, Ps, Ms.memoryBytes()) : console.warn(`wasm memory: shed again (${ss}): shed ${qs}`, Ps.wasmMemoryShed)
+       }), (() => ss.ZX.jT[0])), (0, as.Z)((() => {
```

#### 3693. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25117-L25119` → after: `L25001-L25003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25001-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25001-L25003) · [Before (L25117-L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25117-L25119)

```diff
-       const tF = YF.k.subscribe("appManagerUpdated|gameState", (FF => {
-         "inGame" === FF && (YF.k.unsubscribe(tF), (0, rF.e)((() => {
-           VF.reserveAtJoin((0, QF.i)(cF.memoryBytes())), GF()
+       const Zs = Bs.l.subscribe("appManagerUpdated|gameState", (ss => {
+         "inGame" === ss && (Bs.l.unsubscribe(Zs), (0, zs.h)((() => {
+           Gs.reserveAtJoin((0, os.h)(Ms.memoryBytes())), Xs()
```

#### 3694. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25142-L25145` → after: `L25026-L25029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25026-L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25026-L25029) · [Before (L25142-L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25142-L25145)

```diff
-       const sF = "shed" === FF ? "the JS client lowered its view distance" : "the JS client's view distance is at its floor",
-         bF = `${(0,QF.v)(cF)} (${cF}): ${sF}`,
-         oF = `wasm_memory_${FF}_${cF}_m${(0,GF.k)(KF)}`;
-       (0, AF.nz)(new Error(bF), {
+       const as = "shed" === ss ? "the JS client lowered its view distance" : "the JS client's view distance is at its floor",
+         vs = `${(0,os.z)(Ms)} (${Ms}): ${as}`,
+         Fs = `wasm_memory_${ss}_${Ms}_m${(0,Xs.i)(Ps)}`;
+       (0, Ys.xO)(new Error(vs), {
```

#### 3695. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25153` → after: `L25037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25037) · [Before (L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25153)

```diff
-   41735: (FF, cF, IF) => {
+   41804: (ss, Ms, qs) => {
```

#### 3696. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25155-L25156` → after: `L25039-L25040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25039-L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25039-L25040) · [Before (L25155-L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25155-L25156)

```diff
-       d: () => AF,
-       e: () => uF
+       c: () => Ys,
+       d: () => bs
```

#### 3697. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25158-L25159` → after: `L25042-L25043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25042-L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25042-L25043) · [Before (L25158-L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25158-L25159)

```diff
-     var KF = IF(40267),
-       sF = IF(4412);
+     var Ps = qs(40273),
+       as = qs(4430);
```

#### 3698. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25164-L25165` → after: `L25048-L25049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25048-L25049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25048-L25049) · [Before (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25164-L25165)

```diff
-       } = FF.UG;
-       return "EY" in cF && cF._gl.isContextLost()
+       } = ss.OX;
+       return "eB" in Ms && Ms._gl.isContextLost()
```

#### 3699. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25172` → after: `L25056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25056) · [Before (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25172)

```diff
-       if (!("Iw" in FF)) {
+       if (!("lN" in ss)) {
```

#### 3700. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25175` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25059) · [Before (L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25175)

```diff
-         const FF = (0, sF.i)();
+         const ss = (0, as.h)();
```

#### 3701. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25178` → after: `L25062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25062) · [Before (L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25178)

```diff
-           iF = (0, KF.b)(cF);
+           gs = (0, Ps.d)(Ms);
```

#### 3702. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25183-L25184` → after: `L25067-L25068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25067-L25068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25067-L25068) · [Before (L25183-L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25183-L25184)

```diff
-       const uF = FF.gY(),
-         iF = uF.EY.add((() => {
+       const bs = ss.hB(),
+         gs = bs.eB.add((() => {
```

#### 3703. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25191-L25192` → after: `L25075-L25076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25075-L25076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25075-L25076) · [Before (L25191-L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25191-L25192)

```diff
-         bF = FF.Iw.addOnce((() => {
-           uF.EY.remove(iF)
+         vs = ss.lN.addOnce((() => {
+           bs.eB.remove(gs)
```

#### 3704. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25195` → after: `L25079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25079) · [Before (L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25195)

```diff
-         uF.EY.remove(iF), FF.Iw.remove(bF)
+         bs.eB.remove(gs), ss.lN.remove(vs)
```

#### 3705. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25199` → after: `L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25083) · [Before (L25199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25199)

```diff
-   42257: (FF, cF, IF) => {
+   42345: (ss, Ms, qs) => {
```

#### 3706. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25205-L25212` → after: `L25089-L25096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25089-L25096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25089-L25096) · [Before (L25205-L25212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25205-L25212)

```diff
-     var KF = IF(727),
-       sF = IF(867),
-       AF = IF(1749),
-       uF = IF(2065),
-       iF = IF(1756),
-       bF = IF(39494),
-       oF = IF(1048),
-       rF = IF(4430);
+     var Ps = qs(753),
+       as = qs(891),
+       Ys = qs(1821),
+       bs = qs(2168),
+       gs = qs(1831),
+       vs = qs(39448),
+       Fs = qs(1072),
+       zs = qs(4441);
```

#### 3707. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25215` → after: `L25099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25099) · [Before (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25215)

```diff
-       (0, uF.reportClientError)("matchmake_failed", FF, KF.j[KF.j.SHADER_PACK])
+       (0, bs.reportClientError)("matchmake_failed", ss, Ps.h[Ps.h.SHADER_PACK])
```

#### 3708. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25223` → after: `L25107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25107) · [Before (L25223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25223)

```diff
-           } = await IF.e(157).then((() => IF(8456)));
+           } = await qs.e(157).then((() => qs(8360)));
```

#### 3709. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25233-L25234` → after: `L25117-L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25117-L25118) · [Before (L25233-L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25233-L25234)

```diff
-         uF = (0, bF.c)();
-       KF && null !== uF && await iF.d.reportShaderPackSession(FF, {
+         bs = (0, vs.b)();
+       Ps && null !== bs && await gs.e.reportShaderPackSession(ss, {
```

#### 3710. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25237` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25121) · [Before (L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25237)

```diff
-         game: (0, AF.d)(cF, sF.v, "other"),
+         game: (0, Ys.g)(Ms, as.p, "other"),
```

#### 3711. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25243` → after: `L25127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25127) · [Before (L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25243)

```diff
-   36347: (FF, cF, IF) => {
+   36335: (ss, Ms, qs) => {
```

#### 3712. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25248` → after: `L25132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25132) · [Before (L25248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25248)

```diff
-       e: () => KF
+       c: () => Ps
```

#### 3713. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25251` → after: `L25135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25135) · [Before (L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25251)

```diff
-   42677: (FF, cF, IF) => {
+   42757: (ss, Ms, qs) => {
```

#### 3714. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25255` → after: `L25138-L25139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25138-L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25138-L25139) · [Before (L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25255)

```diff
-       f: () => bF
+       g: () => gs,
+       j: () => vs
```

#### 3715. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25258` → after: `L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25142) · [Before (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25258)

```diff
-       sF = [];
+       as = [];
```

#### 3716. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25261` → after: `L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25145) · [Before (L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25261)

```diff
-       for (const FF of sF) FF()
+       for (const ss of as) ss()
```

#### 3717. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25266` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25150) · [Before (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25266)

```diff
-       return KF.set(FF, (null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : 0) + 1), AF(), () => {
+       return Ps.set(ss, (null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : 0) + 1), Ys(), () => {
```

#### 3718. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25277` → after: `L25161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25161) · [Before (L25277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25277)

```diff
-       sF.push(FF)
+       as.push(ss)
```

#### 3719. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25280` → after: `L25164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25164) · [Before (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25280)

```diff
-   42853: (FF, cF, IF) => {
+   42919: (ss, Ms, qs) => {
```

#### 3720. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25282-L25284` → after: `L25166-L25168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25166-L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25166-L25168) · [Before (L25282-L25284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25282-L25284)

```diff
-       c: () => KF,
-       g: () => AF,
-       i: () => sF
+       b: () => Ps,
+       e: () => Ys,
+       g: () => as
```

#### 3721. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25288-L25289` → after: `L25172-L25173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25172-L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25172-L25173) · [Before (L25288-L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25288-L25289)

```diff
-     function sF(FF, cF, IF, KF) {
-       const sF = 2 * cF - 1,
+     function as(ss, Ms, qs, Ps) {
+       const as = 2 * Ms - 1,
```

#### 3722. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25291-L25293` → after: `L25175-L25177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25175-L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25175-L25177) · [Before (L25291-L25293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25291-L25293)

```diff
-         uF = FF(0) - sF * FF(3),
-         iF = FF(4) - sF * FF(7),
-         bF = FF(8) - sF * FF(11),
+         bs = ss(0) - as * ss(3),
+         gs = ss(4) - as * ss(7),
+         vs = ss(8) - as * ss(11),
```

#### 3723. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25303` → after: `L25187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25187) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25303)

```diff
-     function AF(FF, cF, IF, KF, sF, AF) {
+     function Ys(ss, Ms, qs, Ps, as, Ys) {
```

#### 3724. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25312` → after: `L25196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25196) · [Before (L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25312)

```diff
-         if (FF(uF[0], uF[1], uF[2])) return sF[0] = uF[0], sF[1] = uF[1], sF[2] = uF[2], AF[0] = 0, AF[1] = 0, AF[2] = 0, AF[GF] = -iF[GF], !0;
+         if (ss(bs[0], bs[1], bs[2])) return as[0] = bs[0], as[1] = bs[1], as[2] = bs[2], Ys[0] = 0, Ys[1] = 0, Ys[2] = 0, Ys[Xs] = -gs[Xs], !0;
```

#### 3725. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25318` → after: `L25202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25202) · [Before (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25318)

```diff
-   42826: (FF, cF, IF) => {
+   42896: (ss, Ms, qs) => {
```

#### 3726. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25320` → after: `L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25204) · [Before (L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25320)

```diff
-       b: () => sF
+       e: () => as
```

#### 3727. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25322` → after: `L25206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25206) · [Before (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25322)

```diff
-     var KF = IF(2240);
+     var Ps = qs(2326);
```

#### 3728. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25324-L25325` → after: `L25208-L25209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25208-L25209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25208-L25209) · [Before (L25324-L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25324-L25325)

```diff
-     function sF(FF, cF, IF) {
-       return (0, KF.l)(FF, cF) < IF
+     function as(ss, Ms, qs) {
+       return (0, Ps.k)(ss, Ms) < qs
```

#### 3729. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25328` → after: `L25212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25212) · [Before (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25328)

```diff
-   40001: (FF, cF, IF) => {
+   39987: (ss, Ms, qs) => {
```

#### 3730. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25330` → after: `L25214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25214) · [Before (L25330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25330)

```diff
-       b: () => KF.g
+       c: () => Ps.i
```

#### 3731. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25332` → after: `L25216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25216) · [Before (L25332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25332)

```diff
-     var KF = IF(11284)
+     var Ps = qs(11282)
```

#### 3732. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25334` → after: `L25218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25218) · [Before (L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25334)

```diff
-   40010: (FF, cF, IF) => {
+   39996: (ss, Ms, qs) => {
```

#### 3733. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25336` → after: `L25220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25220) · [Before (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25336)

```diff
-       e: () => KF.m
+       c: () => Ps.p
```

#### 3734. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25338` → after: `L25222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25222) · [Before (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25338)

```diff
-     var KF = IF(40013)
+     var Ps = qs(40005)
```

#### 3735. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25340` → after: `L25224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25224) · [Before (L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25340)

```diff
-   39998: (FF, cF, IF) => {
+   39983: (ss, Ms, qs) => {
```

#### 3736. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25342` → after: `L25226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25226) · [Before (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25342)

```diff
-       evaluateGameClient: () => sF
+       evaluateGameClient: () => as
```

#### 3737. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25344-L25345` → after: `L25228-L25229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25228-L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25228-L25229) · [Before (L25344-L25345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25344-L25345)

```diff
-     const KF = [() => IF(40001).b, () => IF(40010).e, () => IF(39537).b, () => IF(40053).g, () => IF(40623).getCaughtUpMeshRotation, () => IF(40659).tickMovementPrePhysics, () => IF(40680).d, () => [IF(40739).tickMovementInputsPrePhysics, IF(40780).s, IF(40993).d, IF(41011).d], ( … [truncated]
-     async function sF(FF) {
+     const Ps = [() => qs(39987).c, () => qs(39996).c, () => qs(39498).c, () => qs(40047).f, () => qs(40659).getCaughtUpMeshRotation, () => qs(40700).tickMovementPrePhysics, () => qs(40733).c, () => [qs(40787).tickMovementInputsPrePhysics, qs(40831).C, qs(41053).c, qs(41070).d], ( … [truncated]
+     async function as(ss) {
```

#### 3738. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25347` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25231) · [Before (L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25347)

```diff
-       return await FF(), IF(42822)
+       return await ss(), qs(42891)
```

#### 3739. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25350` → after: `L25234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25234) · [Before (L25350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25350)

```diff
-   42822: (FF, cF, IF) => {
+   42891: (ss, Ms, qs) => {
```

#### 3740. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25352-L25353` → after: `L25236-L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25236-L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25236-L25237) · [Before (L25352-L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25352-L25353)

```diff
-       InGameUi: () => sF.e,
-       LobbyLeaderboard: () => LF.c,
+       InGameUi: () => as.d,
+       LobbyLeaderboard: () => ps.d,
```

#### 3741. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25360-L25367` → after: `L25244-L25251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25244-L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25244-L25251) · [Before (L25360-L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25360-L25367)

```diff
-     var KF = IF(39357),
-       sF = IF(39518),
-       AF = IF(1322),
-       uF = IF(2811),
-       iF = IF(11115),
-       bF = IF(1413),
-       oF = IF(1509),
-       rF = IF(8304);
+     var Ps = qs(39268),
+       as = qs(39479),
+       Ys = qs(1377),
+       bs = qs(2875),
+       gs = qs(11104),
+       vs = qs(1492),
+       Fs = qs(1576),
+       zs = qs(8188);
```

#### 3742. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25383-L25384` → after: `L25267-L25268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25267-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25267-L25268) · [Before (L25383-L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25383-L25384)

```diff
-         const cF = "string" === typeof FF ? FF : JSON.stringify(FF);
-         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof FF}): ${String(cF).slice(0,150)}`))
+         const Ms = "string" === typeof ss ? ss : JSON.stringify(ss);
+         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof ss}): ${String(Ms).slice(0,150)}`))
```

#### 3743. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25389-L25390` → after: `L25273-L25274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25273-L25274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25273-L25274) · [Before (L25389-L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25389-L25390)

```diff
-           if (FF.aborted) return void KF((0, bF.g)(FF));
-           const sF = new kF(KF),
+           if (ss.aborted) return void Ps((0, vs.f)(ss));
+           const as = new ds(Ps),
```

#### 3744. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25392` → after: `L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25276) · [Before (L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25392)

```diff
-               sF.giveUp((0, bF.g)(FF))
+               as.giveUp((0, vs.f)(ss))
```

#### 3745. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25396-L25397` → after: `L25280-L25281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25280-L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25280-L25281) · [Before (L25396-L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25396-L25397)

```diff
-           }), this.seatRequest = sF, super.joinOrCreate(...IF).then((FF => (sF.answered(), FF))).finally((() => {
-             sF.end(), FF.removeEventListener("abort", AF), this.seatRequest === sF && (this.seatRequest = null, this.lastLeg = sF.leg)
+           }), this.seatRequest = as, super.joinOrCreate(...qs).then((ss => (as.answered(), ss))).finally((() => {
+             as.end(), ss.removeEventListener("abort", Ys), this.seatRequest === as && (this.seatRequest = null, this.lastLeg = as.leg)
```

#### 3746. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25403` → after: `L25287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25287) · [Before (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25403)

```diff
-         return null !== (FF = null === (cF = this.seatRequest) || void 0 === cF ? void 0 : cF.leg) && void 0 !== FF ? FF : this.lastLeg
+         return null !== (ss = null === (Ms = this.seatRequest) || void 0 === Ms ? void 0 : Ms.leg) && void 0 !== ss ? ss : this.lastLeg
```

#### 3747. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25407` → after: `L25291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25291) · [Before (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25407)

```diff
-         if (null !== IF && void 0 !== IF && IF.givenUp) throw new rF.g(IF.leg);
+         if (null !== qs && void 0 !== qs && qs.givenUp) throw new zs.d(qs.leg);
```

#### 3748. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25414-L25415` → after: `L25298-L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25298-L25299) · [Before (L25414-L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25414-L25415)

```diff
-         this.reject = FF, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new rF.d((() => {
-           this.giveUp(new rF.g(this.leg))
+         this.reject = ss, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new zs.c((() => {
+           this.giveUp(new zs.d(this.leg))
```

#### 3749. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25429` → after: `L25313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25313) · [Before (L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25429)

```diff
-             this.opened = !0, this.countdown.socketOpened(), (0, oF.D)("wasm_socket_open", performance.now())
+             this.opened = !0, this.countdown.socketOpened(), (0, Fs.E)("wasm_socket_open", performance.now())
```

#### 3750. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25446-L25464` → after: `L25330-L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25330-L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25330-L25348) · [Before (L25446-L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25446-L25464)

```diff
-     var QF = IF(1400),
-       YF = IF(41704),
-       zF = IF(41776),
-       BF = IF(38732),
-       JF = IF(26),
-       SF = IF(39468),
-       VF = IF(39476),
-       tF = IF(4430),
-       RF = IF(36347),
-       pF = IF(1122),
-       fF = IF(40286),
-       MF = IF(6036),
-       eF = IF(1582),
-       DF = IF(2707),
-       LF = IF(39987),
-       CF = IF(2300),
- ... (3 more removed lines; see GitHub link above)
+     var os = qs(1480),
+       Bs = qs(41774),
+       Os = qs(41832),
+       is = qs(38648),
+       Ds = qs(25),
+       ts = qs(39406),
+       Gs = qs(39424),
+       Zs = qs(4441),
+       Us = qs(36335),
+       Qs = qs(1133),
+       Ws = qs(40288),
+       Es = qs(6045),
+       cs = qs(1654),
+       Ss = qs(2779),
+       ps = qs(39971),
+       Hs = qs(2375),
+ ... (3 more added lines; see GitHub link above)
```

#### 3751. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25469-L25471` → after: `L25353-L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25353-L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25353-L25355) · [Before (L25469-L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25469-L25471)

```diff
-           if (!IF || null !== (cF = IF.dD.tsF(IF.lN)) && void 0 !== cF && cF.crouching) return !1;
-           const KF = (0, DF.d)();
-           return (0, qF.b)(KF.getLifeformEyePos(IF.lN, !1), FF, KF.getBlockReach(IF.lN))
+           if (!qs || null !== (Ms = qs.pE.Vas(qs.iN)) && void 0 !== Ms && Ms.crouching) return !1;
+           const Ps = (0, Ss.e)();
+           return (0, Is.e)(Ps.getLifeformEyePos(qs.iN, !1), ss, Ps.getBlockReach(qs.iN))
```

#### 3752. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25478-L25480` → after: `L25362-L25364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25362-L25364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25362-L25364) · [Before (L25478-L25480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25478-L25480)

```diff
-               sG: !1,
-               Zu: FF,
-               ju: null
+               kz: !1,
+               Rb: ss,
+               yb: null
```

#### 3753. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25482` → after: `L25366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25366) · [Before (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25482)

```diff
-             (0, aF.sendColyMessage)(uF.Sh, {
+             (0, ns.sendColyMessage)(bs.zh, {
```

#### 3754. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25484-L25485` → after: `L25368-L25369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25368-L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25368-L25369) · [Before (L25484-L25485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25484-L25485)

```diff
-               KG: xF.b.DownFirePrimary
-             }, !0), (0, aF.sendColyMessage)(uF.Sh, {
+               Iz: Ks.c.DownFirePrimary
+             }, !0), (0, ns.sendColyMessage)(bs.zh, {
```

#### 3755. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25487` → after: `L25371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25371) · [Before (L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25487)

```diff
-               KG: xF.b.UpFirePrimary
+               Iz: Ks.c.UpFirePrimary
```

#### 3756. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25494` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25378) · [Before (L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25494)

```diff
-       yF = IF(41432);
+       ls = qs(41489);
```

#### 3757. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25498` → after: `L25382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25382) · [Before (L25498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25498)

```diff
-       (0, aF.sendColyMessage)(uF.bi, FF, !0)
+       (0, ns.sendColyMessage)(bs.Lh, ss, !0)
```

#### 3758. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25502-L25504` → after: `L25386-L25388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25386-L25388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25386-L25388) · [Before (L25502-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25502-L25504)

```diff
-       (0, aF.sendColyMessage)(uF.fi, {
-         mu: FF,
-         nu: "a"
+       (0, ns.sendColyMessage)(bs.Ph, {
+         Ab: ss,
+         fb: "a"
```

#### 3759. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25532` → after: `L25416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25416) · [Before (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25532)

```diff
-         yF.i.setMultiplierType(yF.e, FF)
+         ls.d.setMultiplierType(ls.b, ss)
```

#### 3760. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25535` → after: `L25419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25419) · [Before (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25535)

```diff
-         (0, aF.sendColyMessage)(uF.Cj);
+         (0, ns.sendColyMessage)(bs.qj);
```

#### 3761. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25537-L25538` → after: `L25421-L25422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25421-L25422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25421-L25422) · [Before (L25537-L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25537-L25538)

```diff
-           cF = FF.dD.P_(FF.lN);
-         cF && (XF().set(cF.TB, 0, 0, 0), XF().set(cF.Y_, 0, 0, 0), XF().set(cF.B_, 0, 0, 0))
+           Ms = ss.pE.j_(ss.iN);
+         Ms && (Ts().set(Ms.WJ, 0, 0, 0), Ts().set(Ms.n_, 0, 0, 0), Ts().set(Ms.k_, 0, 0, 0))
```

#### 3762. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25542-L25543` → after: `L25426-L25427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25426-L25427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25426-L25427) · [Before (L25542-L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25542-L25543)

```diff
-         cF = FF, (0, aF.sendColyMessage)(uF.Yj, {
-           Kb: cF
+         Ms = ss, (0, ns.sendColyMessage)(bs.Gj, {
+           Vg: Ms
```

#### 3763. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25547-L25550` → after: `L25431-L25434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25431-L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25431-L25434) · [Before (L25547-L25550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25547-L25550)

```diff
-     var hF = IF(41174),
-       mF = IF(34),
-       nF = IF(39793),
-       ZF = IF(2340);
+     var Cs = qs(41237),
+       es = qs(28),
+       hs = qs(39747),
+       Ns = qs(2412);
```

#### 3764. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25575-L25576` → after: `L25459-L25460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25459-L25460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25459-L25460) · [Before (L25575-L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25575-L25576)

```diff
-         name: sF,
-         yu: AF
+         name: as,
+         Ib: Ys
```

#### 3765. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25578` → after: `L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25462) · [Before (L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25578)

```diff
-       const uF = (0, DF.d)(),
+       const bs = (0, Ss.e)(),
```

#### 3766. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25582` → after: `L25466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25466) · [Before (L25582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25582)

```diff
-         bF = null === (KF = iF.getRecipesForItem(FF, sF)) || void 0 === KF ? void 0 : KF[AF];
+         vs = null === (Ps = gs.getRecipesForItem(ss, as)) || void 0 === Ps ? void 0 : Ps[Ys];
```

#### 3767. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25602-L25606` → after: `L25486-L25490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25486-L25490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25486-L25490) · [Before (L25602-L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25602-L25606)

```diff
-         name: sF,
-         yu: AF,
-         craftAllTimes: iF.getMaxCraftTimesFromIngredientAmt(FF, cF, sF, AF) > 0 ? iF.getMaxCraftTimes(FF, cF, sF, AF) : 0,
-         roomForOne: 0 !== iF.getCraftTimesInAvailableSpace(FF, cF, sF, AF, 1),
-         resultStackable: Boolean(uF.getItemStat(FF, sF, "stackable")),
+         name: as,
+         Ib: Ys,
+         craftAllTimes: gs.getMaxCraftTimesFromIngredientAmt(ss, Ms, as, Ys) > 0 ? gs.getMaxCraftTimes(ss, Ms, as, Ys) : 0,
+         roomForOne: 0 !== gs.getCraftTimesInAvailableSpace(ss, Ms, as, Ys, 1),
+         resultStackable: Boolean(bs.getItemStat(ss, as, "stackable")),
```

#### 3768. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25612` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25496) · [Before (L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25612)

```diff
-       crafting: (0, ZF.l)((function() {
+       crafting: (0, Ns.p)((function() {
```

#### 3769. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25618-L25619` → after: `L25502-L25503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25502-L25503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25502-L25503) · [Before (L25618-L25619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25618-L25619)

```diff
-           cF = FF.lN;
-         if (!FF.dD.MsF(cF)) return NF = {
+           Ms = ss.iN;
+         if (!ss.pE.sYs(Ms)) return Vs = {
```

#### 3770. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25624` → after: `L25508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25508) · [Before (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25624)

```diff
-         const IF = FF.dD.psF(cF),
+         const qs = ss.pE.jas(Ms),
```

#### 3771. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25627-L25628` → after: `L25511-L25512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25511-L25512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25511-L25512) · [Before (L25627-L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25627-L25628)

```diff
-           } = (0, DF.d)(),
-           sF = KF.getRecipesAtStation(cF, IF, jF.station).map((FF => {
+           } = (0, Ss.e)(),
+           as = Ps.getRecipesAtStation(Ms, qs, us.station).map((ss => {
```

#### 3772. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25630` → after: `L25514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25514) · [Before (L25630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25630)

```diff
-               requires: sF,
+               requires: as,
```

#### 3773. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25632` → after: `L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25516) · [Before (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25632)

```diff
-             } = KF.getRecipesForItem(cF, FF.name)[FF.yu];
+             } = Ps.getRecipesForItem(Ms, ss.name)[ss.Ib];
```

#### 3774. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25635-L25636` → after: `L25519-L25520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25519-L25520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25519-L25520) · [Before (L25635-L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25635-L25636)

```diff
-               yu: FF.yu,
-               requires: EF(sF),
+               Ib: ss.Ib,
+               requires: rs(as),
```

#### 3775. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25644` → after: `L25528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25528) · [Before (L25644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25644)

```diff
-           recipes: sF,
+           recipes: as,
```

#### 3776. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25647` → after: `L25531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25531) · [Before (L25647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25647)

```diff
-       }), [...ZF.d, "syncedInvenFromServer", "craftingRecipesEdited", wF])
+       }), [...Ns.f, "syncedInvenFromServer", "craftingRecipesEdited", ws])
```

#### 3777. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25657-L25659` → after: `L25541-L25543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25541-L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25541-L25543) · [Before (L25657-L25659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25657-L25659)

```diff
-           enchantingManager: sF
-         } = (0, DF.d)(), AF = (0, DF.h)().lN;
-         if (!sF.canUseEnchantingTable(AF, cF, KF)) return {
+           enchantingManager: as
+         } = (0, Ss.e)(), Ys = (0, Ss.h)().iN;
+         if (!as.canUseEnchantingTable(Ys, Ms, Ps)) return {
```

#### 3778. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25663` → after: `L25547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25547) · [Before (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25663)

```diff
-         const uF = sF.getPossibleEnchantments(AF, IF);
+         const bs = as.getPossibleEnchantments(Ys, qs);
```

#### 3779. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25669` → after: `L25553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25553) · [Before (L25669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25669)

```diff
-         for (let bF = 0; bF < nF.f; bF++) {
+         for (let vs = 0; vs < hs.e; vs++) {
```

#### 3780. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25677` → after: `L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25561) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25677)

```diff
-           } = sF.getDistributionAtBounds(KF, bF);
+           } = as.getDistributionAtBounds(Ps, vs);
```

#### 3781. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25691` → after: `L25575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25575) · [Before (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25691)

```diff
-         jF = FF, mF.k.YG(wF)
+         us = ss, es.l.ez(ws)
```

#### 3782. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25696` → after: `L25580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25580) · [Before (L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25696)

```diff
-           yu: IF,
+           Ib: qs,
```

#### 3783. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25699-L25703` → after: `L25583-L25587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25583-L25587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25583-L25587) · [Before (L25699-L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25699-L25703)

```diff
-         const sF = (0, DF.h)(),
-           AF = (0, DF.d)(),
-           iF = AF.craftingManager.craftItem(sF.lN, sF.dD.psF(sF.lN), cF, IF, null !== KF && void 0 !== KF ? KF : 1 / 0);
-         if (iF.lu > 0) {
-           const FF = AF.client.inventoryPrediction.record(hF.b.craft(AF.craftingManager, sF.lN, cF, IF, iF.lu));
+         const as = (0, Ss.h)(),
+           Ys = (0, Ss.e)(),
+           gs = Ys.craftingManager.craftItem(as.iN, as.pE.jas(as.iN), Ms, qs, null !== Ps && void 0 !== Ps ? Ps : 1 / 0);
+         if (gs.kb > 0) {
+           const ss = Ys.client.inventoryPrediction.record(Cs.b.craft(Ys.craftingManager, as.iN, Ms, qs, gs.kb));
```

#### 3784. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25705-L25709` → after: `L25589-L25593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25589-L25593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25589-L25593) · [Before (L25705-L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25705-L25709)

```diff
-             (0, aF.sendColyMessage)(uF.mh, {
-               Xu: FF,
-               yu: cF,
-               lu: IF,
-               Gu: KF
+             (0, ns.sendColyMessage)(bs.Kg, {
+               nb: ss,
+               Ib: Ms,
+               kb: qs,
+               Yb: Ps
```

#### 3785. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25711` → after: `L25595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25595) · [Before (L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25711)

```diff
-           }(cF, IF, iF.lu, FF)
+           }(Ms, qs, gs.kb, ss)
```

#### 3786. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25721` → after: `L25605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25605) · [Before (L25721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25721)

```diff
-         const sF = (0, DF.d)(),
+         const as = (0, Ss.e)(),
```

#### 3787. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25723` → after: `L25607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25607) · [Before (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25723)

```diff
-           iF = sF.craftingManager.salvageItem(AF.dD.psF(AF.lN), cF, IF, KF);
+           gs = as.craftingManager.salvageItem(Ys.pE.jas(Ys.iN), Ms, qs, Ps);
```

#### 3788. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25725-L25728` → after: `L25609-L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25609-L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25609-L25612) · [Before (L25725-L25728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25725-L25728)

```diff
-         return iF && (bF = cF, oF = KF, rF = sF.client.inventoryPrediction.record(hF.b.salvage(sF.craftingManager, cF, KF)), (0, aF.sendColyMessage)(uF.Fj, {
-           AG: bF,
-           uG: oF,
-           Gu: rF
+         return gs && (vs = Ms, Fs = Ps, zs = as.client.inventoryPrediction.record(Cs.b.salvage(as.craftingManager, Ms, Ps)), (0, ns.sendColyMessage)(bs.uj, {
+           xz: vs,
+           Lz: Fs,
+           Yb: zs
```

#### 3789. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25737-L25741` → after: `L25621-L25625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25621-L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25621-L25625) · [Before (L25737-L25741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25737-L25741)

```diff
-         var sF, AF, iF;
-         sF = cF, AF = IF, iF = KF, (0, aF.sendColyMessage)(uF.sh, {
-           Db: sF,
-           Cb: AF,
-           Lb: iF
+         var as, Ys, gs;
+         as = Ms, Ys = qs, gs = Ps, (0, ns.sendColyMessage)(bs.Wg, {
+           tv: as,
+           Zv: Ys,
+           Gv: gs
```

#### 3790. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25745-L25755` → after: `L25629-L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25629-L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25629-L25639) · [Before (L25745-L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25745-L25755)

```diff
-     var cc = IF(40013),
-       Ic = IF(40592),
-       Kc = IF(879),
-       sc = IF(11284),
-       Ac = IF(8275),
-       uc = IF(736),
-       ic = IF(5801),
-       bc = IF(40602),
-       oc = IF(41153),
-       rc = IF(42834);
-     const Gc = Kc.g.entityInteractReach + 1;
+     var PM = qs(40005),
+       aM = qs(40626),
+       YM = qs(902),
+       bM = qs(11282),
+       gM = qs(8162),
+       vM = qs(763),
+       FM = qs(5825),
+       zM = qs(40633),
+       XM = qs(41217),
+       dM = qs(42903);
+     const oM = YM.f.entityInteractReach + 1;
```

#### 3791. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25759` → after: `L25643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25643) · [Before (L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25759)

```diff
-       return null !== (cF = bc.e.aimsFromBody(FF) ? FF.UKF : null) && void 0 !== cF ? cF : FF.camera.ccF()
+       return null !== (Ms = zM.c.aimsFromBody(ss) ? ss.vas : null) && void 0 !== Ms ? Ms : ss.camera.oMs()
```

#### 3792. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25764-L25765` → after: `L25648-L25649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25648-L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25648-L25649) · [Before (L25764-L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25764-L25765)

```diff
-       const sF = (0, DF.h)(),
-         AF = null !== (cF = null === (IF = sF.dD.RsF(sF.lN)) || void 0 === IF ? void 0 : IF.selectedItem) && void 0 !== cF ? cF : null,
+       const as = (0, Ss.h)(),
+         Ys = null !== (Ms = null === (qs = as.pE.ras(as.iN)) || void 0 === qs ? void 0 : qs.selectedItem) && void 0 !== Ms ? Ms : null,
```

#### 3793. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25767` → after: `L25651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25651) · [Before (L25767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25767)

```diff
-       if ((0, ic.d)(null === AF || void 0 === AF ? void 0 : AF.typeObj.type) && sF.dD.tsF(sF.lN).crouching) return;
+       if ((0, FM.h)(null === Ys || void 0 === Ys ? void 0 : Ys.typeObj.type) && as.pE.Vas(as.iN).crouching) return;
```

#### 3794. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25769-L25770` → after: `L25653-L25654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25653-L25654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25653-L25654) · [Before (L25769-L25770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25769-L25770)

```diff
-         const cF = (0, DF.h)().dD.fFF((0, DF.h)().lN).position;
-         for (const IF of (0, DF.d)().client.iterateEntityIds())
+         const Ms = (0, Ss.h)().pE.Iss((0, Ss.h)().iN).position;
+         for (const qs of (0, Ss.e)().client.iterateEntityIds())
```

#### 3795. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25773-L25774` → after: `L25657-L25658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25657-L25658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25657-L25658) · [Before (L25773-L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25773-L25774)

```diff
-       }(uF) ? DF.l.localPlayerPickActionHelper.pickCameraRayEntity(FF, Kc.g.entityInteractReach) : null;
-       return iF && (0, Ic.g)(iF.eId) ? (0, Ic.e)(iF.eId) : null !== (KF = function(FF) {
+       }(bs) ? Ss.k.localPlayerPickActionHelper.pickCameraRayEntity(ss, YM.f.entityInteractReach) : null;
+       return gs && (0, aM.d)(gs.eId) ? (0, aM.b)(gs.eId) : null !== (Ps = function(ss) {
```

#### 3796. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25776-L25777` → after: `L25660-L25661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25660-L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25660-L25661) · [Before (L25776-L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25776-L25777)

```diff
-           IF = (0, DF.d)(),
-           KF = null === cF.UKF || FF === cF.UKF ? cF.fKF : cF.pickBlock(null, FF, IF.getBlockReach(cF.lN), cF.pKF);
+           qs = (0, Ss.e)(),
+           Ps = null === Ms.vas || ss === Ms.vas ? Ms.yPs : Ms.pickBlock(null, ss, qs.getBlockReach(Ms.iN), Ms.RPs);
```

#### 3797. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25780` → after: `L25664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25664) · [Before (L25780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25780)

```diff
-           McF: sF,
+           RMs: as,
```

#### 3798. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25783` → after: `L25667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25667) · [Before (L25783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25783)

```diff
-         if ((0, sc.r)((0, sc.f)(sF))) return sc.g[sF].meta.open ? rc.f.close : rc.f.open;
+         if ((0, bM.r)((0, bM.g)(as))) return bM.i[as].meta.open ? dM.f.close : dM.f.open;
```

#### 3799. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25786-L25787` → after: `L25670-L25671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25670-L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25670-L25671) · [Before (L25786-L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25786-L25787)

```diff
-         } = IF.getMetaInfo(sF);
-         if ((0, oc.g)(uF) || (0, oc.w)(uF, IF.playerCanChangePos(cF.lN, ...AF))) return rc.f.open;
+         } = qs.getMetaInfo(as);
+         if ((0, XM.n)(bs) || (0, XM.G)(bs, qs.playerCanChangePos(Ms.iN, ...Ys))) return dM.f.open;
```

#### 3800. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25789-L25790` → after: `L25673-L25674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25673-L25674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25673-L25674) · [Before (L25789-L25790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25789-L25790)

```diff
-       }(FF)) && void 0 !== KF ? KF : iF ? function(FF, cF, IF) {
-         var KF, sF;
+       }(ss)) && void 0 !== Ps ? Ps : gs ? function(ss, Ms, qs) {
+         var Ps, as;
```

#### 3801. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25796` → after: `L25680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25680) · [Before (L25796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25796)

```diff
-           } = (0, DF.d)(),
+           } = (0, Ss.e)(),
```

#### 3802. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25798` → after: `L25682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25682) · [Before (L25798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25798)

```diff
-           oF = (0, oc.r)(uF, AF, cF);
+           Fs = (0, XM.A)(bs, Ys, Ms);
```

#### 3803. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25800-L25805` → after: `L25684-L25689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25684-L25689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25684-L25689) · [Before (L25800-L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25800-L25805)

```diff
-         const rF = null !== (KF = null === bF || void 0 === bF ? void 0 : bF.ownerDbId) && void 0 !== KF ? KF : null,
-           GF = null !== rF && rF === (null === (sF = iF.getConnectionInfo()) || void 0 === sF ? void 0 : sF.userContext.whamm);
-         if ((0, oc.f)(AF, uF)) {
-           if (null === rF && (0, oc.q)(AF, uF)) return rc.f.tame;
-           const FF = null === rF && (0, oc.m)(AF, uF) ? (0, oc.t)(AF) : void 0;
-           return void 0 !== FF ? (0, rc.G)(FF) : GF && (0, oc.l)(AF, uF) ? rc.f.feed : void 0
+         const zs = null !== (Ps = null === vs || void 0 === vs ? void 0 : vs.ownerDbId) && void 0 !== Ps ? Ps : null,
+           Xs = null !== zs && zs === (null === (as = gs.getConnectionInfo()) || void 0 === as ? void 0 : as.userContext.whamm);
+         if ((0, XM.j)(Ys, bs)) {
+           if (null === zs && (0, XM.y)(Ys, bs)) return dM.f.tame;
+           const ss = null === zs && (0, XM.w)(Ys, bs) ? (0, XM.E)(Ys) : void 0;
+           return void 0 !== ss ? (0, dM.x)(ss) : Xs && (0, XM.v)(Ys, bs) ? dM.f.feed : void 0
```

#### 3804. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25808-L25809` → after: `L25692-L25693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25692-L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25692-L25693) · [Before (L25808-L25809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25808-L25809)

```diff
-           QF = kF.dD.csF(kF.lN).physicsState.type === Ac.n.DEFAULT,
-           YF = null === IF || (0, ic.d)(IF.typeObj.type);
+           os = ds.pE.Zas(ds.iN).physicsState.type === gM.q.DEFAULT,
+           Bs = null === qs || (0, FM.h)(qs.typeObj.type);
```

#### 3805. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25815` → after: `L25699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25699) · [Before (L25815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25815)

```diff
-       const IF = (0, DF.h)().dD.fFF(FF);
+       const qs = (0, Ss.h)().pE.Iss(ss);
```

#### 3806. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25821-L25822` → after: `L25705-L25706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25705-L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25705-L25706) · [Before (L25821-L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25821-L25822)

```diff
-       const sF = (0, DF.h)();
-       if (null !== (IF = sF.cJ[sF.lN][FF]) && void 0 !== IF && IF.interactable) return !0;
+       const as = (0, Ss.h)();
+       if (null !== (qs = as.hJ[as.iN][ss]) && void 0 !== qs && qs.interactable) return !0;
```

#### 3807. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25826-L25827` → after: `L25710-L25711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25710-L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25710-L25711) · [Before (L25826-L25827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25826-L25827)

```diff
-         } = (0, DF.d)();
-       return null !== AF && ((0, oc.f)(AF, cF) || null !== (0, oc.r)(cF, AF, 0) || "Saddled" === (null === (KF = uF.getColyseusEntity(FF)) || void 0 === KF ? void 0 : KF.metaInfo))
+         } = (0, Ss.e)();
+       return null !== Ys && ((0, XM.j)(Ys, Ms) || null !== (0, XM.A)(Ms, Ys, 0) || "Saddled" === (null === (Ps = bs.getColyseusEntity(ss)) || void 0 === Ps ? void 0 : Ps.metaInfo))
```

#### 3808. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25837-L25839` → after: `L25721-L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25721-L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25721-L25723) · [Before (L25837-L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25837-L25839)

```diff
-           } = (0, DF.d)(),
-           KF = cF.cJ[cF.lN],
-           sF = cF.dD.fFF(cF.lN).position,
+           } = (0, Ss.e)(),
+           Ps = Ms.hJ[Ms.iN],
+           as = Ms.pE.Iss(Ms.iN).position,
```

#### 3809. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25845` → after: `L25729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25729) · [Before (L25845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25845)

```diff
-           if (!Yc(kF, sF)) continue;
+           if (!JM(ds, as)) continue;
```

#### 3810. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25847` → after: `L25731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25731) · [Before (L25847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25847)

```diff
-           const [rF, GF, QF] = cF.dD.fFF(kF).position, YF = IF.getColyseusEntity(kF);
+           const [zs, Xs, os] = Ms.pE.Iss(ds).position, Bs = qs.getColyseusEntity(ds);
```

#### 3811. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25859-L25860` → after: `L25743-L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25743-L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25743-L25744) · [Before (L25859-L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25859-L25860)

```diff
-       const IF = null === (cF = (0, DF.h)().dD.ysF(FF)) || void 0 === cF ? void 0 : cF.lifeformType;
-       return uc.i.includes(IF) ? IF : null
+       const qs = null === (Ms = (0, Ss.h)().pE.XYs(ss)) || void 0 === Ms ? void 0 : Ms.lifeformType;
+       return vM.p.includes(qs) ? qs : null
```

#### 3812. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25862` → after: `L25746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25746) · [Before (L25862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25862)

```diff
-     var Sc = IF(2331);
+     var GM = qs(2402);
```

#### 3813. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25893` → after: `L25777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25777) · [Before (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25893)

```diff
-         }, this.pickaxe = new rc.c, this.touchCandidates = new Bc
+         }, this.pickaxe = new dM.b, this.touchCandidates = new DM
```

#### 3814. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25898` → after: `L25782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25782) · [Before (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25898)

```diff
-           sF = (0, DF.d)();
+           as = (0, Ss.e)();
```

#### 3815. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25900` → after: `L25784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25784) · [Before (L25900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25900)

```diff
-         if ("off" !== Rc && null !== (FF = Sc.b.get("canAltAction")) && void 0 !== FF && FF) {
+         if ("off" !== QM && null !== (ss = GM.d.get("canAltAction")) && void 0 !== ss && ss) {
```

#### 3816. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25907-L25912` → after: `L25791-L25796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25791-L25796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25791-L25796) · [Before (L25907-L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25907-L25912)

```diff
-             const sF = cF ? kc(KF) : null !== (uF = KF.UKF) && void 0 !== uF ? uF : KF.camera.ccF(),
-               GF = KF.dD.VV(KF.lN),
-               kF = cF && null !== (iF = null === (bF = KF.fKF) || void 0 === bF ? void 0 : bF.McF) && void 0 !== iF ? iF : 0,
-               QF = cF ? null === (oF = KF.dD.RsF(KF.lN)) || void 0 === oF || null === (rF = oF.selectedItem) || void 0 === rF ? void 0 : rF.name : void 0,
-               YF = cF && KF.dD.tsF(KF.lN).crouching,
-               zF = cF ? KF.camera.eFF : 0,
+             const as = Ms ? BM(Ps) : null !== (bs = Ps.vas) && void 0 !== bs ? bs : Ps.camera.oMs(),
+               Xs = Ps.pE.wG(Ps.iN),
+               ds = Ms && null !== (gs = null === (vs = Ps.yPs) || void 0 === vs ? void 0 : vs.RMs) && void 0 !== gs ? gs : 0,
+               os = Ms ? null === (Fs = Ps.pE.ras(Ps.iN)) || void 0 === Fs || null === (zs = Fs.selectedItem) || void 0 === zs ? void 0 : zs.name : void 0,
+               Bs = Ms && Ps.pE.Vas(Ps.iN).crouching,
+               Os = Ms ? Ps.camera.xss : 0,
```
